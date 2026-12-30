import { existsSync,writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import portfolio from "./portfolio.mjs";

const here = new URL("./docs/", import.meta.url);
const {site, hero, archive, yume, freelance, motion, skills, contact} = portfolio;
const escape = (s = "") => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const e = escape;
const external = 'target="_blank" rel="noopener noreferrer"';
const absolute = path => e(new URL(path, site.url).href);
const local = path => fileURLToPath(new URL(path, here));
const clock = secs => [Math.floor(secs / 60), Math.floor(secs % 60)].map(n => String(n).padStart(2, "0")).join(":");
const info = new Map();

function available(film) {
  if (!film?.video || film.published === false) return false;
  if (!film.poster || ![film.video,film.poster].every(p=>existsSync(local(p)))) {
    console.warn(`Пропущена работа без видео или постера — ${film.title}`);
    return false;
  }
  const metadata = JSON.parse(execFileSync("ffprobe",["-v","error","-show_entries",
    "format=duration:stream=codec_type,codec_name,width,height", "-of","json", local(film.video)]));
  const video = metadata.streams.find(track=>track.codec_type==="video");
  const sound = metadata.streams.some(track=>track.codec_type==="audio");
  if (!video?.width || !Number(metadata.format.duration)) throw Error(`Проверьте видео ${film.video}`);
  info.set(film, {...video,sound,duration:Number(metadata.format.duration)});
  return true;
}
const hasIntro = available(hero);
const hasFeature = available(yume.feature);
const yumeFilms = yume.films.filter(available);
const freelanceFilms = freelance.films.filter(available);
const motionFilms = motion.films.filter(available);
const symbols = {
  play:'<path d="M5.8 3.9c0-1 1-1.5 1.9-1l13 8.1a1.2 1.2 0 0 1 0 2l-13 8.1c-.9.5-1.9 0-1.9-1z" fill="currentColor" stroke="none"/>',
  pause:'<path stroke-width="4.4" stroke-linecap="square" d="M7.6 4.8v14.4m8.8-14.4v14.4"/>',
  plane:'<path stroke="none" fill="currentColor" d="M21.8 3 2.2 10.6c-1.5.6-1.5 1.5-.3 1.9l5.1 1.6 11.6-7.3c.5-.3.9-.1.5.3l-9.4 8.5-.4 5c.5 0 .8-.2 1-.5l2.6-2.5 5.2 3.8c1 .5 1.7.2 1.9-.9l3.3-15.6c.4-1.6-.4-2.3-1.5-1.9Z"/>',
  mute:'<path d="M3 9h4l5-4.5v15L7 15H3zM16.5 9.5l5 5m0-5-5 5"/>',
  sound:'<path d="M2 9h4l5-4.5v15L6 15H2zm13-1.5a6.6 6.6 0 0 1 0 9M18.3 4a11 11 0 0 1 0 16"/>',
  expand:'<path stroke-width="2" d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',
  shrink:'<path stroke-width="2" d="M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>',
  menu:'<path d="M1 8.5h22m-22 7h22"/>',
  scroll:'<rect x="5.5" y="1.5" width="13" height="21" rx="6.5"/><path d="M12 6v4"/>',
  youtube:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M2.8 4.6Q12 3.3 21.2 4.6Q24 5.5 24 12t-2.8 7.4Q12 20.7 2.8 19.4Q0 18.5 0 12t2.8-7.4M9.8 8v8l6.7-4z"/>',
  instagram:'<rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.6"/><circle cx="18" cy="6" r=".45"/>'
};
const defs = Object.entries(symbols).map(([id,body])=>`<symbol id="i-${id}" viewBox="0 0 24 24">${body}</symbol>`).join("");
const icon = name=>`<svg class="icon ${name}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const mark = `<svg class="monogram" aria-hidden="true" viewBox="0 0 72 36" fill="currentColor">
  <path fill-rule="evenodd" d="M1 34V2h17q12 0 12 10.7 0 7.2-6.6 9.8L31.5 34H20.6l-7-10.3H10V34zm9-17.4h7.2q4 0 4-3.7 0-3.6-4-3.6H10Z"/>
  <path d="M32 34V2h9v12L51.5 2h11.2l-13 14.1L63 34H51.8l-8.1-11.6-2.7 3V34Z"/><circle cx="67.5" cy="30.2" r="4.1" fill="var(--red)"/></svg>`;
const telegram = (text, cls)=>`<a class="${cls}" href="${e(site.telegram)}" ${external}>${icon("plane")}${e(text)}</a>`;
const description = (heading, paragraph, lead) => `<div class="section-intro reveal">
  <h2>${e(heading)}</h2><div class="prose">${lead?`<p class="lead">${e(lead)}</p>`:""}<p>${e(paragraph)}</p></div></div>`;
function workButton(f,extra=""){
  const m=info.get(f);
  return `<button type="button" class="preview local ${extra}" data-src="${e(f.video)}" data-title="${e(f.title)}"
    data-w="${m.width}" data-h="${m.height}" data-sound="${m.sound}" style="--ratio:${m.width}/${m.height}"
    aria-label="Смотреть — ${e(f.title)}, ${clock(m.duration)}">
    <img loading="lazy" decoding="async" src="${e(f.poster)}" width="${m.width}" height="${m.height}" alt="">
    <span class="start">${icon("play")}</span><span class="duration">${clock(m.duration)}</span>
  </button>`;
}
function card(f) {
  const m=info.get(f);
  return `<article class="work reveal" style="--grow:${(m.width/m.height).toFixed(4)}">
    ${workButton(f)}
    <div class="work-info">
      ${f.kind?`<p class="kind">${e(f.kind)}</p>`:""}
      <h3>${e(f.title)}</h3>
      ${f.role?`<p class="role">${e(f.role)}</p>`:""}
      ${f.caption?`<p>${e(f.caption)}</p>`:""}
      ${f.task?`<p>${e(f.task)}</p>`:""}
    </div>
  </article>`;
}
function youtube(f) {
  const url = `https://www.youtube.com/watch?v=${f.id}&t=${f.start||0}s`;
  const stats= f.views ? ` · ${f.views.toLocaleString("ru-RU")} просмотров`:"";
  return `<article class="work reveal">
    <button type="button" class="preview yt" aria-label="Смотреть на странице — ${e(f.title)}" data-title="${e(f.title)}" data-id="${e(f.id)}" data-offset="${e(f.start||0)}" data-beginning="${!!f.playFromStart}" data-url="${e(url)}">
      <img loading="lazy" decoding="async" width="1280" height="720" src="${e(f.poster)}" alt="">
      <span class="start">${icon("play")}</span>
    </button>
    <div class="work-info"><h3>${e(f.title)}</h3>
      <p class="yt-meta"><span>${e(archive.credit)}${stats}</span>
      <a href="${e(url)}" ${external} aria-label="Открыть на YouTube — ${e(f.title)}">${icon("youtube")}YouTube</a></p>
    </div>
  </article>`;
}
function feature(f){
  return `<article class="feature reveal">
    ${workButton(f)}
    <div class="feature-copy">
      <h3>${e(f.title)}</h3>
      <p>${e(f.text)}</p>
      <p class="outcome"><strong>${e(f.result)}</strong> ${e(f.unit)}</p>
      <dl>${f.stats.map(([value,key])=>`<div><dt>${e(key)}</dt><dd>${e(value)}</dd></div>`).join("")}</dl>
      <a class="publication" href="${e(f.url)}" ${external}>${icon("instagram")}${e(f.link)}</a>
    </div>
  </article>`;
}
const data = {
  "@context":"https://schema.org","@type":"ProfilePage",
  mainEntity:{"@type":"Person",name:site.name,alternateName:site.title,jobTitle:hero.professions.join(" / "),url:site.url,sameAs:[site.telegram],image:absolute(hero.poster)}
};
const pairButton = (action,first,second,label) => `<button type="button" data-action="${action}" aria-label="${label}" title="${label}">${icon(first)}${icon(second)}</button>`;
const html = `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <title>${e(site.title)}</title>
  <meta name="description" content="${e(site.description)}">
  <meta name="author" content="${e(site.name)}">
  <meta name="theme-color" content="#0b0b0b">
  <link rel="canonical" href="${e(site.url)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="ru_RU">
  <meta property="og:title" content="${e(site.title)}">
  <meta property="og:site_name" content="${e(site.title)}">
  <meta property="og:description" content="${e(site.description)}">
  <meta property="og:url" content="${e(site.url)}">
  <meta property="og:image" content="${absolute(site.image)}">
  <meta property="og:image:alt" content="${e(site.name)} — ${e(hero.professions.join(" / "))}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="rk.svg" type="image/svg+xml">
  <link rel="preload" href="fonts/anton.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${e(hero.poster)}" as="image" fetchpriority="high">
  <link rel="stylesheet" href="style.css">
  <script type="application/ld+json">${JSON.stringify(data).replaceAll("<","\\u003c")}</script>
  <script src="player.js" defer></script>
</head>
<body id="top">
  <svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" class="sprite" aria-hidden="true"><defs>${defs}</defs></svg>
  <a href="#works" class="skip">Перейти к работам</a>
  <header class="mast">
    <a class="brand" href="#top" aria-label="${e(site.title)} — в начало">${mark}</a>
    <nav id="nav" aria-label="Навигация">${site.nav.map(([id,label])=>`<a href="#${e(id)}">${e(label)}</a>`).join("")}</nav>
    ${telegram("Telegram","telegram")}
    <button type="button" class="toggle" aria-controls="nav" aria-expanded="false" aria-label="Меню">${icon("menu")}${icon("close")}</button>
  </header>
  <main>
    <section class="hero" aria-labelledby="name">
      <div class="stage">
        ${hasIntro?`<video id="intro" playsinline muted preload="metadata" poster="${e(hero.frame)}" src="${e(hero.video)}" aria-label="${e(hero.title)}. ${e(site.name)}" tabindex="-1"></video>`:""}
        <img src="${e(hero.poster)}" class="portrait" alt="" fetchpriority="high" width="1881" height="836">
        <div class="hero-copy">
          <h1 id="name" lang="en">${site.title.split(" ").map(e).join(" ")}</h1>
          <p class="profession">${hero.professions.map(e).join(" <span>/</span> ")}</p>
          <p class="statement">${e(hero.text)}</p>
          ${hasIntro?`<button class="listen" type="button"><span>${icon("sound")}</span>${e(hero.watch)}</button>`:""}
        </div>
        ${hasIntro?`<button class="dismiss" type="button" aria-label="Вернуть обложку" hidden>${icon("close")}</button>
        <div class="transport" role="group" aria-label="Управление видеовизиткой">
          ${pairButton("play","play","pause","Воспроизвести")}
          <span class="stamp current">00:00</span>
          <label class="scrub">
            <span class="rail"><i></i></span>
            <input type="range" min="0" max="${info.get(hero).duration}" step="0.01" value="0" aria-label="Позиция видео">
          </label>
          <span class="stamp length">${clock(info.get(hero).duration)}</span>
          ${pairButton("sound","mute","sound","Включить звук")}
          ${pairButton("expand","expand","shrink","На весь экран")}
        </div>`:""}
      </div>
    </section>
    <section class="archive inset" id="works" aria-label="${e(archive.label)}">
      <div class="eyebrow reveal">${e(archive.label)}</div>
      ${description(archive.heading,archive.text)}
      <div class="gallery archive-grid">${archive.films.filter(f=>f.id&&f.published!==false).map(youtube).join("")}</div>
    </section>
    <section class="yume inset" id="experience" aria-label="${e(yume.heading)}">
      <div class="yume-intro reveal">
        <div><h2>${e(yume.heading)}</h2>
          <p class="total"><span>${e(yume.total).replaceAll(" ","&#8239;")}<b>+</b></span> ${e(yume.unit)}</p>
          <p class="total-caption">${e(yume.description)}</p>
        </div>
        <div class="prose">${yume.bio.map(s=>`<p>${e(s)}</p>`).join("")}</div>
      </div>
      <div class="gallery cases" data-size="${yumeFilms.length}">${yumeFilms.map(card).join("")}</div>
      ${hasFeature?feature(yume.feature):""}
    </section>
    <section class="freelance inset" aria-label="${e(freelance.heading)}">
      ${description(freelance.heading,freelance.text,freelance.intro)}
      <div class="gallery freelance-grid">${freelanceFilms.map(card).join("")}</div>
    </section>
    ${motionFilms.length?`<section class="motion inset" aria-label="${e(motion.heading)}">
      ${description(motion.heading,motion.text)}
      <div class="motion-grid">${motionFilms.map(card).join("")}</div>
    </section>`:""}
    <section class="skills inset" id="skills">
      <h2 class="reveal">${e(skills.heading)}</h2>
      <dl>${skills.items.map(([k,v])=>`<div class="reveal"><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`).join("")}</dl>
    </section>
  </main>
  <footer class="inset" id="contact">
    <div class="contact-copy reveal">
      <h2>${e(contact.heading)}<span>.</span></h2>
      <p>${e(contact.text)}</p>
      ${telegram(contact.cta,"message")}
    </div>
    <div class="credits"><a class="brand" href="#top" aria-label="В начало">${mark}</a><span>${e(site.name)}</span><a href="#top">${e(contact.top)}</a></div>
  </footer>
  <dialog aria-labelledby="dialog-title">
    <div class="screen">
      <div class="dialog-header"><h2 id="dialog-title"></h2>
        <button type="button" class="dialog-close" aria-label="Закрыть видео" autofocus>${icon("close")}</button>
      </div>
      <div class="player"></div>
      <div class="yt-actions" hidden>
        <button type="button" class="jump"></button>
        <a class="external" ${external}>${icon("youtube")}На YouTube</a>
      </div>
    </div>
  </dialog>
</body>
</html>
`;
writeFileSync(new URL("index.html",here),html.replace(/^[ \t]+\n/gm,""));
console.log(`${info.size} локальных видео. Создан docs/index.html`);
