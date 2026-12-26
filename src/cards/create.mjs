// Create: events, then films, posts on X, interviews and speaking, then articles.
import { EVENTS, FILM, LINKS, MEDIA, POSTS, PRESS, SECTIONS } from '../content.mjs';
import { PLAY, asset, esc, plain, rich, tape } from '../theme.mjs';

export const events = {
  id: 'events',
  link: LINKS.events,
  alt: `${SECTIONS.create.word}. ${SECTIONS.create.line} ${plain(EVENTS.title)} ${EVENTS.line} ${EVENTS.total.value} ${EVENTS.total.label}. `
    + `${EVENTS.next.kicker}: ${plain(EVENTS.next.name)} ${EVENTS.next.line} `
    + `${EVENTS.stages.map((s) => `${s.caption}.`).join(' ')} `
    + EVENTS.rows.map((r) => `${r.title}, ${r.org}: ${r.value} ${r.unit}, ${r.people}. ${r.role}`).join(' '),
  css: () => `
.bring{display:grid;grid-template-columns:1fr 262px;gap:32px;align-items:end;margin-top:44px}
.bring h3{font-size:46px}
.bring .lead{margin-top:12px;font-size:16px;line-height:1.5}
.total{padding-left:22px;border-left:1px solid var(--line);font-size:15px;line-height:1.4;color:var(--mute)}
.total b{display:block;margin-bottom:6px;font:400 60px/1 'DM Serif';letter-spacing:-.03em;color:var(--accent)}
.next{display:grid;grid-template-columns:190px 1fr;gap:28px;align-items:center;margin-top:34px;padding:12px;border-radius:20px;background:#fff;box-shadow:0 16px 40px -28px rgba(23,16,31,.4)}
.next img{width:100%;border-radius:12px}
.next h3{margin:7px 0 9px;font-size:44px;line-height:1}
.next .lead{padding-right:24px;font-size:16px;line-height:1.5}
.stages{display:grid;grid-template-columns:173px 1fr 161px;gap:16px;margin-top:40px}
.stages figure,.photos figure{position:relative}
.stages img{width:100%;height:216px;object-fit:cover;object-position:50% 20%;border-radius:12px}
figcaption{margin-top:9px;font-size:13.5px;line-height:1.4;color:var(--mute)}
.table{margin-top:32px;border-top:1px solid var(--line)}
.table li{display:grid;grid-template-columns:1fr 226px 262px;gap:20px;align-items:center;padding:14px 0;border-bottom:1px solid var(--line)}
.table .cols{padding:10px 0 9px;font-size:13.5px;font-weight:500;color:var(--mute)}
.table h4{font-size:25px;line-height:1.1}
.table h4 small{display:block;margin-top:4px;font:400 14px/1.35 Inter;letter-spacing:0;color:var(--mute)}
.scale{font-size:14px;line-height:1.35;color:var(--mute)}
.scale b{font:400 32px/1 'DM Serif';letter-spacing:-.02em;color:var(--accent)}
.scale strong{margin-left:7px;font-weight:600;color:#17101F}
.scale span{display:block;margin-top:3px}
.role{font-size:14.5px;line-height:1.45;color:var(--text)}
.photos{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:28px}
.photos img{width:100%;height:146px;object-fit:cover;border-radius:12px}
.phone .bring{display:block;margin-top:34px}
.phone .bring h3{font-size:42px}
.phone .bring .lead{font-size:17.5px}
.phone .total{margin-top:22px;padding:0;border:0;font-size:17px}
.phone .total b{display:inline;margin:0 9px 0 0;font-size:54px}
.phone .next{grid-template-columns:1fr;gap:18px;margin-top:30px;padding:10px 10px 22px}
.phone .next>div{padding:0 10px}
.phone .next .kind{font-size:15.5px}
.phone .next h3{font-size:46px}
.phone .next .lead{padding:0;font-size:17.5px}
.phone .stages{grid-template-columns:1fr 1fr;gap:22px 14px;margin-top:38px}
.phone .stages figure:nth-child(2){grid-column:1/-1;order:-1}
.phone .stages img{height:234px}
.phone .stages figure:nth-child(3) img{background:#08080A;object-fit:contain}
.phone .stages figure:nth-child(2) img{height:244px}
.phone figcaption{font-size:14.5px}
.phone .table .cols{display:none}
.phone .table li{display:block;padding:18px 0 19px}
.phone .table h4{font-size:29px}
.phone .table h4 small{display:inline;margin-left:8px;font-size:15.5px}
.phone .scale{margin-top:6px;font-size:16px}
.phone .scale b{font-size:36px}
.phone .scale span{display:inline;margin-left:9px}
.phone .role{margin-top:4px;font-size:16.5px}
.phone .photos{gap:12px}
.phone .photos img{height:104px;border-radius:10px}
.phone .photos figcaption{font-size:14px;line-height:1.3}
`,
  html: () => `
<div id="card" class="poster events">
  <div class="head"><h2>${esc(SECTIONS.create.word)}</h2><p class="lead">${esc(SECTIONS.create.line)}</p></div>
  <div class="bring"><div><h3>${rich(EVENTS.title)}</h3><p class="lead">${esc(EVENTS.line)}</p></div>
    <p class="total"><b>${esc(EVENTS.total.value)}</b>${esc(EVENTS.total.label)}</p></div>
  <div class="next"><img src="${asset(EVENTS.next.poster)}" alt=""><div><p class="kind">${esc(EVENTS.next.kicker)}</p><h3>${rich(EVENTS.next.name)}</h3><p class="lead">${esc(EVENTS.next.line)}</p></div></div>
  <div class="stages">${EVENTS.stages.map((s, i) => `<figure>${i === 1 ? tape('left:50%;top:-16px;margin-left:-75px;transform:rotate(-4deg)') : ''}<img src="${asset(s.src)}" alt=""><figcaption>${esc(s.caption)}</figcaption></figure>`).join('')}</div>
  <ul class="table"><li class="cols">${EVENTS.columns.map((c) => `<span>${esc(c)}</span>`).join('')}</li>
    ${EVENTS.rows.map((r) => `<li><h4>${esc(r.title)}<small>${esc(r.org)}</small></h4><p class="scale"><b>${esc(r.value)}</b><strong>${esc(r.unit)}</strong><span>${esc(r.people)}</span></p><p class="role">${esc(r.role)}</p></li>`).join('\n    ')}</ul>
  <div class="photos">${EVENTS.photos.map((p) => `<figure><img src="${asset(p.src)}" alt=""><figcaption>${esc(p.caption)}</figcaption></figure>`).join('')}</div>
</div>`,
};

