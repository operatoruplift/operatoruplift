// The opening of rvaclassic.xyz: the taped head, with cards of work passing behind it.
// It ships as a still and as an SVG in which the cards slide in and come to rest. The slide ends
// after a few seconds because GitHub gives no pause button for this kind of picture.
import { HERO, LINKS } from '../content.mjs';
import { C, OUT, STAR, asset, esc, plain, rich } from '../theme.mjs';

// The portfolio's own curve, in its 1440px frame. It runs from right to left.
const CURVE = [[1760, 258], [1560, 328], [1365, 388], [1207, 419], [1033, 436], [846, 433], [660, 408], [440, 396],
  [225, 387], [65, 366], [-130, 330], [-330, 280]];

// `k` scales the curve, `drop` lowers it, `first` is where the first card rests along it (px).
// `cards` runs from right to left: 0 to 11 are cells of portfolio/track.webp.
const LAYOUT = {
  wide: {
    height: 642, k: 0.611, drop: 88, size: [112, 140], gap: 125, first: 196,
    cards: [11, 1, 5, 0, 4, 6, 'candles', 10, 9, 2],
  },
  phone: {
    height: 912, k: 0.415, drop: 512, size: [86, 107], gap: 96, first: 262,
    cards: [1, 6, 0, 5, 'candles', 10, 4, 2],
  },
};

// Catmull-Rom through the points, sampled as [x, y, distance].
function sample(points) {
  const out = [];
  for (let i = 0; i < points.length - 1; i += 1) {
    const [p0, p1, p2, p3] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]];
    for (let step = i ? 1 : 0; step <= 60; step += 1) {
      const t = step / 60;
      const at = (a) => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t * t
        + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t ** 3);
      const [x, y] = [at(0), at(1)];
      const last = out[out.length - 1];
      out.push([x, y, last ? last[2] + Math.hypot(x - last[0], y - last[1]) : 0]);
    }
  }
  return out;
}

function pose(line, distance) {
  const i = Math.max(1, line.findIndex((p) => p[2] >= distance));
  const [a, b] = [line[i - 1], line[i]];
  const t = (distance - a[2]) / (b[2] - a[2]);
  // Cards face the way they came from, so they tilt with the curve and stay upright.
  return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, turn: (Math.atan2(a[1] - b[1], a[0] - b[0]) * 180) / Math.PI };
}

const lineFor = ({ k, drop }) => sample(CURVE.map(([x, y]) => [x * k, y * k + drop]));

// Where every card is, from the right edge to its resting place, slowing down on the way.
const STEPS = 18;
export function slide(view) {
  const layout = LAYOUT[view];
  const line = lineFor(layout);
  return layout.cards.map((art, i) => {
    const rest = layout.first + i * layout.gap;
    const from = Math.max(0, rest - layout.gap * 6);
    const path = Array.from({ length: STEPS + 1 }, (_, step) => pose(line, from + (rest - from) * (1 - (1 - step / STEPS) ** 3)));
    return { id: `c${i}`, art, path };
  });
}

const cell = (art) => (art === 'candles'
  ? `<b class="job"><small>Lead Engineer, 2026</small>Candles</b>`
  : '');
const face = (art) => (art === 'candles'
  ? `background:${C.night} url('${asset('films/candles-home.webp')}') 0 100%/430% auto`
  : `background:url('${asset('portfolio/track.webp')}') ${(((art % 4) + 0.5) * 1.02 - 0.5) / 0.0308}% ${((Math.floor(art / 4) + 0.5) * 1.02 - 0.5) / 0.0206}%/408% 306%`);

const RING = 'RVACLASSIC · BUILD · COMPETE · CREATE ·';

