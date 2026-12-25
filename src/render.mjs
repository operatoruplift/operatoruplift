// Draws every card into img/: a WebP for laptops and one for phones, the opening as a moving SVG
// as well, and the pond as a GIF.
// Usage: npm run render [-- id ...]   (a full render also deletes files no card produces)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { slide } from './cards/hero.mjs';
import { CARDS, expectedFiles, movingName, stillName, viewsOf, widthOf } from './cards/index.mjs';
import { SCENE, sceneCss, sceneHtml } from './koi/scene.mjs';
import { BASE_CSS, C, REQUIRED_FONTS } from './theme.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BUILD = path.join(ROOT, '.build');
const OUT = path.join(ROOT, 'img');
const SCALE = { wide: 2, phone: 2.5 };
const AT_ONCE = 4;
// The smallest text allowed, in the card's own pixels. A phone shows its cards at about 0.8.
const SMALLEST = { wide: 13, phone: 14 };

const documentFor = (css, html, view, width) => `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}
body{width:${width}px}
${css}</style></head><body class="${view}">${html}</body></html>`;

// Runs in the page: missing fonts, broken images, copy that is cut off, too small or outside its card.
async function auditPage({ fonts, smallest }) {
  await Promise.all(fonts.map((f) => document.fonts.load(f)));
  await document.fonts.ready;
  await Promise.all([...document.images].map((img) => img.decode().catch(() => null)));
  const problems = fonts.filter((f) => !document.fonts.check(f)).map((f) => `font ${f}`);
  [...document.images].filter((img) => !img.naturalWidth).forEach((img) => problems.push(`image ${img.src}`));

  const card = document.getElementById('card').getBoundingClientRect();
  const walker = document.createTreeWalker(document.getElementById('card'), NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const el = node.parentElement;
    if (!node.data.trim() || el.closest('.c, svg')) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const box = range.getBoundingClientRect();
    const label = node.data.trim().slice(0, 40);
    if (!box.width) continue;
    if (parseFloat(getComputedStyle(el).fontSize) < smallest && !el.closest('.tile')) problems.push(`small text "${label}"`);
    if (box.left < card.left + 6 || box.right > card.right - 6 || box.bottom > card.bottom - 4) problems.push(`text leaves the card "${label}"`);
  }
  // Nothing in the flow of a card may eat into its margin.
  const edge = card.right - parseFloat(getComputedStyle(document.getElementById('card')).paddingRight) + 1;
  for (const el of document.querySelectorAll('#card *')) {
    if (getComputedStyle(el).position === 'absolute' || el.closest('.c, svg, .screens div, .drift, .over')) continue;
    if (el.getBoundingClientRect().right > edge && !el.closest('.tape, .proof, .faces')) problems.push(`over the margin: ${el.tagName.toLowerCase()}.${el.className}`);
  }
  for (const el of document.querySelectorAll('#card *')) {
    if (getComputedStyle(el).webkitLineClamp === 'none') continue;
    const clamped = el.getBoundingClientRect().height;
    el.style.webkitLineClamp = 'none';
    if (el.getBoundingClientRect().height > clamped + 1) problems.push(`clipped copy "${el.textContent.slice(0, 40)}"`);
    el.style.webkitLineClamp = '';
  }
  return problems;
}

async function open(browser, name, html, width, view) {
  const file = path.join(BUILD, `${name}.html`);
  fs.writeFileSync(file, html);
  const page = await browser.newPage({ viewport: { width, height: 400 }, deviceScaleFactor: SCALE[view] });
  await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
  const problems = await page.evaluate(auditPage, { fonts: REQUIRED_FONTS, smallest: SMALLEST[view] });
  if (problems.length) throw new Error(`${name}: ${problems.join('; ')}`);
  return page;
}

const webp = (png, quality = 85) => sharp(png).webp({ quality, alphaQuality: 100, smartSubsample: true, effort: 6 });
const report = (name, size, extra = '') => console.log(`${name}\t${Math.round(size / 1024)} KB${extra}`);

async function renderCard(browser, card, view) {
  const name = stillName(card, view);
  const page = await open(browser, path.parse(name).name, documentFor(card.css(view), card.html(view), view, widthOf(card, view)), widthOf(card, view), view);
  try {
    const png = await page.locator('#card').screenshot({ omitBackground: true, animations: 'disabled' });
    const info = await webp(png).toFile(path.join(OUT, name));
    report(name, info.size, `\t${info.width}x${info.height}`);
    if (card.moving) await renderMoving(page, card, view);
  } finally {
    await page.close();
  }
}

