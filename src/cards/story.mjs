// Compete: hackathon finishes, everything before Solana, then the residencies under the koi.
import { BEFORE, LINKS, POND, SECTIONS, WINS } from '../content.mjs';
import { STAR, asset, esc, plain, rich, tape } from '../theme.mjs';

const winRow = (r) => `<li><i class="place${r.place.length > 4 ? ' long' : ''}">${esc(r.place)}</i><p><b>${esc(r.event)}</b><span>${esc(r.org)}<i> · ${esc(r.pool)}</i></span></p><small>${esc(r.pool)}</small></li>`;
const winAlt = (r) => `${r.place}: ${r.event} (${r.org}, ${r.pool}).`;

export const wins = {
  id: 'wins',
  link: LINKS.builder,
  alt: `${SECTIONS.compete.word}. ${SECTIONS.compete.line} ${WINS.count} ${plain(WINS.title)} ${WINS.line} `
    + `${WINS.rows.map(winAlt).join(' ')} ${WINS.trading.title}. ${WINS.trading.rows.map(winAlt).join(' ')} ${WINS.note}`,
  css: () => `
.count{display:grid;grid-template-columns:auto 1fr 172px;align-items:center;gap:26px;margin-top:44px}
.count>b{font:400 176px/.78 'DM Serif';letter-spacing:-.05em;color:var(--accent)}
.count h3{font-size:46px}
.count .lead{margin-top:12px;font-size:16px;line-height:1.5}
.proof{position:relative;transform:rotate(3deg)}
.proof img{width:100%;border-radius:8px;box-shadow:0 24px 40px -18px rgba(23,16,31,.6)}
.list{margin-top:38px;border-top:1px solid var(--line)}
.list li{display:grid;grid-template-columns:96px 1fr auto;align-items:center;gap:16px;padding:12px 0;border-bottom:1px solid var(--line)}
.place{font:italic 400 31px/1 'DM Serif';letter-spacing:-.02em;color:var(--accent)}
.place.long{font-size:22px}
.list b{font-size:17px;font-weight:600;line-height:1.35}
.list p{line-height:1.35}
.list span{margin-left:9px;font-size:15px;color:var(--mute)}
.list span i{display:none;font-style:normal}
.list small{font-size:15px;color:var(--mute);white-space:nowrap}
.trading{margin-top:40px;font-size:30px}
.trading+.list{margin-top:14px}
.wins .note{margin-top:18px}
.phone .count{grid-template-columns:166px 1fr;gap:22px 18px;margin-top:34px}
.phone .count>b{font-size:148px}
.phone .count h3{font-size:32px}
.phone .count .lead{grid-column:2;margin-top:0;font-size:17px}
.phone .count .proof{grid-column:1;grid-row:2;width:150px;margin:6px 0 0 4px}
.phone .list li{grid-template-columns:78px 1fr;gap:14px;padding:12px 0}
.phone .place.long{font-size:21px}
.phone .list b{display:block;font-size:17.5px}
.phone .list span{display:block;margin:2px 0 0;font-size:15.5px}
.phone .list span i{display:inline}
.phone .list small{display:none}
`,
  html: (view) => {
    const lead = `<p class="lead">${esc(WINS.line)}</p>`;
    const phone = view === 'phone';
    return `
<div id="card" class="poster wins">
  <div class="head"><h2>${esc(SECTIONS.compete.word)}</h2><p class="lead">${esc(SECTIONS.compete.line)}</p></div>
  <div class="count"><b>${esc(WINS.count)}</b><div><h3>${rich(WINS.title)}</h3>${phone ? '' : lead}</div>${phone ? lead : ''}
    <figure class="proof">${tape('left:-34px;top:-14px;transform:rotate(-22deg)')}<img src="${asset('site/dflow-winner-graphic.webp')}" alt=""></figure></div>
  <ol class="list">${WINS.rows.map(winRow).join('')}</ol>
  <h3 class="trading">${esc(WINS.trading.title)}</h3>
  <ol class="list">${WINS.trading.rows.map(winRow).join('')}</ol>
  <p class="note">${esc(WINS.note)}</p>
</div>`;
  },
};

