"use strict";

const glyphs = {
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  x: '<path d="M5 5l14 14M19 5 5 19"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  up: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(-16 12 12)"/><g stroke-width="2.6"><path d="M7.4 9.4h.01M14.6 7.4h.01M12 12h.01M9.4 16.6h.01M16.6 14.6h.01"/></g>',
  book: '<path d="M12 6C9 3.8 5 3.5 2 4.3v15c3-.8 7-.5 10 1.7 3-2.2 7-2.5 10-1.7v-15C19 3.5 15 3.8 12 6Zm0 0v15"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  stack: '<path d="m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
  scales: '<path d="M12 2v19M7 21h10M3 7l9-3 9 3M5 7l-4 8h8L5 7Zm14 0-4 8h8l-4-8ZM1 15q4 5 8 0m6 0q4 5 8 0"/>',
  footprints: '<path d="M6 3c-3 0-4.4 5.2-3.1 8.5l4.8-.9C7.2 8.4 9.5 3 6 3Zm-2.3 11.6 4.8-.9.4 1.7c.8 3.3-4.1 4.4-4.8 1.2Zm14.2-7.9c3 0 4.4 5.2 3.1 8.5l-4.8-.9c.5-2.2-1.8-7.6 1.7-7.6Zm2.3 11.6-4.8-.9-.4 1.7c-.8 3.3 4.1 4.4 4.8 1.2Z"/>',
  hook: '<circle cx="14" cy="4" r="2.3"/><path d="M14 6.5v5c0 2.5 4 2.1 4 5.5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-6l4 4M12 9h4"/>',
  gate: '<path d="M4 21V3h12v18M1 21h13M10 12h12m-4-4 4 4-4 4"/>',
  bookmark: '<path d="M6.5 3h11A1.5 1.5 0 0 1 19 4.5V22l-7-5-7 5V4.5A1.5 1.5 0 0 1 6.5 3Z"/>',
  copy: '<rect x="8" y="8" width="13" height="14" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h.5"/>',
  link: '<path d="m9 15 6-6M7.5 10l-3.4 3.4a4.6 4.6 0 0 0 6.5 6.5l3.4-3.4M16.5 14l3.4-3.4a4.6 4.6 0 0 0-6.5-6.5L10 7.5"/>',
  knife: '<path stroke="none" fill="currentColor" fill-rule="evenodd" d="M1 23c2-1 6-9 12-15l.3-.3L17 11c-2.8 3.8-8.8 10-16 12Zm1.9-1.3c3.5-1.5 8.1-9.1 10.1-12-3.7 4.1-7.7 10.5-10.1 12Zm11-15 1.4 1.2L20 .9c.7-1 3.7.7 2.7 2.4l-6.1 6.1 1.6 1.7-.7.6-4.3-4.4ZM20.5 2.5v1h1v-1Zm-2.4 3.2v1h1v-1Z"/>',
  run: '<circle cx="16.9" cy="3.1" r="2.4" fill="currentColor" stroke="none"/><path fill="currentColor" stroke="none" d="m12 5.4 2.3.8c1.9.9 1.7 3 3.6 4l3.2-2.4a1.2 1.2 0 1 1 1.4 1.9l-3.9 3a1.7 1.7 0 0 1-2.2 0l-2.1-1.9-2.7 4.1 3.6 1.9c.7.4 1 1.1.7 1.8l-1.6 4a1.4 1.4 0 1 1-2.7-.9l.9-3-4.9-2.3c-1.4-.7-1.9-2.1-1-3.5l3.2-5-2.4.4L5 11.9a1.2 1.2 0 0 1-2-1.3l2.7-4.1c.3-.4.8-.6 1.3-.7l3.6-.6c.5-.1 1 0 1.4.2Zm-6.5 10 2.7 1.8-2.4 3c-.3.4-.8.6-1.3.5l-3.6-.9c-1.5-.4-1-2.8.5-2.6l2.8.3Z"/>'
};

function icon(name) {
  return `<svg width="24" height="24" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${glyphs[name]}</svg>`;
}

