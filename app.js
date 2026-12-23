"use strict";
const $ = (id) => document.getElementById(id);
const SVG = "http://www.w3.org/2000/svg";
const LANGS = { ru: "Русский", en: "English", uz: "Oʻzbekcha" };
const WINDOWS = ["education", "goals", "hash", "contacts"];
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const narrow = matchMedia("(max-width: 900px)");
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

let lang = "ru";
let seed = null; // текст, введённый посетителем
let digest = "0123456789abcdef";

/* ---------- Текст ---------- */
const t = (v) => (typeof v === "string" ? v : v[lang]);
const plain = (v) => t(v).replace(/[[\]]/g, "");

// Всё вставляется как текст, не как HTML, поэтому XSS через контент невозможен.
function el(tag, cls, ...kids) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  n.append(...kids);
  return n;
}
// [незаполненные места] подсвечиваются
function rich(value) {
  const f = document.createDocumentFragment();
  for (const part of t(value).split(/(\[[^\]]*\])/)) {
    if (part) f.append(part.startsWith("[") ? el("mark", "", part.slice(1, -1)) : part);
  }
  return f;
}
function link(href, content) {
  if (!/^(https:\/\/|mailto:|tel:)/.test(href)) return el("span", "", content);
  const a = el("a", "", content);
  a.href = href;
  return a;
}
const rows = (pairs) => el("dl", "", ...pairs.flatMap(([k, v]) => [el("dt", "", k), el("dd", "", v)]));

/* ---------- Окна рабочего стола ---------- */
const state = Object.fromEntries(WINDOWS.map((k, i) => [k, { open: true, z: i + 1, pos: null }]));
let topZ = WINDOWS.length;

const bodies = {
  education: () => [rows(CONTENT.education.map((e) => [rich(e.when), rich(e.what)]))],
  goals: () => CONTENT.goals.map((g) => el("p", "", rich(g))),
  contacts: () => [rows(CONTENT.contacts.map((c) => [t(c.label), link(c.link, rich(c.text))]))],
  hash: () => {
    const label = el("label", "", UI[lang].sealLabel);
    label.htmlFor = "seed";
    const input = el("input");
    Object.assign(input, { id: "seed", type: "text", maxLength: 80, autocomplete: "off", spellcheck: false });
    input.value = seed ?? plain(CONTENT.name);
    input.addEventListener("input", () => { seed = input.value; seal(); });
    const out = el("output", "", digest);
    out.id = "digest";
    const mini = document.createElementNS(SVG, "svg");
    mini.id = "mini";
    mini.setAttribute("viewBox", "-460 -460 920 920");
    mini.setAttribute("aria-hidden", "true");
    return [mini, el("div", "", label, input, out), el("p", "hint", UI[lang].sealHint)];
  },
};
const available = (k) => (k === "hash" ? Boolean(globalThis.crypto?.subtle) : CONTENT[k].length > 0);

function applyWindow(k) {
  const w = $("win-" + k), s = state[k];
  if (!w) return;
  w.hidden = !s.open;
  w.style.zIndex = s.z;
  w.style.left = s.pos ? s.pos.x + "px" : "";
  w.style.top = s.pos ? s.pos.y + "px" : "";
}
function raise(k) {
  state[k].z = ++topZ;
  applyWindow(k);
}
function openWindow(k) {
  state[k].open = true;
  raise(k);
  const target = narrow.matches ? $("win-" + k) : $("desktop");
  target.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth" });
  $("win-" + k).focus({ preventScroll: true });
}
function buildWindow(k) {
  const title = UI[lang][k];
  const close = el("button", "close", "×");
  close.type = "button";
  close.setAttribute("aria-label", `${UI[lang].close}: ${title}`);
  close.addEventListener("click", () => {
    state[k].open = false;
    applyWindow(k);
    $("icon-" + k).focus({ preventScroll: true });
  });
  const bar = el("div", "bar", el("h2", "", title), close);
  const win = el("section", "window", bar, el("div", "pane", ...bodies[k]()));
  win.id = "win-" + k;
  win.tabIndex = -1;
  win.addEventListener("pointerdown", () => raise(k));

  bar.addEventListener("pointerdown", (e) => {
    if (narrow.matches || e.button !== 0 || e.target === close) return;
    const dx = e.clientX - win.offsetLeft, dy = e.clientY - win.offsetTop;
    bar.setPointerCapture(e.pointerId);
    const move = (m) => {
      const area = $("desktop");
      state[k].pos = {
        x: clamp(m.clientX - dx, 0, area.clientWidth - win.offsetWidth),
        y: clamp(m.clientY - dy, 60, area.clientHeight - bar.offsetHeight - 20),
      };
      applyWindow(k);
    };
    const stop = () => {
      bar.removeEventListener("pointermove", move);
      bar.removeEventListener("lostpointercapture", stop);
    };
    bar.addEventListener("pointermove", move);
    bar.addEventListener("lostpointercapture", stop);
  });
  return win;
}
function buildIcon(k) {
  const b = el("button", "icon icon-" + k, el("span", "glyph", { education: "txt", goals: "md", hash: "#", contacts: "@" }[k]), el("span", "", UI[lang][k]));
  b.type = "button";
  b.id = "icon-" + k;
  b.addEventListener("click", () => openWindow(k));
  return b;
}