export const before = {
  id: 'before',
  link: LINKS.founder,
  alt: `${plain(BEFORE.title)} ${BEFORE.line} ${BEFORE.rows.map((r) => `${r.value}: ${r.title}. ${r.body}`).join(' ')} ${BEFORE.note}`,
  css: () => `
.before .lead{margin-top:18px;max-width:560px}
.rows{margin-top:34px}
.rows li{display:grid;grid-template-columns:140px 1fr 236px;gap:22px;align-items:center;padding:18px 0;border-top:1px solid var(--line)}
.rows>li>b{font:400 58px/1 'DM Serif';letter-spacing:-.03em;color:var(--accent)}
.rows h3{font-size:28px;line-height:1.1}
.rows p{margin-top:7px;font-size:15.5px;line-height:1.5;color:var(--text)}
.rows figure{position:relative}
.rows img{width:236px;height:148px;border-radius:12px;object-fit:cover}
.rows img.top{object-position:50% 27%}
.before .note{margin-top:4px;padding-top:18px;border-top:1px solid var(--line);font-size:15px}
.phone .before .note{font-size:16px}
.phone .rows li{grid-template-columns:1fr 146px;gap:0 18px;align-items:start;padding:20px 0 22px}
.phone .rows>li>b{grid-column:1/-1;margin-bottom:8px;font-size:60px}
.phone .rows h3{font-size:28px}
.phone .rows p{font-size:16.5px}
.phone .rows figure{margin-top:-58px}
.phone .rows img{width:146px;height:176px;border-radius:12px}
.phone .rows .tape{left:14px!important;margin-left:0!important;width:118px;height:29.5px;background-size:118px 29.5px}
`,
  html: () => `
<div id="card" class="poster before">
  <h2>${rich(BEFORE.title)}</h2>
  <p class="lead">${esc(BEFORE.line)}</p>
  <ul class="rows">${BEFORE.rows.map((r, i) => `<li><b>${esc(r.value)}</b><div><h3>${esc(r.title)}</h3><p>${esc(r.body)}</p></div><figure>${i === 0 ? tape('left:50%;top:-17px;margin-left:-75px;transform:rotate(-4deg)') : ''}<img class="${r.focus === 'top' ? 'top' : ''}" src="${asset(r.photo)}" alt=""></figure></li>`).join('')}</ul>
  <p class="note">${esc(BEFORE.note)}</p>
</div>`,
};

// The pond is a GIF (see ../koi/), because GitHub puts a pause button on GIFs.
export const pond = {
  id: 'pond',
  gif: true,
  tone: 'lilac',
  link: LINKS.pond,
  alt: `${plain(POND.title)} Pixel koi swimming in a lilac pond. ${POND.tip}.`,
};

export const pondFacts = {
  id: 'pond-facts',
  tone: 'lilac',
  link: LINKS.pond,
  alt: POND.facts.join(' '),
  css: () => `
.poster.facts{padding:36px 48px 38px}
.facts ul{display:grid;grid-template-columns:1fr 1fr;gap:18px 40px}
.facts li{position:relative;padding-left:28px;font-size:16px;line-height:1.5;color:var(--text)}
.facts li .ar{position:absolute;left:0;top:4px;width:16px;height:16px;color:var(--accent)}
.phone .poster.facts{padding:32px 26px 34px}
.phone .facts ul{grid-template-columns:1fr;gap:16px}
.phone .facts li{font-size:17.5px}
`,
  html: () => `
<div id="card" class="poster lilac facts"><ul>${POND.facts.map((f) => `<li>${STAR}${esc(f)}</li>`).join('')}</ul></div>`,
};
