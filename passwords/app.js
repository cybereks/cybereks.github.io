"use strict";
// Хеши учебных паролей: код из цифр, слово с годом, шесть случайных слов
const LOCKS = [
  { hash: "a5ca6c0335a3860b31a64f43bf3021207ac91133c82bbc1736ab4f4e2922afed", source: pins },
  { hash: "6ee9d9ccc76574e355f7298be0145e1615885db5a4a35572f962b7bf5956a37d", source: wordsAndYears },
  { hash: "d96b97f0946df8ad93222877afbf49e843f3fc58fac99c4cd908643e6fcc454f", source: everything, limit: 6000 },
];
const SAMPLES = ["12345678", "P@ssw0rd", "Toshkent2008", "xK9#vQ2!mZ7r"];
const $ = (id) => document.getElementById(id);
const LANGS = { ru: "Русский", en: "English", uz: "Oʻzbekcha" };
let lang = "ru";
const results = LOCKS.map(() => null); // { busy, tries, last } или итог взлома

// Весь текст вставляется как текст, не как HTML
function el(tag, cls, ...kids) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  n.append(...kids);
  return n;
}
function button(text, action) {
  const b = el("button", "", text);
  b.type = "button";
  b.addEventListener("click", action);
  return b;
}
const num = (n) => new Intl.NumberFormat(lang === "en" ? "en" : "ru", { maximumFractionDigits: n < 10 ? 1 : 0 }).format(n);

/* ---------- Время словами ---------- */
const UNIVERSE = Math.log10(13.8e9 * YEAR);
const UZ = { second: "sekund", minute: "daqiqa", hour: "soat", day: "kun", year: "yil" };
function duration(log) {
  const ui = TEXT[lang];
  if (log < 0) return ui.now;
  if (log > UNIVERSE) return ui.forever;
  const s = 10 ** log, years = s / YEAR;
  for (const [size, i] of [[1e9, 2], [1e6, 1], [1e3, 0]]) if (years >= size) return `${num(Math.floor(years / size))} ${ui.big[i]}`;
  const [unit, size] = [["year", YEAR], ["day", 86400], ["hour", 3600], ["minute", 60], ["second", 1]].find(([, x]) => s >= x);
  const n = Math.floor(s / size);
  return lang === "uz" ? `${n} ${UZ[unit]}` : new Intl.NumberFormat(lang, { style: "unit", unit, unitDisplay: "long" }).format(n);
}

/* ---------- Шкала времени: от секунды до возраста Вселенной, логарифмическая ---------- */
const TICKS = [0, Math.log10(3600), Math.log10(YEAR), Math.log10(100 * YEAR), UNIVERSE];
function drawChart(box, log) {
  const ui = TEXT[lang];
  if (!box.firstChild) {
    const axis = el("div", "axis", ...TICKS.map((x) => { const t = el("span", ""); t.style.left = `${(x / UNIVERSE) * 100}%`; return t; }));
    axis.setAttribute("aria-hidden", "true");
    box.append(...ATTACKS.map(() => el("div", "attack", el("p", "who", el("b", ""), el("span", "")), el("div", "track", el("i", "")), el("p", "time"))), axis);
  }
  ATTACKS.forEach(([key, rate], i) => {
    const row = box.children[i], time = log === null ? null : secondsLog(log, rate);
    row.querySelector("b").textContent = ui.attacks[key][0];
    row.querySelector(".who span").textContent = ui.attacks[key][1];
    row.querySelector(".time").textContent = time === null ? "" : duration(time);
    row.classList.toggle("safe", time !== null && time >= TICKS[3]);
    row.querySelector("i").style.width = time === null ? "0" : `${Math.max(1, Math.min(100, (time / UNIVERSE) * 100))}%`;
  });
  [...box.lastChild.children].forEach((t, i) => { t.textContent = ui.ticks[i]; });
}
function renderMeter() {
  const ui = TEXT[lang], value = $("password").value;
  if (!value) {
    $("parts").replaceChildren(el("li", "none", ui.empty));
    return drawChart($("chart"), null);
  }
  const { log, parts } = analyse(value);
  $("parts").replaceChildren(...parts.map((p) => el("li", p.kind === "random" ? "good" : "", el("b", "", p.text === " " ? "␣" : p.text), el("span", "", ui.kinds[p.kind]))));
  drawChart($("chart"), log);
}