const $ = selector => document.querySelector(selector);
const dialog = $("#dialog");
const content = $("#dialog-body");
const input = $("#query");
const list = $("#list");
const filters = $("#chapters");
const menuButton = $(".hamburger");
const chaptersButton = $(".contents-trigger");
const storageKey = "dziennik-mgly-zapisane-v1";
let saved;
try {
  saved = new Set(JSON.parse(localStorage.getItem(storageKey) || "[]"));
} catch {
  saved = new Set();
}

let role = "zabojca";
let chapter = "all";
let previousRoll;
let toastTimer;
let articleOpen = false;
const normalize = text => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replaceAll("ł", "l");
const keyOf = rule => role + "/art-" + rule.number;
const isSaved = rule => saved.has(keyOf(rule));
const book = () => books[role];
const chapterName = id => chapters.find(item => item.id === id)?.label;

function countText(n) {
  if (n === 1) return "1 artykuł";
  if (n >= 2 && n <= 4) return n + " artykuły";
  return n + " artykułów";
}

function renderContents() {
  const options = [
    { id: "all", icon: "stack", label: "Wszystkie artykuły" },
    ...chapters,
    { id: "saved", icon: "bookmark", label: "Zapisane" }
  ];
  filters.innerHTML = options.map(option => {
    const count = book().rules.filter(rule => inChapter(rule, option.id)).length;
    return `<button data-chapter="${option.id}" aria-pressed="${chapter === option.id}">
      ${icon(option.icon)}<span>${option.label}</span><span class="amount">${count}</span>
    </button>`;
  }).join("");
  chaptersButton.querySelector("span").textContent = chapter === "all" ? "Spis treści" : options.find(option => option.id === chapter).label;
}

function inChapter(rule, id) {
  return id === "all" || (id === "saved" ? isSaved(rule) : rule.chapter === id);
}

function picture(rule) {
  const x = (rule.art % 4) * 100 / 3;
  const y = Math.floor(rule.art / 4) * 100 / 3;
  return `<div class="engraving" aria-hidden="true"><div style="background-position:${x}% ${y}%"></div></div>`;
}

function bookmark(rule) {
  const label = isSaved(rule) ? "Usuń z zapisanych" : "Zapisz artykuł";
  return `<button class="tool save" data-action="save" aria-pressed="${isSaved(rule)}" aria-label="${label}" title="${label}">${icon("bookmark")}</button>`;
}

function card(rule) {
  return `<article data-number="${rule.number}">
    ${picture(rule)}
    <h3><a href="#${keyOf(rule)}" data-action="article" title="Czytaj razem z orzeczeniem">
      <span class="number">Art. ${rule.number}</span><span>${rule.title}</span>
    </a></h3>
    <div class="quick-actions">
      <button class="tool" data-action="copy" aria-label="Kopiuj treść artykułu" title="Kopiuj treść artykułu">${icon("copy")}</button>
      ${bookmark(rule)}
    </div>
    <p>${rule.text}</p>
  </article>`;
}

function renderArticles() {
  const query = normalize(input.value.trim());
  const results = book().rules.filter(rule => {
    if (!inChapter(rule, chapter)) return false;
    const searchText = normalize(`art. ${rule.number}. ${rule.title} ${rule.text} ${rule.ruling} ${rule.tags}`);
    const matchNumber = query.match(/^(?:art\.?\s*)?(\d+)\.?$/);
    return matchNumber ? rule.number === Number(matchNumber[1]) : searchText.includes(query);
  });
  $("#book-title").textContent = chapter === "saved" ? "Zapisane" : chapterName(chapter) || book().title;
  $("#result-count").textContent = countText(results.length);
  $(".clear").hidden = !input.value;
  if (results.length) {
    list.innerHTML = results.map(card).join("");
    return;
  }
  const empty = chapter === "saved" && !book().rules.some(isSaved);
  list.innerHTML = `<div class="empty">
    ${icon(empty ? "bookmark" : "search")}
    <h3>${empty ? "Brak zapisanych artykułów" : "Brak pasujących artykułów"}</h3>
    <p>${empty ? "Użyj zakładki przy artykule, aby zachować go w tym kodeksie." : "Spróbuj innego hasła lub przeszukaj cały kodeks."}</p>
    <button class="button" data-action="reset">Pokaż wszystkie artykuły</button>
  </div>`;
}