export const film = {
  id: 'film',
  tone: 'night',
  link: LINKS.film,
  alt: `${FILM.kicker}. ${plain(FILM.title)} ${FILM.line} The title card reads: A story from the life of Matt Sim, Last Alive, over a figure working alone at a long table in front of a city sunset. ${FILM.cta}.`,
  css: () => `
.film{padding:0;overflow:hidden}
.film>img{display:block;width:100%;height:432px;object-fit:cover;object-position:50% 74%}
.film-t{display:grid;grid-template-columns:1fr 346px;gap:8px 40px;align-items:end;padding:30px 48px 44px}
.film-t h2{margin-top:9px;font-size:62px;line-height:.96}
.film-t .lead{margin-bottom:18px;font-size:16.5px;line-height:1.5}
.phone .film{padding:0}
.phone .film>img{height:auto;aspect-ratio:16/9}
.phone .film-t{display:block;padding:24px 26px 34px}
.phone .film-t h2{font-size:54px}
.phone .film-t .lead{margin:14px 0 20px;font-size:18px}
`,
  html: () => `
<div id="card" class="poster night film">
  <img src="${asset(FILM.still)}" alt="">
  <div class="film-t"><div><p class="kind">${esc(FILM.kicker)}</p><h2>${rich(FILM.title)}</h2></div>
    <div><p class="lead">${esc(FILM.line)}</p><span class="pill">${esc(FILM.cta)} ${PLAY}</span></div></div>
</div>`,
};

