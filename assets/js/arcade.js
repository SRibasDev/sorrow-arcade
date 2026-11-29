import { images, scenes } from "./content.js";
import { pages } from "./pages.js";

const byId = (id) => document.getElementById(id);
const screen = byId("screen");
const menu = byId("main-menu");
const content = byId("content-view");
const title = byId("page-title");
const eyebrow = byId("page-eyebrow");
const body = byId("page-body");
const actions = byId("page-actions");
const status = byId("status");
const menuLogo = byId("menu-logo");
const menuTitleFallback = byId("menu-title-fallback");
function revealMenuLogo() {
  if (menuLogo.naturalWidth > 0) {
    menuLogo.hidden = false;
    menuTitleFallback.hidden = true;
  }
}
menuLogo.addEventListener("load", revealMenuLogo);
if (menuLogo.complete) revealMenuLogo();

const storageKey = "sorrow-arcade-progress";
const selections = new Map();

let current = "menu";
let scene = readProgress();
let sound = true;
let volume = 70;
let brightness = 100;
let audioContext;
let galleryIndex = 0;
let updateGallery;
let primaryAction;

function readProgress() {
  try {
    const saved = localStorage.getItem(storageKey);
    const index = Number(saved);
    if (
      saved !== null &&
      Number.isInteger(index) &&
      index >= 0 &&
      index < scenes.length
    )
      return index;
  } catch {
    // The current session still works when the browser blocks storage.
  }
  return null;
}

function saveProgress(index) {
  scene = index;
  try {
    localStorage.setItem(storageKey, String(index));
  } catch {
    // Keep progress in memory for the current session.
  }
}

