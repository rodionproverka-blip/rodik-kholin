"use strict";

const $ = (selector, node = document) => node.querySelector(selector);
const $$ = (selector, node = document) => [...node.querySelectorAll(selector)];
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
const saveData = !!navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType || "");
const stage = $(".stage");
const hero = $(".hero");
const intro = $("#intro");
const nav = $("#nav");
const toggle = $(".toggle");
const dialog = $("dialog");
const player = $(".player");
const more = $(".external");
const jump = $(".jump");

function setMenu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Меню");
}
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.addEventListener("click", event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});

function updateScroll() {
  const rect = hero.getBoundingClientRect();
  if (!motion.matches || rect.top >= 0 || stage.classList.contains("engaged")) {
    stage.style.removeProperty("--zoom");
  } else if (rect.bottom >= -10) {
    stage.style.setProperty("--zoom", 1 - Math.min(1, -rect.top / rect.height) * .078);
  }
}
let pendingScroll = false;
function requestScroll() {
  if (pendingScroll) return;
  pendingScroll = true;
  requestAnimationFrame(() => { pendingScroll = false; updateScroll(); });
}
window.addEventListener("scroll", requestScroll, {passive: true});
motion.addEventListener("change", requestScroll);
updateScroll();

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const entrance = new IntersectionObserver(entries => {
    for (const {target,isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.remove("pending");
      entrance.unobserve(target);
    }
  }, {rootMargin: "0px 0px 30px"});
  for (const el of $$(".reveal")) {
    if (el.getBoundingClientRect().top >= innerHeight && motion.matches) {
      el.classList.add("pending");
      entrance.observe(el);
    }
  }
}

const time = value => [Math.floor(value / 60), Math.floor(value % 60)]
  .map(n => String(n).padStart(2, "0")).join(":");
function configureIntro(video) {
  const progress = $(".scrub input");
  const play = $('[data-action="play"]');
  const audio = $('[data-action="sound"]');
  const expand = $('[data-action="expand"]');
  const close = $(".dismiss");
  const watch = $(".listen");
  const copy = $(".hero-copy");
  const position = $(".current");
  let hideTimer, frame;
  let active = false;
  const isFull = () => document.fullscreenElement === stage || stage.classList.contains("fallback-full");
  const showUI = () => {
    clearTimeout(hideTimer);
    stage.classList.remove("hide-ui");
    if (!video.paused) hideTimer = setTimeout(() => {
      if (!video.paused && !$(".transport").matches(":hover")) stage.classList.add("hide-ui");
    }, 2400);
  };
  function showPlayer(enabled) {
    active = enabled;
    stage.classList.toggle("engaged", enabled);
    close.hidden = !enabled;
    copy.inert = enabled;
    updateScroll();
    showUI();
  }
  function syncButton(button, state, label) {
    button.classList.toggle("on",state);
    button.setAttribute("aria-label", label);
    button.title = label;
  }
  function syncControls() {
    syncButton(play, !video.paused, video.paused ? "Воспроизвести" : "Пауза");
    syncButton(audio, !video.muted, video.muted ? "Включить звук" : "Выключить звук");
    syncButton(expand, isFull(), isFull() ? "Выйти из полноэкранного режима" : "На весь экран");
    showUI();
  }
  function syncPosition() {
    const duration = video.duration || Number(progress.max);
    progress.max = duration;
    progress.value = video.currentTime;
    progress.parentElement.style.setProperty("--pos", 100 * video.currentTime / duration + "%");
    const now = time(video.currentTime);
    if (now !== position.textContent) {
      position.textContent = now;
      progress.setAttribute("aria-valuetext", `${now} из ${time(duration)}`);
    }
  }
  function tick() {
    syncPosition();
    if (!video.paused) frame = requestAnimationFrame(tick);
  }
  function start() {
    showPlayer(true);
    video.play().catch(err => {
      if (err.name === "AbortError") return;
      if (video.error) backToCover();
      syncControls();
    });
  }
  function togglePlay() {
    if (video.paused) start();
    else video.pause();
  }
  function exitFull() {
    if (document.fullscreenElement) document.exitFullscreen().catch(()=>{});
    stage.classList.remove("fallback-full");
    syncControls();
  }
  function fullScreen() {
    if (isFull()) return exitFull();
    if (!active) start();
    if (stage.requestFullscreen && document.fullscreenEnabled) {
      stage.requestFullscreen().catch(() => {
        stage.classList.add("fallback-full");
        syncControls();
      });
    } else {
      // Some WebKit hosts expose the method without supporting this mode.
      if (video.webkitSupportsFullscreen && video.webkitEnterFullscreen && video.readyState >= 1) {
        try {
          video.webkitEnterFullscreen();
          return;
        } catch {
          // Use the same viewport-sized player as embedded browsers.
        }
      }
      stage.classList.add("fallback-full");
      syncControls();
    }
  }
  function backToCover() {
    const restore = stage.contains(document.activeElement);
    video.pause();
    if (isFull()) exitFull();
    if (!video.error) video.currentTime = 0;
    video.muted = true;
    showPlayer(false);
    if (restore) watch.focus({preventScroll:true});
    syncPosition();
  }
  watch.addEventListener("click", () => { video.muted = false; start(); });
  play.addEventListener("click", togglePlay);
  audio.addEventListener("click", () => {
    video.muted = !video.muted;
    if (!active) start();
  });
  expand.addEventListener("click", fullScreen);
  close.addEventListener("click", backToCover);
  video.addEventListener("click", () => {
    if (active && stage.classList.contains("hide-ui") && matchMedia("(pointer:coarse)").matches) showUI();
    else togglePlay();
  });
  progress.addEventListener("input", () => {
    showPlayer(true);
    video.currentTime = Number(progress.value);
    syncPosition();
  });
  video.addEventListener("play", () => { cancelAnimationFrame(frame); tick(); syncControls(); });
  video.addEventListener("pause", () => { cancelAnimationFrame(frame); syncPosition(); syncControls(); });
  video.addEventListener("volumechange", syncControls);
  video.addEventListener("loadedmetadata", syncPosition);
  video.addEventListener("ended", backToCover);
  document.addEventListener("fullscreenchange", syncControls);
  stage.addEventListener("pointermove", showUI);
  stage.addEventListener("focusin", showUI);
  document.addEventListener("keydown", event => {
    if (dialog.open || !active || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === "Escape") {
      if (isFull()) exitFull();
      else backToCover();
      return;
    }
    if (event.target.closest("button,input,a") || stage.getBoundingClientRect().bottom < innerHeight * .35) return;
    if (event.key === " ") {
      event.preventDefault();
      togglePlay();
    } else if (event.key.toLowerCase() === "m") video.muted = !video.muted;
    else if (event.key.toLowerCase() === "f") fullScreen();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !isFull()) video.pause();
    }).observe(stage);
  }
  syncControls();
}
if (intro) configureIntro(intro);