export const posts = {
  id: 'posts',
  link: LINKS.posts,
  alt: `${plain(POSTS.title)} ${POSTS.line} ${POSTS.cards.map((c) => `${c.title}: ${c.views}.`).join(' ')} Then ${POSTS.more.map((m) => `${m.title.replace(/\?$/, '')} (${m.note}): ${m.views}`).join('; ')}. ${POSTS.note}`,
  css: () => `
.posts h2{font-size:76px;line-height:.96}
.posts .lead{margin-top:14px;font-size:18px;line-height:1.5}
.xs{display:grid;grid-template-columns:repeat(6,1fr);gap:11px;margin-top:32px}
.xs li{position:relative;height:212px;border-radius:12px;overflow:hidden;background:#221433;color:#fff}
.xs li.wide{grid-column:span 2}
.xs img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.xs li::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,9,20,.05) 26%,rgba(13,9,20,.8) 64%,rgba(13,9,20,.95))}
.xs li.wide::after{background:linear-gradient(180deg,rgba(13,9,20,0) 36%,rgba(13,9,20,.78) 72%,rgba(13,9,20,.95))}
.xs p{position:absolute;z-index:1;left:11px;right:9px;bottom:11px;font:400 18.5px/1.08 'DM Serif';letter-spacing:-.01em}
.xs .wide p{left:14px;font-size:25px}
.xs small{display:block;margin-top:6px;font:500 13px/1.3 Inter;letter-spacing:0;color:#C3A1F2}
.xmore{display:grid;grid-template-columns:1fr 1fr;gap:0 34px;margin-top:26px;border-top:1px solid var(--line)}
.xmore li{display:grid;grid-template-columns:1fr auto;gap:0 14px;align-items:center;padding:11px 0;border-bottom:1px solid var(--line)}
.xmore h4{font:600 15px/1.35 Inter;letter-spacing:0}
.xmore span{font-size:13.5px;line-height:1.4;color:var(--mute)}
.xmore b{grid-area:1/2/3/3;font:400 25px/1 'DM Serif';letter-spacing:-.02em;color:var(--accent)}
.posts .fine{margin-top:20px;font-size:14px;color:var(--mute)}
.phone .posts h2{font-size:60px}
.phone .posts .lead{font-size:18px}
.phone .xs{grid-template-columns:1fr 1fr;gap:12px}
.phone .xs li{height:232px}
.phone .xs li.wide{height:222px}
.phone .xs p{left:14px;bottom:13px;font-size:22px}
.phone .xs .wide p{font-size:28px}
.phone .xs small{font-size:15px}
.phone .xmore{grid-template-columns:1fr}
.phone .xmore li{padding:14px 0}
.phone .xmore h4{font-size:17.5px}
.phone .xmore span{font-size:15.5px}
.phone .xmore b{font-size:30px}
.phone .posts .fine{font-size:15.5px;line-height:1.45}
`,
  html: () => `
<div id="card" class="poster posts">
  <h2>${rich(POSTS.title)}</h2><p class="lead">${esc(POSTS.line)}</p>
  <ul class="xs">${POSTS.cards.map((c) => `<li class="${c.wide ? 'wide' : ''}"><img src="${asset(c.still)}" alt=""${c.focus ? ` style="object-position:${c.focus}"` : ''}><p>${esc(c.title)}<small>${esc(c.views)}</small></p></li>`).join('')}</ul>
  <ul class="xmore">${POSTS.more.map((m) => `<li><h4>${esc(m.title)}</h4><span>${esc(m.note)}</span><b>${esc(m.views)}</b></li>`).join('')}</ul>
  <p class="fine">${esc(POSTS.note)}</p>
</div>`,
};