function beep(frequency = 240) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!sound || volume === 0 || !Audio) return;

  try {
    audioContext ??= new Audio();
    if (audioContext.state === "suspended")
      audioContext.resume().catch(() => {});
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;
    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(
      Math.max(65, frequency * 0.55),
      now + 0.1,
    );
    gain.gain.setValueAtTime(Math.max(0.001, (0.018 * volume) / 70), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(now + 0.14);
  } catch {
    // The controls work even when audio is unavailable.
  }
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function makeButton(label, action, className = "screen-action") {
  const button = makeElement("button", className, label);
  button.type = "button";
  button.addEventListener("click", action);
  return button;
}

function setImage(image, name) {
  image.alt = images[name];
  const filename = /\.(jpg|svg|gif)$/i.test(name) ? name : `${name}.webp`;
  image.src = new URL(`../images/${filename}`, import.meta.url).href;
}

function makeImage(name, className) {
  const image = makeElement("img", className);
  image.decoding = "async";
  setImage(image, name);
  return image;
}

function wrap(index, length) {
  return (index + length) % length;
}

function menuButtons() {
  return [
    ...(current === "menu" ? menu : body).querySelectorAll(".menu-option"),
  ];
}

function selectOption(index, focus = false) {
  const buttons = menuButtons();
  if (!buttons.length) return;
  const selected = wrap(index, buttons.length);
  selections.set(current, selected);
  buttons.forEach((button, position) =>
    button.classList.toggle("selected", position === selected),
  );
  if (focus) buttons[selected].focus();
}

function activate(page) {
  if (page === "story" && scene === null) {
    status.textContent = "NENHUMA PARTIDA PARA CONTINUAR";
    beep(160);
    return;
  }
  if (page === "trailer" && current === "menu") {
    saveProgress(0);
    for (const key of selections.keys()) {
      if (key !== "menu") selections.delete(key);
    }
  }
  beep(310);
  render(page);
}

function back() {
  if (current === "menu") return;
  beep(160);
  render(pages[current].parent);
}

function linkList(links) {
  const list = makeElement("ul", "reference-list");
  for (const { label, url } of links) {
    const item = makeElement("li");
    const link = makeElement("a", "screen-action", label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    item.append(link);
    list.append(item);
  }
  return list;
}

function renderGallery(pictures) {
  const figure = makeElement("figure", "gallery");
  const image = makeImage(pictures[0], "gallery-image");
  const caption = makeElement("figcaption");
  caption.setAttribute("aria-live", "polite");
  figure.append(image, caption);
  body.append(figure);

  updateGallery = (delta) => {
    galleryIndex = wrap(galleryIndex + delta, pictures.length);
    const name = pictures[galleryIndex];
    setImage(image, name);
    caption.textContent =
      pictures.length > 1
        ? `${galleryIndex + 1} de ${pictures.length} · ${images[name]}`
        : images[name];
    if (delta) beep(220);
  };
  updateGallery(0);
  if (pictures.length > 1) {
    actions.append(
      makeButton("← ANTERIOR", () => updateGallery(-1)),
      makeButton("PRÓXIMA →", () => updateGallery(1), "screen-action primary"),
    );
    primaryAction = () => updateGallery(1);
  }
}

// Reference cards use native scrolling and the arcade navigation controls.
let referenceObserver;
function renderReferences(items, nextPage, pack = 1) {
  const panel = makeElement("section", "reference-gallery");
  panel.setAttribute("aria-label", "Galeria de referências");
  const header = makeElement("div", "reference-header");
  header.append(makeElement("span", "reference-label", `ARQUIVO // ${String(pack).padStart(2, "0")} DE 03`));
  const counter = makeElement("span", "reference-count");
  counter.setAttribute("aria-live", "polite");
  header.append(counter);
  const progress = makeElement("div", "reference-progress");
  progress.setAttribute("aria-hidden", "true");
  const bar = makeElement("span");
  progress.append(bar);
  const viewport = makeElement("div", "reference-viewport");
  viewport.tabIndex = 0;
  viewport.setAttribute("role", "region");
  viewport.setAttribute("aria-label", "Referências. Role para navegar pelas imagens.");
  const cards = items.map((item, index) => {
    const card = makeElement("article", "reference-card");
    const media = makeElement("div", item.portrait ? "reference-media reference-portrait" : "reference-media");
    const image = makeElement("img", "reference-cover");
    image.alt = `Arte de referência: ${item.title}`;
    image.loading = index === 0 ? "eager" : "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
      image.hidden = true;
      media.append(makeElement("span", "reference-unavailable", "IMAGEM INDISPONÍVEL"));
    }, { once: true });
    image.src = new URL(`../images/${item.image}`, import.meta.url).href;
    media.append(image);
    const detail = makeElement("div", "reference-detail");
    detail.append(makeElement("span", "reference-label", `0${index + 1} // ${item.tag}`),
      makeElement("h3", "reference-title", item.title));
    if (item.url) {
      const link = makeElement("a", "screen-action", "VER REFERÊNCIA ↗");
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      detail.append(link);
    }
    card.append(media, detail);
    viewport.append(card);
    return card;
  });
  const controls = makeElement("div", "reference-controls");
  const previous = makeButton("← ANTERIOR", () => updateGallery(-1));
  const forward = makeButton("PRÓXIMA →", () => updateGallery(1), "screen-action primary");
  controls.append(previous, forward);
  panel.append(header, progress, viewport,
    makeElement("p", "reference-hint", "ROLE PARA EXPLORAR · JOYSTICK NAVEGA"), controls);
  body.prepend(panel);

  let active = 0;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const atEnd = () => viewport.scrollTop + viewport.clientHeight >= viewport.scrollHeight - 6;
  const show = (index) => {
    active = index;
    counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
    bar.style.width = `${(index + 1) * 100 / items.length}%`;
    previous.disabled = index === 0;
    forward.disabled = index === cards.length - 1 && atEnd() && !nextPage;
    forward.textContent = index === cards.length - 1 && atEnd()
      ? (nextPage ? "Próximas →" : "FIM DO ARQUIVO") : "PRÓXIMA →";
  };
  show(0);
  if ("IntersectionObserver" in window && !reduceMotion) {
    referenceObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reference-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { root: viewport, threshold: 0.12 });
    cards.forEach((card) => {
      card.classList.add("reference-animate");
      referenceObserver.observe(card);
    });
  }
  viewport.addEventListener("scroll", () => {
    const nearest = cards.reduce((best, card, i) =>
      Math.abs(card.offsetTop - viewport.scrollTop) <
      Math.abs(cards[best].offsetTop - viewport.scrollTop) ? i : best, 0);
    show(atEnd() ? cards.length - 1 : nearest);
  }, { passive: true });
  updateGallery = (delta) => {
    if (delta > 0 && active === cards.length - 1) {
      if (atEnd() && nextPage) activate(nextPage);
      else if (!atEnd()) viewport.scrollTo({ top: viewport.scrollHeight, behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }
    const next = Math.min(cards.length - 1, Math.max(0, active + delta));
    viewport.scrollTo({ top: cards[next].offsetTop, behavior: reduceMotion ? "auto" : "smooth" });
    show(next);
  };
  primaryAction = () => updateGallery(1);
  window.requestAnimationFrame(() => { if (panel.isConnected) show(0); });
}

function renderMediaCollection(items) {
  const collection = makeElement("div", "art-gallery mixed-art-gallery");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  items.forEach((item, index) => {
    const figure = makeElement("figure", "art-media");
    let media;
    if (item.video) {
      media = makeElement("video", "art-loop");
      media.loop = true;
      media.muted = true;
      media.defaultMuted = true;
      media.playsInline = true;
      media.autoplay = !reducedMotion;
      media.controls = true;
      media.preload = "metadata";
      media.setAttribute("aria-label", `Animação de Oliver ${index - 3}`);
      media.addEventListener("error", () => figure.hidden = true, { once: true });
      media.src = new URL(`../videos/${item.video}`, import.meta.url).href;
    } else {
      media = makeImage(item.image);
      media.addEventListener("error", () => figure.hidden = true, { once: true });
    }
    figure.append(media);
    collection.append(figure);
  });
  body.append(collection);
}

function renderStory() {
  const panel = makeElement("div", "story-scene");
  const image = makeImage(scenes[scene].image);
  const description = makeElement("p", "story-copy");
  description.setAttribute("aria-live", "polite");
  const next = makeButton(
    scenes[scene].action,
    () => updateGallery(1),
    "screen-action primary",
  );
  panel.append(image, description);
  body.append(panel);
  actions.append(next);
  primaryAction = () => updateGallery(1);
  updateGallery = (delta) => {
    if (delta) {
      saveProgress(wrap(scene + delta, scenes.length));
      beep(220);
    }
    setImage(image, scenes[scene].image);
    description.textContent = scenes[scene].description;
    next.textContent = scenes[scene].action;
  };
  updateGallery(0);
}

function updateSettings() {
  const toggle = byId("audio-toggle");
  if (!toggle) return;
  toggle.textContent = sound ? "LIGADO" : "SILENCIADO";
  toggle.setAttribute("aria-pressed", String(sound));
  byId("volume-level").textContent = `${volume}%`;
  byId("volume-down").disabled = volume === 0;
  byId("volume-up").disabled = volume === 100;
}

function toggleSound() {
  sound = !sound;
  body.querySelectorAll("video:not(.art-loop)").forEach((video) => { video.muted = !sound; });
  updateSettings();
  status.textContent = sound ? "SOM LIGADO" : "SOM SILENCIADO";
  beep(420);
}

function changeVolume(delta) {
  volume = Math.min(100, Math.max(0, volume + delta));
  updateSettings();
  beep(300);
}

function renderSettings() {
  body.append(byId("settings-template").content.cloneNode(true));
  updateSettings();
  byId("audio-toggle").addEventListener("click", toggleSound);
  byId("volume-down").addEventListener("click", () => changeVolume(-10));
  byId("volume-up").addEventListener("click", () => changeVolume(10));
  const slider = byId("brightness");
  slider.value = brightness;
  slider.addEventListener("input", () => {
    brightness = Number(slider.value);
    screen.style.filter = `brightness(${brightness}%)`;
  });
}

function render(page) {
  referenceObserver?.disconnect();
  referenceObserver = undefined;
  body.querySelectorAll("video").forEach((video) => video.pause());
  current = page;
  primaryAction = undefined;
  updateGallery = undefined;
  galleryIndex = 0;
  status.textContent = "";
  menu.hidden = page !== "menu";
  content.hidden = page === "menu";
  body.replaceChildren();
  actions.replaceChildren();

  if (page === "menu") {
    selectOption(selections.get(page) ?? 0);
    byId("menu-title").focus();
    return;
  }

  const definition = pages[page];
  title.textContent = definition.title;
  eyebrow.textContent = definition.eyebrow ?? "";
  eyebrow.hidden = !definition.eyebrow;
  if (definition.copy)
    body.append(makeElement("p", "story-copy", definition.copy));
  if (definition.trailer) {
    const placeholder = makeElement("div", "trailer-frame");
    placeholder.append(makeElement("p", "story-copy", definition.trailer));
    body.append(placeholder);
  }
  if (definition.choices) {
    const choices = makeElement("nav", "menu-list");
    choices.setAttribute("aria-label", definition.title);
    for (const { label, page: destination } of definition.choices) {
      choices.append(
        makeButton(label, () => activate(destination), "menu-option"),
      );
    }
    body.append(choices);
    selectOption(selections.get(page) ?? 0);
  }
  if (definition.collection) {
    const collection = makeElement("div", "art-gallery");
    for (const image of definition.collection)
      collection.append(makeImage(image));
    body.append(collection);
  }
  if (definition.mediaCollection) renderMediaCollection(definition.mediaCollection);
  if (definition.picture)
    body.append(makeImage(definition.picture, "single-picture"));
  if (definition.video) {
    const video = makeElement("video", "gameplay-video");
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.muted = !sound;
    video.volume = volume / 100;
    video.setAttribute("aria-label", definition.title);
    video.addEventListener("error", () => {
      status.textContent = "VÍDEO INDISPONÍVEL NO MOMENTO";
    });
    video.src = new URL(`../videos/${definition.video}`, import.meta.url).href;
    body.append(video);
    primaryAction = () => {
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    };
    video.play().catch(() => {});
  }
  if (definition.gallery) renderGallery(definition.gallery);
  if (definition.references) renderReferences(definition.references, definition.nextReferences, definition.referencePack);
  if (definition.links) body.append(linkList(definition.links));
  if (page === "options") renderSettings();
  if (page === "story") renderStory();
  if (definition.actions) {
    for (const { label, page: destination } of definition.actions) {
      const action = () => activate(destination);
      actions.append(makeButton(label, action, "screen-action primary"));
      primaryAction ??= action;
    }
  }
  actions.append(makeButton(definition.backLabel ?? "← VOLTAR", back));
  title.focus();
}

function move(delta) {
  if (menuButtons().length) {
    selectOption((selections.get(current) ?? 0) + delta, true);
    beep(210);
  } else if (updateGallery) {
    updateGallery(delta);
  } else if (current === "options") {
    changeVolume(delta * 10);
  } else if (delta > 0) {
    primaryAction?.();
  }
}

function confirm() {
  const selected = menuButtons()[selections.get(current) ?? 0];
  if (selected) selected.click();
  else primaryAction?.();
}

for (const button of menu.querySelectorAll("[data-page]")) {
  button.addEventListener("click", () => {
    selectOption(menuButtons().indexOf(button));
    activate(button.dataset.page);
  });
}

screen.addEventListener("focusin", (event) => {
  const index = menuButtons().indexOf(event.target);
  if (index !== -1) selectOption(index);
});

const arcadeActions = {
  confirm,
  back,
  sound: toggleSound,
  next: () => move(1),
};
for (const button of document.querySelectorAll(".physical-control")) {
  button.addEventListener("click", arcadeActions[button.dataset.action]);
}

for (const stick of document.querySelectorAll(".joystick")) {
  stick.addEventListener("pointermove", (event) => {
    const box = stick.getBoundingClientRect();
    const x = event.clientX - (box.left + box.width / 2);
    const y = event.clientY - (box.top + box.height * 0.45);
    const angle = Math.max(
      -32,
      Math.min(32, (Math.atan2(x, -y) * 180) / Math.PI),
    );
    stick.style.setProperty("--stick-angle", `${angle}deg`);
  });
  stick.addEventListener("pointerleave", () =>
    stick.style.removeProperty("--stick-angle"),
  );
  stick.addEventListener("click", (event) => {
    const box = stick.getBoundingClientRect();
    move(
      event.detail === 0 || event.clientY >= box.top + box.height / 2 ? 1 : -1,
    );
  });
}

const keyboardActions = {
  ArrowUp: () => move(-1),
  ArrowDown: () => move(1),
  Enter: confirm,
  Escape: back,
};
document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented)
    return;
  if (event.target.matches("input, video") && event.key !== "Escape") return;
  if (event.key === "Enter" && event.target.matches("a, button")) return;
  const action = keyboardActions[event.key];
  if (!action) return;
  event.preventDefault();
  action();
});
