// Build: Operator Uplift, the work at Candles, then every other product.
import { BUILDS, BUILDS_INTRO, CANDLES, LINKS, MORE_BUILDS, RECEIPTS, SECTIONS, UPLIFT } from '../content.mjs';
import { C, OUT, asset, esc, icon, plain, rich, tape } from '../theme.mjs';

export const uplift = {
  id: 'uplift',
  link: LINKS.uplift,
  alt: `${SECTIONS.build.word}. ${SECTIONS.build.line} ${UPLIFT.kicker}: ${UPLIFT.name} ${UPLIFT.tagline.join(' ')} ${UPLIFT.body} `
    + `${UPLIFT.badges.join(', ')}. ${UPLIFT.cta}. So far: ${RECEIPTS.map((r) => `${r.value}: ${r.title}, ${r.sub}.`).join(' ')}`,
  css: () => `
.build{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:0 34px}
.copy{padding-top:4px}
.copy .kind{margin:12px 0 0}
.copy h3{margin:38px 0 16px;font-size:34px;white-space:nowrap}
.badges{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 26px}
.badges li{padding:7px 13px;border-radius:99px;background:${C.lilac};color:#4B2378;font-size:14px;font-weight:500;line-height:1.3}
.screens{position:relative;height:512px;border-radius:26px;background:url(${asset('portfolio/uplift-lake.webp')}) 46% 50%/cover}
.screens div{position:absolute;inset:0;overflow:hidden;border-radius:26px}
.screens img{position:absolute;border:6px solid #2A1B12;border-radius:27px;box-shadow:0 26px 44px -14px rgba(30,20,12,.65)}
.s1{left:-46px;top:92px;width:174px;transform:rotate(-9deg)}
.s3{right:-46px;top:92px;width:174px;transform:rotate(9deg)}
.s2{left:67px;top:30px;width:206px;z-index:2}
.receipts{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,1fr);gap:0 22px;margin-top:40px;border-top:1px solid var(--line)}
.receipts li{padding-top:20px}
.receipts b{display:block;font:400 40px/1 'DM Serif';letter-spacing:-.025em;color:var(--accent)}
.receipts strong{display:block;margin-top:10px;font-size:15px;font-weight:600;line-height:1.3}
.receipts span{display:block;margin-top:4px;font-size:13.5px;line-height:1.42;color:var(--mute)}
.receipts span::first-letter{text-transform:uppercase}
.phone .build{display:block}
.phone .copy h3{margin:32px 0 14px;font-size:32px}
.phone .badges li{font-size:15px}
.phone .screens{height:460px;margin-top:44px}
.phone .s1{left:-20px}.phone .s3{right:-20px}.phone .s2{left:91px}
.phone .receipts{grid-template-columns:1fr 1fr;gap:4px 20px;margin-top:34px}
.phone .receipts strong{font-size:16px}
.phone .receipts span{font-size:14.5px}
`,
  html: () => `
<div id="card" class="poster build">
  <div class="copy">
    <h2>${esc(SECTIONS.build.word)}</h2>
    <p class="kind">${esc(SECTIONS.build.line)}</p>
    <h3>${esc(UPLIFT.name)}<br><em>${UPLIFT.tagline.map(esc).join('<br>')}</em></h3>
    <p class="lead" style="font-size:17px">${esc(UPLIFT.body)}</p>
    <ul class="badges">${UPLIFT.badges.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    <span class="pill">${esc(UPLIFT.cta)} ${OUT}</span>
  </div>
  <div class="screens">${tape('left:50%;top:-17px;margin-left:-75px;transform:rotate(-4deg)')}<div>
    ${UPLIFT.screens.map((file, i) => `<img class="s${i + 1}" src="${asset(`app/${file}`)}" alt="">`).join('\n    ')}
  </div></div>
  <ul class="receipts">${RECEIPTS.map((r) => `<li><b>${esc(r.value)}</b><strong>${esc(r.title)}</strong><span>${esc(r.sub)}</span></li>`).join('')}</ul>
</div>`,
};

export const candles = {
  id: 'candles',
  link: LINKS.candles,
  alt: `${CANDLES.kicker}: ${CANDLES.name} ${CANDLES.tagline} ${CANDLES.body} ${CANDLES.place.value} ${CANDLES.place.label}. ${CANDLES.cta}. ${CANDLES.note}`,
  css: () => `
.job-card{display:grid;grid-template-columns:488px 1fr;gap:34px;align-items:center;padding:40px 44px 40px 40px}
.job-card>img{width:100%;border-radius:14px}
.job-card h3{margin:10px 0 12px;font-size:36px}
.job-card .lead{margin-bottom:18px;font-size:15.5px;line-height:1.5}
.job-card .place{display:flex;align-items:center;gap:12px;margin:-2px 0 18px;font-size:14.5px;font-weight:500;line-height:1.35}
.job-card .place b{font:400 38px/1 'DM Serif';letter-spacing:-.025em;color:var(--accent);white-space:nowrap}
.job-card .note{margin-top:12px;font-size:13px}
.phone .job-card{display:block;padding:26px 26px 34px}
.phone .job-card>img{margin-bottom:24px}
.phone .job-card h3{font-size:40px}
.phone .job-card .lead{font-size:18px}
.phone .job-card .place{font-size:17px}
.phone .job-card .place b{font-size:46px}
.phone .job-card .note{font-size:15px}
`,
  html: () => `
<div id="card" class="poster job-card">
  <img src="${asset('films/candles-home.webp')}" alt="">
  <div>
    <p class="kind">${esc(CANDLES.kicker)}</p>
    <h3>${esc(CANDLES.name)}<br><em>${esc(CANDLES.tagline)}</em></h3>
    <p class="lead">${esc(CANDLES.body)}</p>
    <p class="place"><b>${esc(CANDLES.place.value)}</b>${esc(CANDLES.place.label)}</p>
    <span class="pill">${esc(CANDLES.cta)} ${OUT}</span>
    <p class="note">${esc(CANDLES.note)}</p>
  </div>
</div>`,
};