/* ---------- Сборка страницы ---------- */
function render() {
  const ui = UI[lang];
  document.documentElement.lang = lang;
  document.title = `${plain(CONTENT.name)}, ${ui.page}`;
  document.querySelectorAll("[data-ui]").forEach((n) => { n.textContent = ui[n.dataset.ui]; });

  // Имя слева от куба, фамилия справа; длинная фамилия уменьшает размер букв
  const words = plain(CONTENT.name).split(" ");
  const parts = [words[0], words.slice(1).join(" ")];
  const blank = t(CONTENT.name).startsWith("[");
  $("name").replaceChildren(...parts.flatMap((p, i) => [el("span", i ? "last" : "first", blank ? el("mark", "", p) : p), " "]));
  $("hero").style.setProperty("--chars", Math.max(...parts.map((p) => p.length), 6));
  $("lead").replaceChildren(rich(CONTENT.lead));

  $("ai").hidden = !CONTENT.ai.tools.length;
  $("aiText").replaceChildren(rich(CONTENT.ai.text));
  $("tools").replaceChildren(...CONTENT.ai.tools.map((x) => {
    const img = el("img");
    img.src = x.logo;
    img.alt = "";
    return el("li", "", img, x.name);
  }));

  $("learning").hidden = !CONTENT.learning.length;
  $("learningList").replaceChildren(...CONTENT.learning.map((x) => {
    const fill = el("i"), track = el("span", "track", fill);
    fill.style.width = clamp(x.percent, 0, 100) + "%";
    track.setAttribute("aria-hidden", "true"); // процент рядом написан текстом
    const logo = el("span", "logo");
    if (x.logo) {
      const img = el("img");
      img.src = x.logo;
      img.alt = "";
      logo.append(img);
    }
    return el("li", "", el("span", "skill", logo, el("span", "", rich(x.name))), track, el("span", "percent", x.percent + "%"));
  }));

  for (const [key, list] of [["projects", "projectList"], ["uniProjects", "uniProjectList"]]) {
    $(key).hidden = !CONTENT[key].length;
    $(list).replaceChildren(...CONTENT[key].map((p, i) => {
      const d = el("details", "",
        el("summary", "", el("span", "num", String(i + 1).padStart(2, "0")), el("h3", "", rich(p.title)), el("span", "sign")),
        rows(["problem", "work", "result"].filter((k) => p[k]).map((k) => [ui[k], rich(p[k])])));
      const text = el("div", "", d.lastChild);
      if (p.link) {
        const a = link(p.link, ui.open);
        a.classList.add("button");
        text.append(a);
      }
      if (p.request) {
        const mail = (s) => encodeURIComponent(s.replace(/\n/g, "\r\n"));
        const a = link(`mailto:${p.request}?subject=${mail(plain(p.title))}&body=${mail(ui.requestMail)}`, ui.request);
        a.classList.add("button");
        text.append(a);
      }
      const box = el("div", "case", text);
      if (p.image) {
        const img = el("img");
        img.src = p.image;
        img.alt = plain(p.title);
        if (p.screenshot) box.classList.add("wide");
        box.append(img);
      }
      d.append(box);
      d.open = i === 0;
      return d;
    }));
  }

  $("about").hidden = !CONTENT.about.length;
  $("about").style.setProperty("--count", CONTENT.about.length);
  $("phrases").replaceChildren(...CONTENT.about.map((p) => el("p", "", rich(p))));
  $("steps").replaceChildren(...CONTENT.about.map(() => el("span", "", el("i"))));
  phrase = -1;

  const wins = WINDOWS.filter(available);
  $("windows").replaceChildren(...wins.map(buildWindow));
  $("icons").replaceChildren(...wins.map(buildIcon));
  wins.forEach(applyWindow);

  $("byte").setAttribute("aria-label", ui.byte.label);
  $("bubble").hidden = true;

  $("nav").replaceChildren();
  for (const k of ["projects", "about", "education", "goals", "contacts"]) {
    if (!CONTENT[k].length) continue;
    const a = el("a", "", ui[k + "Nav"] ?? ui[k]);
    const isWindow = WINDOWS.includes(k);
    a.href = isWindow ? "#desktop" : "#" + k;
    if (isWindow) a.addEventListener("click", (e) => { e.preventDefault(); openWindow(k); });
    $("nav").append(a);
  }
  for (const b of $("langs").children) b.setAttribute("aria-pressed", String(b.lang === lang));
  measure();
  seal();
  onScroll();
}