// The opening as one self-contained SVG: a picture per card, moved by CSS along the curve, under a
// single picture of the head and the words. With no animation support it is the same as the still.
async function renderMoving(page, card, view) {
  const MARGIN = 26; // room for the shadow
  const uri = async (png, quality) => `data:image/webp;base64,${(await webp(png, quality).toBuffer()).toString('base64')}`;
  const { width, height, radius } = await page.evaluate(() => {
    const el = document.getElementById('card');
    return { width: el.offsetWidth, height: el.offsetHeight, radius: parseFloat(getComputedStyle(el).borderRadius) };
  });
  const cards = slide(view);
  await page.addStyleTag({ content: '#card{background:none!important;overflow:visible!important}' });
  await page.addStyleTag({ content: '.drift{display:none}' });
  const over = await uri(await page.locator('#card').screenshot({ omitBackground: true }), 86);
  await page.addStyleTag({ content: `.drift{display:block!important}.over{display:none}.c{visibility:hidden;left:0!important;top:0!important;transform:translate(${MARGIN}px,${MARGIN}px)!important}` });
  const [w, h] = await page.evaluate(() => { const el = document.querySelector('.c'); return [el.offsetWidth, el.offsetHeight]; });
  const parts = [];
  for (const { id, path: poses } of cards) {
    await page.evaluate((on) => document.querySelectorAll('.c').forEach((el) => { el.style.visibility = el.id === on ? 'visible' : 'hidden'; }), id);
    const box = { x: 0, y: 0, width: w + 2 * MARGIN, height: h + 2 * MARGIN };
    const href = await uri(await page.screenshot({ clip: box, omitBackground: true }), 82);
    const at = ({ x, y, turn }) => `transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${turn.toFixed(2)}deg)`;
    parts.push({
      frames: `@keyframes ${id}{${poses.map((p, i) => `${+((i / (poses.length - 1)) * 100).toFixed(2)}%{${at(p)}}`).join('')}}`,
      rule: `#${id}{animation-name:${id};${at(poses[poses.length - 1])}}`,
      image: `<g id="${id}" class="c"><image x="${-w / 2 - MARGIN}" y="${-h / 2 - MARGIN}" width="${box.width}" height="${box.height}" href="${href}"/></g>`,
    });
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><style>`
    + `.c{animation:4.6s linear both}${parts.map((p) => p.rule + p.frames).join('')}@media (prefers-reduced-motion:reduce){.c{animation:none!important}}</style>`
    + `<clipPath id="r"><rect width="${width}" height="${height}" rx="${radius}"/></clipPath><g clip-path="url(#r)">`
    + `<rect width="${width}" height="${height}" fill="${C.paper}"/>${parts.map((p) => p.image).join('')}`
    + `<image width="${width}" height="${height}" href="${over}"/></g></svg>\n`;
  fs.writeFileSync(path.join(OUT, movingName(card, view)), svg);
  report(movingName(card, view), Buffer.byteLength(svg));
}

async function renderPond(browser, card) {
  const { width, height, scale, period, fps } = SCENE;
  const file = path.join(BUILD, 'pond.html');
  const script = fs.readFileSync(path.join(ROOT, 'src/koi/koi.js'), 'utf8');
  fs.writeFileSync(file, documentFor(sceneCss, `${sceneHtml}<script>${script}</script>`, 'wide', width));
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  try {
    await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
    await page.evaluate(async ([scene, fonts]) => {
      await Promise.all(fonts.map((f) => document.fonts.load(f)));
      await document.fonts.ready;
      const box = document.getElementById('card').getBoundingClientRect();
      const words = [...document.querySelectorAll('[data-words]')].map((el) => {
        const r = el.getBoundingClientRect();
        // The box of a line of type is taller than its letters, so the fish may come a little closer.
        const slack = r.height * 0.22;
        return { left: r.left - box.left, right: r.right - box.left, top: r.top - box.top + slack, bottom: r.bottom - box.top };
      });
      window.koi.setup(document.querySelector('canvas'), { ...scene, words });
    }, [SCENE, REQUIRED_FONTS]);
    const count = Math.round(period * fps);
    const size = { width: Math.round(width * scale), height: Math.round(height * scale) };
    const frames = [];
    for (let i = 0; i < count; i += 1) {
      await page.evaluate((t) => window.koi.draw(t), (i / count) * period);
      const png = await page.locator('#card').screenshot({ omitBackground: true });
      frames.push(await sharp(png).ensureAlpha().raw().toBuffer());
    }
    const strip = sharp(Buffer.concat(frames), {
      limitInputPixels: false,
      raw: { ...size, height: size.height * count, channels: 4, pageHeight: size.height },
    });
    const info = await strip.gif({ colours: 64, dither: 0, effort: 10, reuse: true, interFrameMaxError: 6, loop: 0, delay: Array(count).fill(Math.round(1000 / fps)) })
      .toFile(path.join(OUT, stillName(card, 'wide')));
    report(stillName(card, 'wide'), info.size, `\t${size.width}x${size.height}, ${count} frames`);
  } finally {
    await page.close();
  }
}

const only = process.argv.slice(2);
const selected = only.length ? CARDS.filter((card) => only.includes(card.id) || only.includes(card.file)) : CARDS;
const unmatched = only.filter((id) => !CARDS.some((card) => card.id === id || card.file === id));
if (unmatched.length) throw new Error(`No card matches: ${unmatched.join(', ')}`);

fs.mkdirSync(BUILD, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });
// CHROMIUM points at a browser when the one Playwright expects is not installed.
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const failures = [];
try {
  const jobs = selected.flatMap((card) => (card.gif ? [() => renderPond(browser, card)] : viewsOf(card).map((view) => () => renderCard(browser, card, view))));
  const worker = async () => {
    while (jobs.length) await jobs.shift()().catch((err) => failures.push(err.message));
  };
  await Promise.all(Array.from({ length: AT_ONCE }, worker));
} finally {
  await browser.close();
}

if (failures.length) {
  console.error(failures.map((f) => `✗ ${f}`).join('\n'));
  process.exit(1);
}

if (!only.length) {
  const keep = new Set(expectedFiles());
  const stale = fs.readdirSync(OUT).filter((f) => !keep.has(f));
  stale.forEach((f) => fs.rmSync(path.join(OUT, f)));
  if (stale.length) console.log(`removed stale: ${stale.join(', ')}`);
}