export const hero = {
  id: 'hero',
  moving: true,
  link: LINKS.site,
  alt: `Matt Sim, RVAClassic. ${plain(HERO.lines.join(' '))} ${HERO.hello} ${HERO.roles.join('. ')}. `
    + 'A sculpted head wrapped in purple tape printed SHIPPED, with cards of my work passing behind it.',
  css: (view) => {
    const { height, size: [w, h] } = LAYOUT[view];
    return `
.hero{height:${height}px;padding:0}
.c{position:absolute;left:${-w / 2}px;top:${-h / 2}px;width:${w}px;height:${h}px;border-radius:10px;
  box-shadow:0 10px 20px -8px rgba(23,16,31,.45),0 1px 4px rgba(23,16,31,.16)}
.job{position:absolute;left:10%;right:6%;bottom:9%;font:400 ${w * 0.215}px/1 'DM Serif';letter-spacing:-.02em;color:#fff}
.job small{display:block;margin-bottom:.35em;font:500 ${w * 0.078}px/1.2 Inter;letter-spacing:0;color:#D8D3DE}
.over{position:absolute;inset:0}
.bust{position:absolute;left:-76px;top:125px;width:600px}
.brand{position:absolute;left:34px;top:26px;display:flex;align-items:center;gap:11px;font:400 25px/1 'DM Serif';letter-spacing:-.01em}
.brand img{width:40px;height:40px}
.hero .pill{position:absolute;right:34px;top:26px;font-size:15px;padding:11px 16px 11px 18px}
h1{position:absolute;right:36px;top:96px;font-size:51px;line-height:.99;letter-spacing:-.04em;text-align:right;white-space:nowrap}
h1 span{display:block}
.who{position:absolute;right:36px;bottom:30px;width:336px}
.who b{display:block;margin-bottom:8px;font:400 28px/1.1 'DM Serif';letter-spacing:-.015em}
.who p{font-size:14.8px;line-height:1.5;color:${C.ink}}
.nb{white-space:nowrap}
.badge{position:absolute;left:24px;bottom:26px;width:104px;height:104px;border-radius:50%;background:${C.paper}}
.badge svg:first-child{width:100%;height:100%}
.badge text{font:600 12.6px Inter;fill:${C.ink}}
.badge .ar{position:absolute;left:34px;top:34px;width:36px;height:36px;color:${C.purple}}

.phone .bust{left:-34px;top:509px;width:470px}
.phone .brand{left:26px;top:26px}
.phone .hero .pill{right:24px;top:25px}
.phone h1{left:26px;right:auto;top:98px;font-size:54px;line-height:.98;text-align:left}
.phone .who{left:26px;right:22px;top:330px;bottom:auto;width:auto}
.phone .who b{font-size:29px}
.phone .who p{font-size:16px;line-height:1.48}
.phone .badge{display:none}
`;
  },
  html: (view) => `
<div id="card" class="poster paper hero">
  <div class="drift">${slide(view).map(({ id, art, path }) => {
    const { x, y, turn } = path[path.length - 1];
    return `<i class="c" id="${id}" style="transform:translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${turn.toFixed(2)}deg);${face(art)}">${cell(art)}</i>`;
  }).join('')}</div>
  <div class="over">
    <img class="bust" src="${asset('portfolio/bust.webp')}" alt="">
    <span class="brand"><img src="${asset('brand/rvaclassic-primary.svg')}" alt="">RVAClassic</span>
    <span class="pill">rvaclassic.xyz ${OUT}</span>
    <h1>${(view === 'phone' ? [...HERO.lines.slice(0, 2), 'content that', '*converts.*'] : HERO.lines).map((line) => `<span>${rich(line)}</span>`).join(' ')}</h1>
    <div class="who"><b>${esc(HERO.hello)}</b><p>${esc(HERO.roles.join('. ')).replace('Ex-Velocity', '<span class="nb">Ex-Velocity</span>')}.</p></div>
    <div class="badge" aria-hidden="true"><svg viewBox="0 0 142 142"><defs><path id="ring" d="M71 17a54 54 0 1 1 0 108 54 54 0 1 1 0-108"/></defs><text><textPath href="#ring" textLength="335" lengthAdjust="spacing">${RING}</textPath></text></svg>${STAR}</div>
  </div>
</div>`,
};