/* ---------- Узор из SHA-256 ---------- */
// Байты хеша задают число лепестков, глубину волны и поворот трёх слоёв.
function rosette(bytes) {
  return [[385, 18], [250, 14], [125, 10]].map(([r, lines], i) => {
    const b = bytes.slice(i * 6, i * 6 + 6);
    const n = 5 + (b[0] % 12), m = n * (2 + (b[1] % 2));
    const depth = r * (0.1 + (b[2] / 255) * 0.08), fine = r * (0.015 + (b[3] / 255) * 0.03);
    const turn = (b[4] / 255) * Math.PI * 2, twist = 1 + (b[5] % 3);
    let d = "";
    for (let k = 0; k < lines; k++) {
      const ph = (k / lines) * Math.PI * 2;
      for (let s = 0; s <= 480; s++) {
        const a = (s / 480) * Math.PI * 2;
        const q = r + depth * Math.cos(n * a + ph + turn) + fine * Math.sin(m * a - twist * ph);
        d += `${s ? "L" : "M"}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`;
      }
    }
    const p = document.createElementNS(SVG, "path");
    p.setAttribute("d", d);
    return p;
  });
}
let run = 0;
async function seal() {
  const id = ++run;
  let bytes = Array.from({ length: 32 }, (_, i) => (i * 73 + 41) % 256);
  if (globalThis.crypto?.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(seed ?? plain(CONTENT.name)));
    if (id !== run) return;
    bytes = [...new Uint8Array(buf)];
    digest = bytes.map((x) => x.toString(16).padStart(2, "0")).join("");
  }
  const paths = rosette(bytes);
  $("mini")?.replaceChildren(...paths.map((p) => p.cloneNode()));
  if ($("digest")) $("digest").textContent = digest;
  $("rosette").replaceChildren(...paths);
}

/* ---------- Куб: задняя грань следит за курсором ---------- */
function wire(mx, my) {
  const W = 329, H = 439, p = 30, x = p - mx * 20, y = p * 4 / 3 - my * 26;
  const w = W - p * 2, h = H - p * 8 / 3;
  // Фото стоит на задней грани и двигается вместе с ней
  $("cube").style.setProperty("--x", x / 330 * 100 + "%");
  $("cube").style.setProperty("--y", y / 440 * 100 + "%");
  let path = $("wire").firstChild;
  if (!path) $("wire").append(path = document.createElementNS(SVG, "path"));
  path.setAttribute("d", `M1 1H${W}V${H}H1ZM${x} ${y}h${w}v${h}h${-w}ZM1 1L${x} ${y}M${W} 1L${x + w} ${y}M${W} ${H}L${x + w} ${y + h}M1 ${H}L${x} ${y + h}`);
}

