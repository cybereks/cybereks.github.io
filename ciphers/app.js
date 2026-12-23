"use strict";
const $ = (id) => document.getElementById(id);
const LANGS = { ru: "Русский", en: "English", uz: "Oʻzbekcha" };
let lang = "ru";
let puzzle = { plain: "", key: 0, picked: new Set() };
let packed = "";
let aesState = ""; // какое сообщение показано под кнопками AES
let aesText = "";
let job = 0;

// Весь текст вставляется как текст, не как HTML
function el(tag, cls, ...kids) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  n.append(...kids);
  return n;
}
function svg(tag, attrs, text) {
  const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (text) n.textContent = text;
  return n;
}
function table(head, rows) {
  const cell = (tag, scope, v) => { const c = el(tag, "", String(v)); if (scope) c.scope = scope; return c; };
  return el("table", "",
    el("thead", "", el("tr", "", ...head.map((h) => cell(h ? "th" : "td", h && "col", h)))),
    el("tbody", "", ...rows.map((r) => el("tr", "", cell("th", "row", r[0]), ...r.slice(1).map((v, i) => { const c = cell("td", "", v); c.dataset.label = head[i + 1]; return c; })))));
}
const home = () => (lang === "ru" ? CYRILLIC : LATIN);

/* ---------- Цезарь ---------- */
let wheelAbc = "";
function drawWheel(abc) {
  if (wheelAbc === abc) return;
  wheelAbc = abc;
  const ring = (r, cls) => {
    const g = svg("g", { class: cls });
    [...abc].forEach((c, i) => {
      const a = (i * 360) / abc.length;
      g.append(svg("text", { transform: `rotate(${a} 200 200) translate(200 ${200 - r})`, "text-anchor": "middle", dy: ".35em" }, c.toUpperCase()));
    });
    return g;
  };
  const inner = svg("g", { id: "inner" });
  inner.append(svg("circle", { cx: 200, cy: 200, r: 150, class: "disc" }), ring(128, "in"));
  $("wheel").replaceChildren(svg("circle", { cx: 200, cy: 200, r: 198, class: "rim" }), ring(174, "out"), inner,
    svg("path", { d: "M200 4L188 -12H212Z", class: "mark" }), svg("circle", { cx: 200, cy: 200, r: 9, class: "pin" }));
}
function renderCaesar() {
  const text = $("text").value, abc = alphabetOf(text, home());
  $("shift").max = abc.length - 1;
  const shift = Number($("shift").value);
  drawWheel(abc);
  $("inner").style.transform = `rotate(${(-shift * 360) / abc.length}deg)`;
  $("wheel").setAttribute("aria-label", TEXT[lang].wheel(shift));
  $("shiftValue").textContent = shift;
  $("caesarOut").textContent = caesar(text, shift);
}

/* ---------- Взлом перебором ---------- */
function newPuzzle() {
  const list = PHRASES[lang].filter((p) => p !== puzzle.plain);
  puzzle = { plain: list[Math.floor(Math.random() * list.length)], key: 2 + Math.floor(Math.random() * (home().length - 3)), picked: new Set() };
  renderPuzzle();
}
function renderPuzzle() {
  const ui = TEXT[lang], secret = caesar(puzzle.plain, puzzle.key), max = home().length - 1;
  $("caught").textContent = secret;
  $("crackSay").textContent = puzzle.picked.has(puzzle.key) ? ui.right(puzzle.key, max) : puzzle.picked.size ? ui.wrong : "";
  $("options").replaceChildren(...Array.from({ length: max }, (_, i) => {
    const k = i + 1, b = el("button", "", el("span", "", String(k)), caesar(secret, -k));
    b.type = "button";
    if (puzzle.picked.has(k)) b.className = k === puzzle.key ? "yes" : "no";
    b.addEventListener("click", () => {
      puzzle.picked.add(k);
      renderPuzzle();
      $("options").children[i].firstChild.focus();
    });
    return el("li", "", b);
  }));
}

/* ---------- AES ---------- */
function sayAes(state, text = "") {
  aesState = state;
  aesText = text;
  const ui = TEXT[lang];
  $("aesSay").textContent = state ? (state === "opened" ? `${ui.opened}: ${text}` : ui[state]) : "";
  $("aesSay").className = "say " + state;
}
async function runAes(work) {
  if (!globalThis.crypto?.subtle) return sayAes("nocrypto");
  const mine = ++job;
  sayAes("busy");
  let done;
  try { done = await work(); } catch { done = () => sayAes("failed"); }
  if (mine === job) done(); // более поздний запуск отменяет этот
}
function encryptNow() {
  const text = $("message").value, pass = $("pass").value;
  if (!text || !pass) return sayAes("empty");
  return runAes(async () => {
    const out = await aesEncrypt(text, pass);
    return () => { packed = out; $("aesOut").textContent = out; sayAes(""); };
  });
}
function decryptNow() {
  if (!packed || !$("pass2").value) return sayAes("empty");
  const data = packed, pass = $("pass2").value;
  return runAes(async () => {
    const text = await aesDecrypt(data, pass);
    return () => sayAes("opened", text);
  });
}

