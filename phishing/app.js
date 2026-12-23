"use strict";
const $ = (id) => document.getElementById(id);
const LANGS = { ru: "Русский", en: "English", uz: "Oʻzbekcha" };
let lang = "ru";
let order = [];
let step = 0;
let answers = []; // true, если посетитель решил, что это обман

const t = (v) => (typeof v === "string" ? v : v[lang]);

// Весь текст вставляется как текст, не как HTML
function el(tag, cls, ...kids) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  n.append(...kids);
  return n;
}
function button(cls, text, action) {
  const b = el("button", cls, text);
  b.type = "button";
  b.addEventListener("click", action);
  return b;
}
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// {{фрагмент|объяснение}}: до ответа обычный текст, после ответа подсветка с номером
function parse(value, clues, open) {
  const out = document.createDocumentFragment();
  let last = 0;
  for (const m of value.matchAll(/\{\{(.+?)\|(.+?)\}\}/g)) {
    out.append(value.slice(last, m.index));
    // Адрес сайта не переносится: важно видеть его целиком
    const part = /^[\w.-]+\.example$/.test(m[1]) ? el("span", "url", m[1]) : m[1];
    if (open) {
      clues.push(m[2]);
      out.append(el("mark", "", part, el("sup", "", String(clues.length))));
    } else out.append(part);
    last = m.index + m[0].length;
  }
  out.append(value.slice(last));
  return out;
}

// Сообщение выглядит как в обычном телефоне или почте
function drawMessage(m, clues, open) {
  const ui = TEXT[lang], from = el("b", "", parse(t(m.from), clues, open));
  if (m.channel === "mail") {
    return el("article", "mail", el("h2", "", t(m.subject)), el("p", "from", from), el("p", "text", parse(t(m.body), clues, open)));
  }
  const top = el("div", "top", from, el("small", "", ui[m.channel]));
  if (m.channel === "chat") {
    const face = el("i", "", t(m.from)[0]);
    face.setAttribute("aria-hidden", "true");
    top.prepend(face);
  }
  return el("article", m.channel, top, el("p", "text", parse(t(m.body), clues, open)));
}

function renderMessage() {
  const ui = TEXT[lang], m = order[step], answered = step < answers.length, clues = [];
  const message = drawMessage(m, clues, answered);
  const act = el("div", "act");
  if (!answered) {
    act.append(button("fake", ui.fake, () => answer(true)), button("real", ui.real, () => answer(false)));
  } else {
    const ok = answers[step] === m.fake;
    const head = el("h2", ok ? "ok" : "bad", `${ok ? ui.right : ui.wrong}: ${m.fake ? ui.isFake : ui.isReal}`);
    head.id = "verdict";
    head.tabIndex = -1;
    act.className = "review";
    act.append(head, el("ol", "", ...clues.map((c) => el("li", "", c))),
      el("p", "", el("b", "", ui.todo + ". "), t(m.advice)),
      button("next", step + 1 < order.length ? ui.next : ui.finish, next));
    if (!m.fake) message.classList.add("true");
  }
  $("main").replaceChildren(el("h1", "", ui.title), el("p", "", ui.intro),
    el("p", "count", ui.progress(step + 1, order.length)),
    el("p", "known", el("b", "", ui.known + ": "), t(m.known)), message, act);
}

function renderResult() {
  const ui = TEXT[lang], good = order.filter((m, i) => answers[i] === m.fake).length;
  const head = el("h1", "", ui.score(good, order.length));
  head.id = "verdict";
  head.tabIndex = -1;
  const verdict = good === order.length ? ui.great : good >= 5 ? ui.good : ui.weak;
  const list = el("ul", "answers", ...order.map((m, i) => {
    const ok = answers[i] === m.fake;
    return el("li", ok ? "ok" : "bad", el("b", "", ok ? ui.right : ui.wrong),
      el("span", "", `${plain(t(m.from)).replace(/ <.*/, "")}: ${m.fake ? ui.isFake : ui.isReal}`));
  }));
  $("main").replaceChildren(
    head, el("p", "", verdict),
    el("h2", "", ui.answers), list,
    el("h2", "", ui.rules), el("ul", "", ...ui.list.map((r) => el("li", "", r))),
    el("p", "", el("b", "", ui.late + " "), ui.lateText),
    button("next", ui.again, start));
}
const plain = (s) => s.replace(/\{\{(.+?)\|.+?\}\}/g, "$1");

function render() {
  const ui = TEXT[lang];
  document.documentElement.lang = lang;
  document.title = ui.title;
  $("back").textContent = ui.back;
  $("note").textContent = ui.note;
  for (const b of $("langs").children) b.setAttribute("aria-pressed", String(b.lang === lang));
  if (step < order.length) renderMessage();
  else renderResult();
}
function focusVerdict() {
  $("verdict").focus({ preventScroll: true });
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  $("verdict").scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
}
function answer(fake) {
  answers.push(fake);
  render();
  focusVerdict();
}
function next() {
  step++;
  render();
  scrollTo({ top: 0 });
  if (step < order.length) document.querySelector(".act button").focus({ preventScroll: true });
  else $("verdict").focus({ preventScroll: true });
}
function start() {
  order = shuffle(MESSAGES);
  step = 0;
  answers = [];
  render();
  scrollTo({ top: 0 });
}

for (const [code, label] of Object.entries(LANGS)) {
  const b = button("", code.toUpperCase(), () => {
    lang = code;
    try { localStorage.setItem("lang", code); } catch { /* хранилище недоступно */ }
    render();
  });
  b.lang = code;
  b.setAttribute("aria-label", label);
  $("langs").append(b);
}
let saved = null;
try { saved = localStorage.getItem("lang"); } catch { /* хранилище недоступно */ }
lang = [saved, ...navigator.languages.map((l) => l.slice(0, 2))].find((l) => l && Object.hasOwn(LANGS, l)) || "ru";
start();