/* ---------- Символы хеша вокруг куба ---------- */
const mouse = { x: -999, y: -999 };
const dust = Array.from({ length: 190 }, (_, i) => ({ a: i * 2.39996, r: (i + 0.5) / 190, i }));
function fit(c) {
  const k = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight;
  if (c.width !== Math.round(w * k) || c.height !== Math.round(h * k)) {
    c.width = Math.round(w * k);
    c.height = Math.round(h * k);
  }
  const g = c.getContext("2d");
  g.setTransform(k, 0, 0, k, 0, 0);
  g.clearRect(0, 0, w, h);
  return [g, w, h];
}
// Символы не рисуются поверх текста, куба и кнопки
let clear = [];
function measure() {
  const o = $("hero").getBoundingClientRect();
  clear = [...document.querySelectorAll("#lead, #name span, #cube, #contactMe")].map((n) => {
    const r = n.getBoundingClientRect();
    return [r.left - o.left - 16, r.top - o.top - 8, r.right - o.left + 8, r.bottom - o.top + 18];
  });
}
function drawDust(time) {
  const [g, w, h] = fit($("dust"));
  g.fillStyle = "#1f3bff";
  g.font = '11px "JetBrains Mono", monospace';
  for (const p of dust) {
    const r = (p.r + time * 0.000012) % 1;
    let x = w / 2 + Math.cos(p.a) * Math.sqrt(r) * w * 0.55;
    let y = h / 2 + Math.sin(p.a) * Math.sqrt(r) * h * 0.62;
    const dx = x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy) || 1;
    if (d < 120) { x += (dx / d) * (120 - d) * 0.5; y += (dy / d) * (120 - d) * 0.5; }
    if (clear.some(([l, t0, r1, b]) => x > l && x < r1 && y > t0 && y < b)) continue;
    g.globalAlpha = 0.5 * Math.sin(Math.PI * r);
    g.fillText(digest[p.i % digest.length], x, y);
  }
}

/* ---------- Замок из точек собирается при прокрутке ---------- */
const STEP = 9;
const lockDots = (() => {
  const c = document.createElement("canvas");
  c.width = 420; c.height = 540;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.lineWidth = 52;
  g.beginPath(); g.moveTo(95, 270); g.lineTo(95, 155); g.arc(210, 155, 115, Math.PI, 0); g.lineTo(325, 270); g.stroke();
  g.beginPath(); g.roundRect(20, 240, 380, 290, 26); g.fill();
  g.globalCompositeOperation = "destination-out";
  g.beginPath(); g.arc(210, 360, 38, 0, 7); g.fill();
  g.fillRect(194, 370, 32, 90);
  const px = g.getImageData(0, 0, 420, 540).data, out = [];
  for (let y = 4; y < 540; y += STEP) for (let x = 4; x < 420; x += STEP) {
    if (px[(y * 420 + x) * 4 + 3] < 128) continue;
    const n = out.length, rnd = (k) => Math.abs(Math.sin(n * 12.9898 + k * 78.233) * 43758.5453) % 1;
    out.push({ x, y, sx: rnd(1), sy: rnd(2), wait: rnd(3) * 0.45, size: 2.4 + 4.4 * clamp((x / 420 + y / 540) / 2 + rnd(4) * 0.25) });
  }
  return out;
})();
function drawLock(p) {
  const [g, w, h] = fit($("lock"));
  const small = w < 900;
  const k = small ? Math.min(w * 0.6 / 420, h * 0.42 / 540) : Math.min(w * 0.34 / 420, h * 0.68 / 540);
  const ox = small ? (w - 420 * k) / 2 : w * 0.6, oy = small ? h * 0.13 : (h - 540 * k) / 2 + 20;
  g.fillStyle = "#fff";
  for (const d of lockDots) {
    const u = clamp((p - d.wait) / 0.55), e = 1 - (1 - u) ** 3;
    const x = d.sx * w + (ox + d.x * k - d.sx * w) * e, y = d.sy * h + (oy + d.y * k - d.sy * h) * e;
    const s = d.size * k * (0.5 + 0.5 * e);
    g.globalAlpha = 0.3 + 0.6 * e;
    g.fillRect(x - s / 2, y - s / 2, s, s);
  }
}