/* ---------- RSA ---------- */
let rsaBroken = false;
function renderRsa() {
  const ui = TEXT[lang], p = Number($("p").value), q = Number($("q").value), k = rsaKeys(p, q);
  for (const o of $("p").options) o.disabled = Number(o.value) === q;
  for (const o of $("q").options) o.disabled = Number(o.value) === p;
  $("keys").replaceChildren(
    el("div", "", el("dt", "", ui.pub), el("dd", "", `e = ${k.e}, n = ${p} × ${q} = ${k.n}`)),
    el("div", "", el("dt", "", ui.priv), el("dd", "", `d = ${k.d}, n = ${k.n}`)));
  const word = $("word").value.toLowerCase(), abc = alphabetOf(word, home());
  const cols = [...word].filter((c) => abc.includes(c)).map((c) => {
    const m = abc.indexOf(c) + 1, s = power(m, k.e, k.n), back = power(s, k.d, k.n);
    return [c.toUpperCase(), m, s, `${back} = ${abc[back - 1].toUpperCase()}`];
  });
  $("rsaTable").replaceChildren(cols.length ? table(ui.steps, cols) : el("p", "", ui.letters));
  $("rsaSay").textContent = rsaBroken ? ui.cracked(factor(k.n), k.d) : "";
}

/* ---------- Вкладки: адрес #aes сразу открывает нужную ---------- */
function showTab() {
  const tabs = [...$("tabs").children];
  const open = tabs.find((a) => a.hash === location.hash) ?? tabs[0];
  for (const a of tabs) {
    if (a === open) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
    $("tab-" + a.hash.slice(1)).hidden = a !== open;
  }
}
addEventListener("hashchange", () => { showTab(); scrollTo(0, 0); });
showTab();

/* ---------- Язык ---------- */
function setLang(next) {
  const old = TEXT[lang], ui = TEXT[next];
  lang = next;
  document.documentElement.lang = lang;
  document.title = ui.title;
  for (const n of document.querySelectorAll("[data-t]")) n.textContent = ui[n.dataset.t];
  for (const b of $("langs").children) b.setAttribute("aria-pressed", String(b.lang === lang));
  // Пример меняется вместе с языком, а введённый текст остаётся
  for (const [id, key] of [["text", "textDefault"], ["message", "messageDefault"], ["pass", "passDefault"], ["word", "wordDefault"]]) {
    if (!$(id).value || $(id).value === old[key]) $(id).value = ui[key];
  }
  $("sumTable").replaceChildren(table(ui.head, ui.rows));
  renderCaesar();
  newPuzzle();
  sayAes(aesState, aesText);
  renderRsa();
}

for (const [code, label] of Object.entries(LANGS)) {
  const b = el("button", "", code.toUpperCase());
  b.type = "button";
  b.lang = code;
  b.setAttribute("aria-label", label);
  b.addEventListener("click", () => {
    try { localStorage.setItem("lang", code); } catch { /* хранилище недоступно */ }
    setLang(code);
  });
  $("langs").append(b);
}
for (const id of ["p", "q"]) $(id).append(...PRIMES.map((n) => { const o = el("option", "", String(n)); o.value = n; return o; }));
$("p").value = 13;
$("q").value = 23;
$("text").addEventListener("input", renderCaesar);
$("shift").addEventListener("input", renderCaesar);
$("another").addEventListener("click", newPuzzle);
$("encrypt").addEventListener("click", encryptNow);
$("decrypt").addEventListener("click", decryptNow);
$("spoil").addEventListener("click", () => {
  if (!packed) return sayAes("empty");
  job++;
  packed = tamper(packed);
  $("aesOut").textContent = packed;
  sayAes("spoiled");
});
for (const id of ["p", "q", "word"]) $(id).addEventListener("input", () => { rsaBroken = false; renderRsa(); });
$("crackRsa").addEventListener("click", () => { rsaBroken = true; renderRsa(); });

let saved = null;
try { saved = localStorage.getItem("lang"); } catch { /* хранилище недоступно */ }
setLang([saved, ...navigator.languages.map((l) => l.slice(0, 2))].find((l) => l && Object.hasOwn(LANGS, l)) || "ru");
encryptNow();
