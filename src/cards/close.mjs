// The end of the profile: two recommendations, the offers, and where to find me.
import { CTA, EMAIL, FIND_ME, LINKS, QUOTES, SOCIALS } from '../content.mjs';
import { C, GO, esc, icon, plain, rich } from '../theme.mjs';

export const quotes = {
  id: 'quotes',
  tone: 'night',
  link: LINKS.recommendation,
  alt: QUOTES.map((q) => `“${q.text}” ${q.name}, ${q.role}.`).join(' '),
  css: () => `
.poster.quotes{display:grid;grid-template-columns:1.45fr 1fr;gap:44px;padding:48px 48px 46px}
.quotes blockquote{font:400 35px/1.14 'DM Serif';letter-spacing:-.02em;text-wrap:balance}
.quotes figure+figure blockquote{font-style:italic;color:var(--accent)}
.quotes figcaption{margin-top:16px;font-size:15px;line-height:1.45;color:var(--mute)}
.phone .poster.quotes{display:block;padding:40px 26px 38px}
.phone .quotes figure+figure{margin-top:36px}
.phone .quotes blockquote{font-size:35px}
.phone .quotes figcaption{font-size:16px}
`,
  html: () => `
<div id="card" class="poster night quotes">
  ${QUOTES.map((q) => `<figure><blockquote>“${esc(q.text)}”</blockquote><figcaption>${esc(q.name)} · ${esc(q.role)}</figcaption></figure>`).join('\n  ')}
</div>`,
};

// "cal.com/rvaclassic" from the booking link, without the event slug.
const CALL_HOST = (({ host, pathname }) => host + pathname.replace(/\/[^/]*$/, ''))(new URL(LINKS.call));

export const cta = {
  id: 'cta',
  tone: 'purple',
  link: LINKS.call,
  alt: `${plain(CTA.title)} ${CTA.line} ${CTA.offers.map((o) => `${o.name}: ${o.price}. ${o.note}`).join(' ')} ${CTA.button} at ${CALL_HOST}, or email ${EMAIL}. `
    + `${FIND_ME.title}: ${FIND_ME.line}`,
  css: () => `
.poster.cta{padding:56px 48px 48px}
.cta h2{font-size:96px}
.cta .lead{margin-top:16px;font-size:20px}
.offers{display:grid;grid-template-columns:repeat(3,1fr);gap:0 28px;margin-top:38px;border-top:1px solid var(--line)}
.offers li{padding-top:20px}
.offers b{display:block;font:400 56px/1 'DM Serif';letter-spacing:-.03em}
.offers strong{display:block;margin-top:12px;font-size:16px;font-weight:600;line-height:1.35}
.offers span{display:block;margin-top:5px;font-size:14.5px;line-height:1.45;color:var(--text)}
.act{display:flex;align-items:center;gap:22px;margin-top:36px;font-size:15.5px;line-height:1.5;color:var(--text)}
.act .pill{padding:15px 22px 15px 25px;font-size:18px}
.phone .poster.cta{padding:44px 26px 40px}
.phone .cta h2{font-size:71px}
.phone .offers{grid-template-columns:1fr;gap:26px;margin-top:32px}
.phone .offers b{font-size:62px}
.phone .offers strong{font-size:18px}
.phone .offers span{font-size:16.5px}
.phone .act{display:block;font-size:17px}
.phone .act p{margin-top:18px}
`,
  html: () => `
<div id="card" class="poster purple cta">
  <h2>${rich(CTA.title)}</h2>
  <p class="lead">${esc(CTA.line)}</p>
  <ul class="offers">${CTA.offers.map((o) => `<li><b>${esc(o.price)}</b><strong>${esc(o.name)}</strong><span>${esc(o.note)}</span></li>`).join('')}</ul>
  <div class="act"><span class="pill white">${esc(CTA.button)} ${GO}</span><p>${esc(CALL_HOST)}, or ${esc(EMAIL)}<br>${esc(FIND_ME.line)}</p></div>
</div>`,
};

const chip = (s) => ({
  id: `chip-${s.id}`,
  chip: true,
  widths: { wide: 600 },
  link: s.url,
  alt: s.alt,
  css: () => `
#card{display:inline-flex;align-items:center;gap:12px;height:58px;padding:0 24px 0 19px;border-radius:99px;background:${C.purple};
  color:#fff;font-size:20px;font-weight:500;line-height:1;white-space:nowrap}
#card svg,#card img{flex:none}
`,
  html: () => `<div id="card">${icon(s.id, '#fff', 24)}<span>${esc(s.label)}</span></div>`,
});

export const chips = SOCIALS.map(chip);