// Фраза «расшифровывается», когда до неё долистали
let phrase = -1, scramble = 0;
function decrypt(node) {
  cancelAnimationFrame(scramble);
  document.querySelectorAll("#phrases p").forEach((p) => p.restore?.());
  if (calm.matches) return;
  const walk = document.createTreeWalker(node, NodeFilter.SHOW_TEXT), texts = [];
  while (walk.nextNode()) texts.push([walk.currentNode, walk.currentNode.data]);
  node.restore = () => texts.forEach(([n, s]) => { n.data = s; });
  const total = texts.reduce((n, [, s]) => n + s.length, 0), start = performance.now();
  const tick = (now) => {
    const done = ((now - start) / 700) * total;
    let i = 0;
    for (const [n, s] of texts) {
      n.data = [...s].map((c) => (i++ < done || c === " " ? c : digest[(i * 7 + Math.floor(now / 50)) % digest.length])).join("");
    }
    if (done < total) scramble = requestAnimationFrame(tick);
  };
  scramble = requestAnimationFrame(tick);
}

function onScroll() {
  const box = $("about").getBoundingClientRect(), vh = innerHeight;
  $("top").classList.toggle("on-blue", box.top <= 40 && box.bottom > 40);
  if ($("about").hidden || box.top > vh || box.bottom < 0) return;
  if (calm.matches) return drawLock(1);
  const p = clamp(-box.top / Math.max(1, box.height - vh));
  drawLock(clamp((vh * 0.5 - box.top) / (box.height - vh * 0.9)));
  const n = CONTENT.about.length, now = Math.min(n - 1, Math.floor(p * n));
  [...$("steps").children].forEach((s, i) => { s.firstChild.style.transform = `scaleX(${clamp(p * n - i)})`; });
  if (now !== phrase && box.top < vh * 0.4) {
    phrase = now;
    [...$("phrases").children].forEach((x, i) => x.classList.toggle("on", i === now));
    decrypt($("phrases").children[now]);
  }
}

/* ---------- Обои: свой пейзаж с дизерингом ---------- */
function drawWall() {
  const c = $("wall"), g = c.getContext("2d"), { width: W, height: H } = c, img = g.createImageData(W, H);
  const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const sky = [[31, 59, 255], [84, 124, 255], [150, 186, 255], [226, 236, 255]];
  const land = [[126, 206, 92], [74, 170, 78], [32, 122, 72], [16, 78, 62]];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const near = 128 + 14 * Math.sin(x / 62 + 0.6), far = 112 + 13 * Math.sin(x / 41 + 2.4);
    let v, set = land;
    if (y > near) v = 0.2 + ((y - near) / 60) * 2.6;
    else if (y > far) v = 1 + ((y - far) / 30) * 1.6;
    else {
      set = sky;
      const cloud = Math.sin(x / 23 + Math.sin(y / 9) * 1.4) + Math.sin(x / 47 - y / 13) + Math.sin(y / 11 + 1);
      v = (y / 112) * 2.3 + Math.max(0, cloud - 1.1) * 1.5;
    }
    const q = clamp(Math.floor(v + (bayer[(y % 4) * 4 + (x % 4)] + 0.5) / 16), 0, 3);
    img.data.set([...set[q], 255], (y * W + x) * 4);
  }
  g.putImageData(img, 0, 0);
}