function setExpanded(button, open) {
  button.setAttribute("aria-expanded", open);
  if (button === menuButton) {
    $("#menu").classList.toggle("open", open);
    button.innerHTML = icon(open ? "x" : "menu");
  }
}

function selectChapter(id, fromClick = false) {
  chapter = id;
  input.value = "";
  setExpanded(chaptersButton, false);
  renderContents();
  renderArticles();
  if (fromClick) {
    const area = $("#przepisy");
    if (area.getBoundingClientRect().top < 0) area.scrollIntoView();
    if (window.matchMedia("(max-width: 800px)").matches) chaptersButton.focus({ preventScroll: true });
    else filters.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
  }
}

function updateHash(key) {
  if (location.hash !== "#" + key) history.replaceState(null, "", "#" + key);
}

function switchBook(name) {
  role = name;
  document.documentElement.dataset.role = name;
  document.querySelectorAll("[data-book]").forEach(button => button.setAttribute("aria-pressed", button.dataset.book === role));
  selectChapter("all");
}

function notify(message) {
  clearTimeout(toastTimer);
  const target = dialog.open ? $("#dialog .notice") : $("body > .notice");
  target.textContent = message;
  target.classList.add("visible");
  toastTimer = setTimeout(() => target.classList.remove("visible"), 2500);
}

function saveRule(rule) {
  const savedBefore = isSaved(rule);
  if (savedBefore) saved.delete(keyOf(rule));
  else saved.add(keyOf(rule));
  let local = true;
  try {
    localStorage.setItem(storageKey, JSON.stringify([...saved]));
  } catch {
    local = false;
  }
  renderContents();
  document.querySelectorAll(`[data-number="${rule.number}"] .save`).forEach(button => {
    const label = savedBefore ? "Zapisz artykuł" : "Usuń z zapisanych";
    button.setAttribute("aria-pressed", !savedBefore);
    button.setAttribute("aria-label", label);
    button.title = label;
  });
  if (chapter === "saved") renderArticles();
  const message = savedBefore ? "Usunięto z zapisanych" : "Zapisano artykuł";
  notify(message + (local ? "" : " tylko na czas tej sesji"));
}

async function copyRule(rule, link) {
  const url = new URL(location.href);
  url.hash = keyOf(rule);
  const text = link ? url.href : `${book().title}, art. ${rule.number}. ${rule.title} — ${rule.text}`;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.className = "copy-field";
    (dialog.open ? dialog : document.body).append(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    if (!copied) {
      window.prompt("Skopiuj zaznaczoną treść", text);
      return;
    }
  }
  notify(link ? "Skopiowano link do artykułu" : "Skopiowano treść artykułu");
}

function openModal(html) {
  content.innerHTML = html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  const notice = $("#dialog .notice");
  notice.classList.remove("visible");
  notice.textContent = "";
}

function showRule(rule, random = false) {
  articleOpen = true;
  updateHash(keyOf(rule));
  const localFile = location.protocol === "file:";
  openModal(`<div class="detail" data-number="${rule.number}">
    <p class="eyebrow">${book().title}</p>
    <div class="detail-heading">
      ${picture(rule)}
      <div><span class="number">Art. ${rule.number}</span><h2 id="dialog-title">${rule.title}</h2></div>
    </div>
    <p>${rule.text}</p>
    <div class="ruling"><h3>${icon("scales")}Orzeczenie Rady Mgły</h3><p>${rule.ruling}</p></div>
    <div class="modal-actions">
      <button class="button primary" data-action="copy">${icon("copy")}Kopiuj przepis</button>
      ${localFile ? "" : `<button class="button" data-action="link">${icon("link")}Kopiuj link</button>`}
      ${bookmark(rule)}
    </div>
    ${random ? `<button class="another" data-action="random">${icon("dice")}Losuj kolejny artykuł</button>` : ""}
  </div>`);
}

function roll() {
  const pool = book().rules.filter(rule => rule !== previousRoll);
  previousRoll = pool[Math.floor(Math.random() * pool.length)];
  showRule(previousRoll, true);
}