export const buildsIntro = {
  id: 'builds-intro',
  tone: 'night',
  link: LINKS.builder,
  alt: `${plain(BUILDS_INTRO.title)} ${BUILDS_INTRO.line}`,
  css: () => `
.more-head{padding:44px 48px 42px}
.more-head h2{font-size:68px}
.more-head .lead{margin-top:16px}
.phone .more-head{padding:36px 26px 34px}
.phone .more-head h2{font-size:56px}
`,
  html: () => `
<div id="card" class="poster night more-head">
  <h2>${rich(BUILDS_INTRO.title)}</h2>
  <p class="lead">${esc(BUILDS_INTRO.line)}</p>
</div>`,
};

const host = (url) => new URL(url).host;

// Two tiles share a README row, so they are drawn at 640px (a laptop shows them at about 436px)
// and at 210px for a phone, which shows them at about 172px.
const tile = (b) => ({
  id: `tile-${b.slug}`,
  tone: 'night',
  widths: { wide: 640, phone: 210 },
  link: b.repo ? `https://github.com/${b.repo}` : b.url,
  alt: `${b.name}. ${b.tag}. ${b.desc}`,
  css: () => `
.poster.tile{width:640px;height:664px;padding:26px 28px 0;border-radius:26px}
.tile>img{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;border-radius:16px}
.tile .kind{margin-top:24px;font-size:20px;color:var(--mute)}
.tile h3{margin-top:7px;font-size:42px}
.tile .lead{margin-top:10px;font-size:21px;line-height:1.42;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.tile .foot{position:absolute;left:28px;bottom:26px;display:flex;align-items:center;gap:9px;font-size:18px;font-weight:500;line-height:1;color:var(--accent)}
.phone .poster.tile{width:210px;height:312px;padding:9px 9px 0;border-radius:16px}
.phone .tile>img{border-radius:9px}
.phone .tile .kind{margin:12px 4px 0;font-size:12.5px;line-height:1.3}
.phone .tile h3{margin:4px 4px 0;font-size:24px}
.phone .tile .lead{margin:7px 4px 0;font-size:14px;line-height:1.4;-webkit-line-clamp:7}
.phone .tile .foot{display:none}
`,
  html: () => `
<div id="card" class="poster night tile">
  <img src="${asset(`builds/${b.slug}.jpg`)}" alt="">
  <p class="kind">${esc(b.tag)}</p>
  <h3>${esc(b.name)}</h3>
  <p class="lead">${esc(b.desc)}</p>
  <span class="foot">${b.repo ? `${icon('github', C.lavender, 19)}${esc(b.repo)}` : esc(host(b.url))} ${OUT}</span>
</div>`,
});

export const tiles = BUILDS.map(tile);

export const moreBuilds = {
  id: 'more-builds',
  tone: 'night',
  link: LINKS.repos,
  alt: `Also shipped: ${MORE_BUILDS.map((b) => `${b.name}, ${b.line}`).join('; ')}. See every repository.`,
  css: () => `
.also{padding:44px 48px 46px}
.also h3{font-size:40px}
.also ul{display:grid;grid-template-columns:1fr 1fr;gap:0 40px;margin-top:20px;border-top:1px solid var(--line)}
.also li{padding:15px 0 14px;border-bottom:1px solid var(--line)}
.also b{display:block;font:400 23px/1.15 'DM Serif';letter-spacing:-.012em}
.also span{display:block;margin-top:4px;font-size:15px;line-height:1.4;color:var(--mute)}
.also li span::first-letter{text-transform:uppercase}
.also .all{display:inline-flex;align-items:center;gap:9px;margin-top:24px;font-size:17px;font-weight:500;color:var(--accent)}
.phone .also{padding:34px 26px 36px}
.phone .also ul{grid-template-columns:1fr}
.phone .also b{font-size:25px}
.phone .also span{font-size:16px}
.phone .also .all{font-size:18px}
`,
  html: () => `
<div id="card" class="poster night also">
  <h3>Also shipped</h3>
  <ul>${MORE_BUILDS.map((b) => `<li><b>${esc(b.name)}</b><span>${esc(b.line)}</span></li>`).join('')}</ul>
  <span class="all">See every repository ${OUT}</span>
</div>`,
};
