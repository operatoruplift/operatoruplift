// Under the opening: what I do, who I work with, and the four numbers from the portfolio's box.
import { INTRO, LINKS, NUMBERS, PARTNERS } from '../content.mjs';
import { STAR, asset, esc, plain, rich } from '../theme.mjs';

const label = ({ name, role }) => (role.includes(name) ? role : `${name} (${role})`);

export const intro = {
  id: 'intro',
  tone: 'night',
  link: LINKS.partners,
  alt: `${plain(INTRO.lead)} ${INTRO.next} ${PARTNERS.title}: ${PARTNERS.list.map(label).join(', ')}. ${PARTNERS.also}`,
  css: () => `
.say{max-width:760px;font:400 41px/1.13 'DM Serif';letter-spacing:-.022em}
.say em{color:var(--accent)}
.next{display:flex;align-items:center;gap:10px;margin-top:22px;font-size:17px;color:var(--text)}
.next .ar{color:var(--accent)}
.who-with{margin:38px 0 22px;padding-top:24px;border-top:1px solid var(--line);font-size:15px;font-weight:500}
.logos{display:grid;grid-template-columns:repeat(6,1fr);gap:26px 18px}
.logos img{height:25px;width:auto;max-width:112px;object-fit:contain;object-position:0 50%}
.logos span{display:block;margin-top:9px;font-size:13px;line-height:1.35;color:var(--mute)}
.intro .note{margin-top:26px}
.phone .say{font-size:37px}
.phone .logos{grid-template-columns:repeat(3,1fr);gap:26px 16px}
.phone .logos img{max-width:108px}
.phone .logos span{font-size:14px}
`,
  html: () => `
<div id="card" class="poster night intro">
  <p class="say">${rich(INTRO.lead)}</p>
  <p class="next">${STAR}<span>${esc(INTRO.next)}</span></p>
  <p class="who-with">${esc(PARTNERS.title)}</p>
  <ul class="logos">${PARTNERS.list.map((p) => `<li><img src="${asset(`logos/${p.logo}`)}" alt=""><span>${esc(p.role)}</span></li>`).join('')}</ul>
  <p class="note">${esc(PARTNERS.also)}</p>
</div>`,
};

const TILT = [-3, 2.2, -1.8, 3];

export const numbers = {
  id: 'numbers',
  link: LINKS.site,
  alt: `In numbers. ${NUMBERS.map((n) => `${n.label}: ${n.value}.`).join(' ')}`,
  css: () => `
.numbers{padding:46px 40px 52px}
.faces{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.faces li{position:relative;aspect-ratio:33/47;border-radius:12px;overflow:hidden;color:#fff;text-align:center;
  box-shadow:0 26px 44px -22px rgba(23,16,31,.55)}
.faces img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.faces p{position:relative;padding:16px 6px 0;font-size:13.5px;font-weight:500;line-height:1.3}
.faces b{display:block;margin-top:7px;font:400 47px/1 'DM Serif';letter-spacing:-.03em}
.faces .ink{color:#17101F}
.phone .numbers{padding:34px 24px 40px}
.phone .faces{grid-template-columns:1fr 1fr;gap:20px 18px}
.phone .faces p{padding-top:18px;font-size:14.5px}
.phone .faces b{font-size:52px}
`,
  html: () => `
<div id="card" class="poster numbers">
  <ul class="faces">${NUMBERS.map((n, i) => `<li class="${n.dark ? 'ink' : ''}" style="transform:rotate(${TILT[i]}deg)"><img src="${asset(`portfolio/${n.art}`)}" alt=""><p>${esc(n.label)}<b>${esc(n.value)}</b></p></li>`).join('')}</ul>
</div>`,
};
