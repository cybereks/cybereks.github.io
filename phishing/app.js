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

const HOOK = "M12 0V46a22 22 0 1 0 44 0V34L44 48";
function hook() {
  const ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg"), p = document.createElementNS(ns, "path");
  s.setAttribute("viewBox", "0 0 70 76");
  s.setAttribute("class", "hook");
  s.setAttribute("aria-hidden", "true");
  p.setAttribute("d", HOOK);
  s.append(p);
  return s;
}

function renderMessage() {
  const ui = TEXT[lang], m = order[step], answered = step < answers.length, clues = [];
  const card = el("article", `card ${m.channel}`);
  card.append(el("p", "from", el("b", "", parse(t(m.from), clues, answered)), el("span", "", ui[m.channel])));
  if (m.subject) card.append(el("h2", "subject", t(m.subject)));
  card.append(el("p", "text", parse(t(m.body), clues, answered)));

  const line = el("div", "line" + (answered ? (m.fake ? " caught" : " free") : ""), card);
  if (answered && m.fake) line.append(hook());

  const side = el("div", "side",
    el("h1", "", ui.title), el("p", "intro", ui.intro));
  const track = el("div", "track");
  track.setAttribute("aria-hidden", "true");
  order.forEach((x, i) => track.append(el("i", i < answers.length ? (answers[i] === x.fake ? "ok" : "bad") : i === step ? "now" : "")));
  side.append(el("p", "count", ui.progress(step + 1, order.length)), track);

  const known = el("p", "known", el("b", "", ui.known + ": "), t(m.known));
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
      el("p", "advice", el("b", "", ui.todo + ". "), t(m.advice)),
      button("next", step + 1 < order.length ? ui.next : ui.finish, next));
  }
  $("main").className = "play";
  $("main").replaceChildren(side, el("div", "stage", known, line, act));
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
  $("main").className = "result";
  $("main").replaceChildren(
    el("section", "score", head, el("p", "", verdict), button("next", ui.again, start)),
    el("section", "", el("h2", "", ui.rules), el("ol", "", ...ui.list.map((r) => el("li", "", r))),
      el("div", "late", el("h2", "", ui.late), el("p", "", ui.lateText))),
    el("section", "", el("h2", "", ui.answers), list));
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