/* ---------- Котик BYTE живёт на рабочем столе ---------- */
const cat = { x: null, mood: "idle", timer: 0, clicks: [], met: false, awake: false };
function say(key) {
  $("bubble").hidden = !key;
  if (key) $("bubble").textContent = UI[lang].byte[key];
}
function setMood(mood, phrase, ms) {
  cat.mood = mood;
  $("byte").dataset.mood = mood;
  say(phrase);
  clearTimeout(cat.timer);
  if (cat.awake) cat.timer = setTimeout(nextMood, ms);
}
const roomFor = () => Math.max(0, $("desktop").clientWidth - $("byte").offsetWidth - 48);
function place(x, seconds = 0) {
  cat.x = x;
  $("byte").style.transition = seconds ? `transform ${seconds}s linear` : "none";
  $("byte").style.transform = `translateX(${x}px)`;
}
function halt() { // остановиться там, где котик сейчас
  place(new DOMMatrix(getComputedStyle($("byte")).transform).m41);
}
function walk(to, phrase) {
  const seconds = Math.max(0.6, Math.abs(to - cat.x) / 75);
  $("byte").classList.toggle("left", to < cat.x);
  place(to, seconds);
  setMood("walk", phrase, seconds * 1000);
}
function nextMood() {
  if (calm.matches) return setMood("idle", null, 60000);
  const dice = Math.random();
  if (cat.mood !== "walk") walk(Math.random() * roomFor());
  else if (dice < 0.35) setMood("eat", "eat", 5000);
  else if (dice < 0.7) setMood("code", "code", 6000);
  else setMood("sleep", "sleep", 9000);
}
function hearts() {
  for (let i = 0; i < 3; i++) {
    const h = el("span", "heart", "♥");
    h.style.left = 25 + i * 25 + "%";
    h.style.animationDelay = i * 0.12 + "s";
    h.addEventListener("animationend", () => h.remove());
    $("byte").append(h);
  }
}
function pet(phrase) {
  setMood("happy", phrase, 2200);
  if (!calm.matches) hearts();
}
// Как в программе: правая кнопка гладит и мирит
$("byte").addEventListener("contextmenu", (e) => {
  e.preventDefault();
  cat.clicks = [];
  halt();
  pet("pet");
});
$("byte").addEventListener("click", () => {
  const now = Date.now(), slept = cat.mood === "sleep";
  if (cat.mood === "sulk") return;
  cat.clicks = [...cat.clicks.filter((t0) => now - t0 < 1200), now];
  halt();
  if (cat.clicks.length >= 3) { // слишком много кликов: обижается
    cat.clicks = [];
    return setMood("sulk", "sulk", 4000);
  }
  pet(slept ? "wake" : "pet");
});
new IntersectionObserver(([e]) => {
  cat.awake = e.isIntersecting;
  if (cat.x === null) place(roomFor() * 0.72);
  if (!cat.awake) { clearTimeout(cat.timer); halt(); setMood("idle"); return; }
  setMood("idle", cat.met ? null : "hello", 4000);
  cat.met = true;
}, { threshold: 0.2 }).observe($("byte"));

/* ---------- Запуск ---------- */
for (const [code, label] of Object.entries(LANGS)) {
  const b = el("button", "", code.toUpperCase());
  b.type = "button";
  b.lang = code;
  b.setAttribute("aria-label", label);
  b.addEventListener("click", () => {
    lang = code;
    try { localStorage.setItem("lang", code); } catch { /* хранилище недоступно */ }
    render();
  });
  $("langs").append(b);
}
if (CONTENT.photo) {
  const img = el("img");
  img.src = CONTENT.photo;
  img.alt = "";
  $("cube").append(img);
  $("cube").classList.add("has-photo");
}
$("contactMe").addEventListener("click", (e) => { e.preventDefault(); openWindow("contacts"); });
$("hero").addEventListener("pointermove", (e) => {
  const b = $("hero").getBoundingClientRect();
  mouse.x = e.clientX - b.left;
  mouse.y = e.clientY - b.top;
  if (!calm.matches) wire((mouse.x / b.width) * 2 - 1, (mouse.y / b.height) * 2 - 1);
});
$("hero").addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; wire(0, 0); });

let saved = null;
try { saved = localStorage.getItem("lang"); } catch { /* хранилище недоступно */ }
lang = [saved, ...navigator.languages.map((l) => l.slice(0, 2))].find((l) => l && Object.hasOwn(LANGS, l)) || "ru";

wire(0, 0);
drawWall();
render();
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", () => {
  for (const k of WINDOWS) { state[k].pos = null; applyWindow(k); }
  if (cat.x !== null) { halt(); place(Math.min(cat.x, roomFor())); }
  measure();
  drawDust(0);
  onScroll();
});
document.fonts.ready.then(measure);

let heroVisible = true;
function loop(time) {
  if (!heroVisible || calm.matches) return;
  drawDust(time);
  requestAnimationFrame(loop);
}
drawDust(0);
new IntersectionObserver(([e]) => {
  heroVisible = e.isIntersecting;
  if (heroVisible) requestAnimationFrame(loop);
}).observe($("hero"));