export const media = {
  id: 'media',
  tone: 'night',
  link: LINKS.creator,
  alt: `${plain(MEDIA.title)} ${MEDIA.reach.map((s) => `${s.value} ${s.label}.`).join(' ')} ${MEDIA.clips.map((c) => `${c.title}: ${c.views}.`).join(' ')} ${MEDIA.clipsNote} `
    + `${MEDIA.interviewsTitle}: ${MEDIA.interviews.map((i) => `${i.outlet}, ${i.title}`).join('; ')}. `
    + MEDIA.lists.map((l) => `${l.title}: ${l.items.join('; ')}.`).join(' '),
  css: () => `
.media h2{font-size:66px}
.reach{display:grid;grid-template-columns:repeat(4,auto);justify-content:space-between;gap:20px;margin-top:34px}
.reach b{display:block;font:400 56px/1 'DM Serif';letter-spacing:-.03em;color:var(--accent)}
.reach span{display:block;margin-top:8px;font-size:14.5px;line-height:1.35;color:var(--text)}
.clips{display:grid;grid-template-columns:repeat(6,1fr);gap:11px;margin-top:34px}
.clips li{position:relative;height:208px;border-radius:12px;overflow:hidden}
.clips li.wide{grid-column:span 2}
.clips img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.clips li::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,9,20,.05) 26%,rgba(13,9,20,.8) 66%,rgba(13,9,20,.95))}
.clips p{position:absolute;z-index:1;left:11px;right:9px;bottom:11px;font:400 18.5px/1.08 'DM Serif';letter-spacing:-.01em}
.clips small{display:block;margin-top:6px;font:500 13px/1.3 Inter;letter-spacing:0;color:var(--accent)}
.clips li.wide::after{background:linear-gradient(0deg,rgba(13,9,20,.92),rgba(13,9,20,.5) 18%,rgba(13,9,20,.02) 36%,rgba(13,9,20,.06) 54%,rgba(13,9,20,.84))}
.clips .wide p{font-size:25px;top:12px;bottom:11px;left:14px;right:40px;display:flex;flex-direction:column;justify-content:space-between}
.clips .ar{position:absolute;z-index:1;right:10px;top:10px;width:18px;height:18px}
.media h3{margin:38px 0 16px;font-size:32px}
.talks{display:grid;grid-template-columns:repeat(3,1fr);gap:24px 16px}
.talks img{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px}
.talks .kind{margin-top:11px;font-size:13.5px}
.talks h4{margin-top:3px;font-size:19.5px;line-height:1.14}
.lists{margin-top:36px;border-top:1px solid var(--line)}
.lists div{display:grid;grid-template-columns:132px 1fr;gap:16px;padding:13px 0;border-bottom:1px solid var(--line)}
.lists dt{font-size:15px;font-weight:600;line-height:1.5}
.lists dd{font-size:15px;line-height:1.55;color:var(--text)}
.lists i{margin:0 .5em;font-style:normal;color:var(--accent)}
.phone .media h2{font-size:55px}
.phone .reach{grid-template-columns:1fr 1fr;gap:24px 18px}
.phone .reach span{font-size:16px}
.phone .clips{grid-template-columns:1fr 1fr;gap:12px}
.phone .clips li{height:206px}
.phone .clips li.wide{order:-1;height:216px}
.phone .clips p{left:14px;bottom:13px;font-size:22px}
.phone .clips .wide p{font-size:28px}
.phone .clips small{font-size:15px}
.phone .media h3{font-size:36px}
.phone .talks{grid-template-columns:1fr 1fr;gap:26px 14px}
.phone .talks .kind{font-size:14.5px}
.phone .talks h4{font-size:21px}
.phone .lists div{display:block;padding:16px 0 17px}
.phone .lists dt{font-size:17px}
.phone .lists dd{margin-top:3px;font-size:16.5px}
`,
  html: () => `
<div id="card" class="poster night media">
  <h2>${rich(MEDIA.title)}</h2>
  <ul class="reach">${MEDIA.reach.map((s) => `<li><b>${esc(s.value)}</b><span>${esc(s.label)}</span></li>`).join('')}</ul>
  <ul class="clips">${MEDIA.clips.map((c) => `<li class="${c.wide ? 'wide' : ''}"><img src="${asset(c.still)}" alt="">${PLAY}<p>${esc(c.title)}<small>${esc(c.views)}</small></p></li>`).join('')}</ul>
  <h3>${esc(MEDIA.interviewsTitle)}</h3>
  <ul class="talks">${MEDIA.interviews.map((i) => `<li><img src="${asset(i.thumb)}" alt=""><p class="kind">${esc(i.outlet)}</p><h4>${esc(i.title)}</h4></li>`).join('')}</ul>
  <dl class="lists">${MEDIA.lists.map((l) => `<div><dt>${esc(l.title)}</dt><dd>${l.items.map(esc).join('<i>·</i>')}</dd></div>`).join('')}</dl>
</div>`,
};

export const press = {
  id: 'press',
  link: LINKS.articles,
  alt: `${plain(PRESS.title)}: ${PRESS.articles.map((a) => `${a.outlet}, "${a.title}"`).join('; ')} (${PRESS.tag.toLowerCase()}).`,
  css: () => `
.press h2{font-size:66px}
.articles{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:30px}
.articles figure{display:grid;place-items:center;height:132px;border-radius:12px;background:#0D0914}
.articles img{height:30px;max-width:76%;object-fit:contain}
.articles h3{margin-top:16px;font-size:23.5px;line-height:1.12}
.articles .kind{margin-top:8px;font-size:14px}
.phone .press h2{font-size:55px}
.phone .articles{grid-template-columns:1fr;gap:22px}
.phone .articles li{display:grid;grid-template-columns:136px 1fr;gap:0 18px;align-items:center}
.phone .articles figure{grid-row:span 2;height:104px}
.phone .articles h3{align-self:end;margin:0;font-size:23.5px}
.phone .articles .kind{align-self:start;margin-top:6px;font-size:15px}
`,
  html: () => `
<div id="card" class="poster press">
  <h2>${rich(PRESS.title)}</h2>
  <ul class="articles">${PRESS.articles.map((a) => `<li><figure><img src="${asset(a.logo)}" alt=""></figure><h3>${esc(a.title)}</h3><p class="kind">${esc(a.outlet)} · ${esc(PRESS.tag)}</p></li>`).join('')}</ul>
</div>`,
};