// Only metadata is warmed up as a film nears the viewport. The moving
// preview and the dialog use the same element, so the decoder can be reused.
const videos = new WeakMap();
function getVideo(button) {
  if (!videos.has(button)) {
    const film = document.createElement("video");
    film.preload = "metadata";
    film.playsInline = true;
    film.muted = true;
    film.src = button.dataset.src;
    film.poster = $("img",button).src;
    film.setAttribute("aria-label",button.dataset.title);
    videos.set(button,film);
  }
  return videos.get(button);
}
const localButtons = $$(".preview.local");
if ("IntersectionObserver" in window && !saveData) {
  const proximity = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      getVideo(target);
      proximity.unobserve(target);
    }
  }, {rootMargin:"200px 0px"});
  localButtons.forEach(b => proximity.observe(b));
}

let hover, timer;
function stopPreview() {
  clearTimeout(timer);
  if (!hover) return;
  hover.pause();
  hover.remove();
  hover = null;
}
for (const button of localButtons) {
  button.addEventListener("pointerenter", event => {
    if (event.pointerType !== "mouse" || !motion.matches || saveData || dialog.open) return;
    stopPreview();
    timer = setTimeout(() => {
      const clip = getVideo(button);
      if (dialog.open || clip.error || !button.matches(":hover")) return;
      clip.currentTime = 0;
      clip.controls = false;
      clip.muted = true;
      clip.loop = true;
      clip.setAttribute("aria-hidden","true");
      hover = clip;
      button.append(clip);
      clip.play().catch(()=>{ if(hover === clip) stopPreview(); });
    },350);
  });
  button.addEventListener("pointerleave", stopPreview);
}
motion.addEventListener("change", stopPreview);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { stopPreview(); intro?.pause(); $("video", player)?.pause(); }
});

function openFilm(button) {
  stopPreview();
  intro?.pause();
  const {id,title,offset,url,w,h,sound} = button.dataset;
  $("#dialog-title").textContent = title;
  player.style.setProperty("--movie-ratio",id ? 16 / 9 : Number(w)/Number(h));
  $(".yt-actions").hidden = !id;
  dialog.showModal();
  if (id) {
    more.href = url;
    const frame = document.createElement("iframe");
    frame.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture; web-share";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.title = title;
    const base = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id)
      + "?autoplay=1&playsinline=1&rel=0&start=";
    function cue(at) {
      frame.src = base + at;
      jump.textContent = at ? "Смотреть с начала" : "Перейти к " + time(Number(offset));
      jump.onclick = () => cue(at ? 0 : Number(offset));
    }
    jump.hidden = !Number(offset);
    cue(button.dataset.beginning === "true" ? 0 : Number(offset));
    player.append(frame);
    return;
  }
  const film = getVideo(button);
  film.removeAttribute("aria-hidden");
  film.controls = true;
  film.muted = sound === "false";
  film.loop = false;
  film.currentTime = 0;
  player.append(film);
  film.play().catch(err => {
    if (!player.contains(film) || err.name === "AbortError" || !film.error) return;
    const retry = document.createElement("a");
    retry.href = button.dataset.src;
    retry.textContent = "Открыть видео в отдельной вкладке";
    retry.target = "_blank";
    retry.rel = "noopener";
    player.replaceChildren(retry);
    videos.delete(button);
  });
}
for (const button of $$(".preview")) button.addEventListener("click", ()=>openFilm(button));
$(".dialog-close").addEventListener("click", ()=>dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === player || event.target === dialog || event.target.matches(".screen")) dialog.close();
});
dialog.addEventListener("close", () => {
  const current = $("video",player);
  if (current) { current.pause(); current.muted = true; }
  player.replaceChildren();
  jump.onclick = null;
  more.removeAttribute("href");
});
