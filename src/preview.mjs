// Frames README.md like the profile page and pictures it on a laptop, a tablet and a phone, in
// GitHub's light and dark themes. Images are served from the local img/.
// GitHub's POST /markdown endpoint is not used: it treats a linked <picture> differently from the
// real README renderer (check with GET /repos/{o}/{r}/readme as html+json).
// Usage: npm run preview [-- outDir]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { RAW_BASE } from './content.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.resolve(process.argv[2] ?? path.join(ROOT, '.preview'));

// The profile README box: 896px wide on a 1280px window, 16px gutters on a phone.
const VIEWS = [
  { name: 'laptop', viewport: { width: 1280, height: 900 }, frame: 896, pad: 24, schemes: ['light', 'dark'] },
  { name: 'tablet', viewport: { width: 834, height: 1112 }, frame: 530, pad: 24, schemes: ['light'] },
  { name: 'phone', viewport: { width: 390, height: 844 }, frame: 358, pad: 0, schemes: ['light', 'dark'] },
];
const SCHEMES = {
  light: { bg: '#ffffff', border: '#d0d7de', text: '#59636e' },
  dark: { bg: '#0d1117', border: '#3d444d', text: '#9198a1' },
};
const TYPES = { '.webp': 'image/webp', '.svg': 'image/svg+xml', '.gif': 'image/gif' };

const body = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
const markdownCss = (scheme) => fs.readFileSync(path.join(ROOT, `node_modules/github-markdown-css/github-markdown-${scheme}.css`), 'utf8');

const pageHtml = (scheme, view) => {
  const c = SCHEMES[scheme];
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<style>${markdownCss(scheme)}
body{margin:0;background:${c.bg}}
.frame{box-sizing:border-box;width:${view.frame}px;margin:24px auto;border:${view.pad ? 1 : 0}px solid ${c.border};border-radius:6px;padding:${view.pad}px}
.path{font:12px ui-monospace,SFMono-Regular,Menlo,monospace;color:${c.text};margin-bottom:16px}
.markdown-body{background:transparent}</style></head>
<body><div class="frame"><div class="path">operatoruplift / README.md</div><article class="markdown-body">${body}</article></div></body></html>`;
};

async function shoot(browser, scheme, view) {
  const page = await browser.newPage({ viewport: view.viewport, colorScheme: scheme, deviceScaleFactor: 1 });
  let bytes = 0;
  await page.route(`${RAW_BASE}**`, (route) => {
    const file = path.join(ROOT, 'img', new URL(route.request().url()).pathname.split('/').pop());
    if (!fs.existsSync(file)) return route.fulfill({ status: 404 });
    bytes += fs.statSync(file).size;
    return route.fulfill({ path: file, contentType: TYPES[path.extname(file)] });
  });
  const name = `${view.name}-${scheme}`;
  const file = path.join(OUT, `${name}.html`);
  fs.writeFileSync(file, pageHtml(scheme, view));
  await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
  const { broken, small, height } = await page.evaluate(() => {
    const images = [...document.images];
    return {
      broken: images.filter((i) => !i.naturalWidth).map((i) => i.currentSrc || i.src),
      small: images.filter((i) => i.naturalWidth && /-phone\./.test(i.currentSrc)).length,
      height: document.documentElement.scrollHeight,
    };
  });
  if (broken.length) throw new Error(`${name}: broken images ${broken.join(', ')}`);
  await page.waitForTimeout(5200); // let the opening come to rest
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
  console.log(`${name}.png\t${view.viewport.width}x${height}\t${small} phone drawings\t${(bytes / 1048576).toFixed(1)} MB loaded`);
  await page.close();
}

fs.mkdirSync(OUT, { recursive: true });
// CHROMIUM points at a browser when the one Playwright expects is not installed.
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
try {
  await Promise.all(VIEWS.flatMap((view) => view.schemes.map((scheme) => shoot(browser, scheme, view))));
} finally {
  await browser.close();
}