/* ---------- Взлом ---------- */
async function run(i) {
  if (!globalThis.crypto?.subtle) { results[i] = { error: true }; return renderLocks(); }
  results[i] = { busy: true, tries: 0, last: "" };
  renderLocks();
  const { hash, source, limit } = LOCKS[i];
  results[i] = await crack(hash, source(), limit ?? 60000, (tries, last) => {
    results[i] = { busy: true, tries, last };
    renderLocks();
  });
  renderLocks();
}
function renderLocks() {
  const ui = TEXT[lang], anyBusy = results.some((r) => r?.busy);
  LOCKS.forEach((l, i) => {
    const r = results[i], card = $("locks").children[i], secs = r?.ms ? num(Math.max(r.ms / 1000, 0.1)) : "";
    card.className = "lock" + (r?.found ? " open" : r?.ms ? " held" : "");
    card.querySelector("h3").textContent = ui.locks[i];
    const b = card.querySelector("button");
    b.textContent = r?.busy ? `${ui.busy}…` : ui.start;
    b.setAttribute("aria-disabled", String(anyBusy));
    const out = card.querySelector(".out");
    out.setAttribute("aria-busy", String(Boolean(r?.busy)));
    if (!r) out.replaceChildren();
    else if (r.error) out.replaceChildren(el("p", "", ui.nocrypto));
    else if (r.busy) out.replaceChildren(el("p", "big", r.last || "…"), el("p", "", `${ui.tries}: ${num(r.tries)}`));
    else if (r.found) out.replaceChildren(el("p", "big", r.found), el("p", "", `${ui.tries}: ${num(r.tries)}. ${ui.time}: ${secs} ${ui.ticks[0].slice(2)}`));
    else out.replaceChildren(el("p", "big", ui.failed(secs)), el("p", "", `${ui.tries}: ${num(r.tries)}. ${ui.phraseNote(duration(6 * Math.log10(7776) - Math.log10(r.tries / (r.ms / 1000))))}`));
  });
}

/* ---------- Фраза ---------- */
function renderPhrase() {
  const n = Number($("count").value);
  $("countValue").textContent = n;
  $("phrase").textContent = TEXT[lang].demo.slice(0, n).join(" ");
  drawChart($("phraseChart"), n * Math.log10(7776));
}

function setLang(next) {
  lang = next;
  const ui = TEXT[lang];
  document.documentElement.lang = lang;
  document.title = ui.title;
  for (const n of document.querySelectorAll("[data-t]")) n.textContent = ui[n.dataset.t];
  for (const b of $("langs").children) b.setAttribute("aria-pressed", String(b.lang === lang));
  $("rules").replaceChildren(...ui.rules.map((r) => el("li", "", r)));
  $("samples").replaceChildren(...[...SAMPLES, ui.demo.slice(0, 4).join(" ")].map((s) => button(s, () => { $("password").value = s; renderMeter(); })));
  renderMeter();
  renderLocks();
  renderPhrase();
}

for (const [code, label] of Object.entries(LANGS)) {
  const b = button(code.toUpperCase(), () => {
    try { localStorage.setItem("lang", code); } catch { /* хранилище недоступно */ }
    setLang(code);
  });
  b.lang = code;
  b.setAttribute("aria-label", label);
  $("langs").append(b);
}
$("locks").append(...LOCKS.map((l, i) => {
  const out = el("div", "out");
  return el("article", "lock", el("h3", ""), el("p", "hash", l.hash), out, button("", () => { if (!results.some((r) => r?.busy)) run(i); }));
}));
$("password").value = TEXT.ru.sample;
$("password").addEventListener("input", renderMeter);
$("count").addEventListener("input", renderPhrase);

let saved = null;
try { saved = localStorage.getItem("lang"); } catch { /* хранилище недоступно */ }
setLang([saved, ...navigator.languages.map((l) => l.slice(0, 2))].find((l) => l && Object.hasOwn(LANGS, l)) || "ru");