function showGlossary() {
  openModal(`<p class="eyebrow">Załącznik nr 1</p><h2 id="dialog-title">Słownik pojęć</h2>
    <div class="search">${icon("search")}<input type="search" placeholder="Szukaj pojęcia..." aria-label="Szukaj pojęcia" autocomplete="off"></div>
    <dl></dl>`);
  const query = content.querySelector("input");
  function listTerms() {
    const matches = glossary.filter(item => normalize(item.join(" ")).includes(normalize(query.value.trim())));
    content.querySelector("dl").innerHTML = matches.map(([term, definition]) =>
      `<div><dt>${term}</dt><dd>${definition}</dd></div>`
    ).join("") || "<div><dt>Nie znaleziono pojęcia</dt><dd>Wpisz inne hasło.</dd></div>";
  }
  query.addEventListener("input", listTerms);
  listTerms();
}

function showAbout() {
  openModal(`<p class="eyebrow">Dziennik Ustaw Mgły</p><h2 id="dialog-title">O kodeksie</h2>
    <p>Rada Mgły, po wysłuchaniu jednej ze stron i zignorowaniu drugiej, ogłasza tekst jednolity niepisanych zasad Dead by Daylight.</p>
    <p>Kodeks uchwalono stosunkiem głosów cztery do jednego. Zabójca złożył zdanie odrębne. Nie zmieściło się na czacie.</p>
    <div class="ruling"><h3>${icon("book")}Jak korzystać z kodeksu</h3>
      <p>Wybierz rolę i otwórz artykuł, aby poznać orzeczenie Rady. Treść przepisu możesz skopiować na czat. Zakładki są przechowywane osobno dla obu ról w tej przeglądarce.</p>
    </div>
    <p class="fineprint">To fanowska parodia zwyczajów społeczności. Zasady są zmyślone. Strona nie jest powiązana z Behaviour Interactive.</p>`);
}

function readHash() {
  const match = location.hash.match(/^#(zabojca|ocalaly)(?:\/art-(\d+))?$/);
  if (dialog.open) {
    articleOpen = false;
    dialog.close();
  }
  if (!match) return;
  switchBook(match[1]);
  const rule = book().rules.find(item => item.number === Number(match[2]));
  if (rule) showRule(rule);
}

dialog.addEventListener("close", () => {
  if (dialog.open) return;
  if (articleOpen) updateHash(role);
  articleOpen = false;
  content.replaceChildren();
});
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const {left, top, right, bottom} = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
});

document.addEventListener("click", event => {
  const button = event.target.closest("button, a");
  const action = button?.dataset.action;
  if (action !== "menu") setExpanded(menuButton, false);
  if (!button) return;
  if (button.dataset.book) {
    if (role !== button.dataset.book) switchBook(button.dataset.book);
    updateHash(role);
    return;
  }
  if (button.dataset.chapter) return selectChapter(button.dataset.chapter, true);
  if (button.getAttribute("href") === "#gora") {
    event.preventDefault();
    window.scrollTo({top: 0});
    return;
  }
  const number = Number(button.closest("[data-number]")?.dataset.number);
  const rule = book().rules.find(item => item.number === number);
  switch (action) {
    case "menu": setExpanded(button, button.getAttribute("aria-expanded") !== "true"); break;
    case "toggle-chapters": setExpanded(button, button.getAttribute("aria-expanded") !== "true"); break;
    case "article": event.preventDefault(); showRule(rule); break;
    case "save": saveRule(rule); break;
    case "copy": copyRule(rule, false); break;
    case "link": copyRule(rule, true); break;
    case "close": dialog.close(); break;
    case "random": roll(); break;
    case "glossary": showGlossary(); break;
    case "about": showAbout(); break;
    case "reset": selectChapter("all", true); break;
    case "clear": input.value = ""; renderArticles(); input.focus(); break;
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !dialog.open) {
    setExpanded(menuButton, false);
    setExpanded(chaptersButton, false);
  }
});
input.addEventListener("input", renderArticles);
window.addEventListener("hashchange", readHash);
window.addEventListener("scroll", () => { $(".return").hidden = window.scrollY < 700; }, { passive: true });

document.querySelectorAll("[data-icon]").forEach(item => item.outerHTML = icon(item.dataset.icon));
if (/^#(zabojca|ocalaly)(\/art-\d+)?$/.test(location.hash)) readHash();
else switchBook(role);
