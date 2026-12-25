// The look of the README cards: rvaclassic.xyz as redesigned in December 2026.
// Headings and numbers are DM Serif Display, italic on the word that matters. Everything else is Inter.
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as icons from 'simple-icons';

const HERE = path.dirname(fileURLToPath(import.meta.url));

export const asset = (rel) => pathToFileURL(path.join(HERE, 'assets', rel)).href;

export const C = {
  paper: '#F4F4F6',
  ink: '#17101F',
  text: '#3B3247',
  mute: '#62586D',
  purple: '#7239A8',
  lavender: '#C3A1F2',
  soft: '#DCD0EC',
  lilac: '#EDE6F7',
  night: '#0D0914',
  nightCard: '#191222',
};

// Every card is drawn twice. GitHub shrinks a wide picture to fit a phone until its text cannot
// be read, so phones get their own layout at half the width.
export const VIEWS = { wide: 880, phone: 440 };

const FONTS = [
  ['DM Serif', 'normal', 400, 'dm-serif-display-normal.woff2'],
  ['DM Serif', 'italic', 400, 'dm-serif-display-italic.woff2'],
  ['Inter', 'normal', '100 900', 'inter-variable.woff2'],
];
export const REQUIRED_FONTS = ['400 20px "DM Serif"', 'italic 400 20px "DM Serif"', '400 20px Inter', '600 20px Inter'];

const fontFaces = FONTS.map(([family, style, weight, file]) => `@font-face{font-family:'${family}';font-style:${style};`
  + `font-weight:${weight};font-display:block;src:url('${asset(`fonts/${file}`)}') format('woff2')}`).join('\n');

export const BASE_CSS = `${fontFaces}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:transparent}
body{font:400 16px/1.55 Inter,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision}
img,svg{display:block}
ul,ol{list-style:none}
em{font-style:italic}
h1,h2,h3,h4,.serif{font-family:'DM Serif',serif;font-weight:400;letter-spacing:-.02em;text-wrap:balance}
p,li,figcaption,blockquote,small{text-wrap:pretty}

.poster{--text:${C.text};--mute:${C.mute};--line:rgba(23,16,31,.14);--accent:${C.purple};
  position:relative;overflow:hidden;width:${VIEWS.wide}px;padding:54px 48px 50px;border-radius:18px;background:${C.paper};color:${C.ink}}
.poster.night{--text:#CBC2D6;--mute:#A79DB4;--line:rgba(255,255,255,.16);--accent:${C.lavender};background:${C.night};color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}
.poster.purple{--text:#F0E8FA;--mute:#DCCBF0;--line:rgba(255,255,255,.3);--accent:#fff;background:${C.purple};color:#fff}
.poster.lilac{--text:#24104A;--mute:#5A4680;--line:rgba(36,16,74,.2);background:${C.lilac};color:#24104A}
h2{font-size:84px;line-height:.94;letter-spacing:-.032em}
h3{font-size:44px;line-height:1.04}
.lead{font-size:18px;line-height:1.55;color:var(--text)}
.kind{font-size:14.5px;font-weight:500;line-height:1.4;color:var(--mute)}
.note{font-size:14px;line-height:1.5;color:var(--mute)}
.head{display:flex;align-items:flex-end;justify-content:space-between;gap:32px}
.head .lead{max-width:330px;padding-bottom:4px}
.pill{display:inline-flex;align-items:center;gap:10px;padding:12px 18px 12px 20px;border-radius:99px;background:${C.purple};color:#fff;
  font-size:16px;font-weight:500;line-height:1.2;white-space:nowrap}
.pill.white{background:#fff;color:${C.ink}}
.ar{width:1.05em;height:1.05em;flex:none}
.tape{position:absolute;z-index:3;width:150px;height:37.5px;background:url('${asset('portfolio/tape.webp')}') 0 0/150px 37.5px;
  filter:drop-shadow(0 3px 4px rgba(23,16,31,.28));
  clip-path:polygon(0 0,2% 12%,0 25%,2% 38%,0 50%,2% 62%,0 75%,2% 88%,0 100%,100% 100%,98% 88%,100% 75%,98% 62%,100% 50%,98% 38%,100% 25%,98% 12%,100% 0)}

.phone .poster{width:${VIEWS.phone}px;padding:38px 26px 36px;border-radius:22px}
.phone h2{font-size:60px}
.phone h3{font-size:36px}
.phone .lead{font-size:18px}
.phone .kind,.phone .note{font-size:15px}
.phone .head{display:block}
.phone .head .lead{max-width:none;margin-top:14px}
`;

// Copy is plain text apart from *stars*, which set the italic.
export const esc = (s) => {
  if (s == null) throw new Error('Missing copy: a content.mjs field is undefined');
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
};
export const rich = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
export const plain = (s) => String(s).replace(/\*/g, '');

export const tape = (style) => `<i class="tape" style="${style}"></i>`;

const stroke = (d, width = 2) => `<svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
export const OUT = stroke('M7 17 17 7M9 7h8v8');
export const GO = stroke('M5 12h14M13 6l6 6-6 6');
export const PLAY = '<svg class="ar" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6L19 12z"/></svg>';
export const STAR = '<svg class="ar" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C12.8 8 16 11.2 24 12 16 12.8 12.8 16 12 24 11.2 16 8 12.8 0 12 8 11.2 11.2 8 12 0Z"/></svg>';

// Brand icons for the chips. LinkedIn is not in Simple Icons, so it gets a plain "in" mark.
const SI = {
  x: icons.siX, tiktok: icons.siTiktok, youtube: icons.siYoutube, instagram: icons.siInstagram,
  telegram: icons.siTelegram, github: icons.siGithub,
};

export function icon(id, color = 'currentColor', size = 22) {
  if (id === 'linkedin') {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="4.5" fill="${color}"/><text x="12" y="17.2" text-anchor="middle" font-family="Inter" font-weight="700" font-size="13.5" fill="${C.purple}">in</text></svg>`;
  }
  if (id === 'email') {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>`;
  }
  if (id === 'site') {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.6 3.9 5.8 3.9 9.5s-1.3 6.9-3.9 9.5c-2.6-2.6-3.9-5.8-3.9-9.5s1.3-6.9 3.9-9.5z"/></svg>`;
  }
  if (id === 'consensus') return STAR.replace('class="ar"', `width="${size}" height="${size}"`);
  if (id === 'uplift') {
    return `<img src="${asset('brand/operator-uplift-mark.svg')}" width="${size}" height="${size}" style="object-fit:contain" alt="">`;
  }
  const si = SI[id];
  if (!si) throw new Error(`Unknown icon: ${id}`);
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" aria-hidden="true"><path d="${si.path}"/></svg>`;
}
