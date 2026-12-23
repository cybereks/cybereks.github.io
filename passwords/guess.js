"use strict";
/* Сколько попыток нужно, чтобы подобрать пароль. Это оценка: программа ищет в пароле
   знакомые куски (слова, даты, ряды клавиш) и выбирает самый дешёвый для взломщика разбор. */

// Частые пароли и слова, от самых популярных
const COMMON = ("123456 password 12345678 qwerty 123456789 12345 1234 111111 1234567 dragon 123123 abc123 football monkey letmein shadow master " +
  "666666 qwertyuiop 123321 mustang 1234567890 michael 654321 superman 1qaz2wsx 7777777 qwerty123 1q2w3e4r 000000 admin welcome iloveyou " +
  "sunshine princess login hello freedom whatever starwars computer batman killer soccer hockey secret summer winter love angel tiger flower " +
  "пароль привет любовь йцукен солнце ghbdtn gfhjkm parol privet lubov solnce zaq12wsx qazwsx 1q2w3e " +
  "salom toshkent tashkent uzbekistan ozbekiston samarqand samarkand buxoro sevgi onajon malika madina sardor jasur dilshod aziz marina natasha " +
  "андрей наташа марина алексей spartak спартак москва moscow pokemon minecraft").split(" ");
const RANK = new Map(COMMON.map((w, i) => [w, i + 1]));
const ROWS = ["1234567890", "qwertyuiop", "asdfghjkl", "zxcvbnm", "йцукенгшщзхъ", "фывапролджэ", "ячсмитьбю", "abcdefghijklmnopqrstuvwxyz", "абвгдеёжзийклмнопрстуфхцчшщъыьэюя"];
const ALL_ROWS = ROWS.flatMap((r) => [r, [...r].reverse().join("")]);
const WORDS_GUESS = 7776; // размер словаря взломщика, как список Diceware

const CLASSES = [[/\d/, 10], [/[a-z]/, 26], [/[A-Z]/, 26], [/[а-яё]/, 33], [/[А-ЯЁ]/, 33], [/[^\dA-Za-zА-Яа-яЁё]/, 33]];
const cardinality = (s) => CLASSES.reduce((n, [re, c]) => n + (re.test(s) ? c : 0), 0);

function plainForms(s) {
  const map = { 0: "o", 3: "e", 4: "a", 5: "s", 7: "t", "@": "a", $: "s" };
  const base = [...s].map((c) => map[c] ?? c).join("");
  return [base.replace(/[1!]/g, "i"), base.replace(/[1!]/g, "l")];
}
// Похоже ли на слово: есть гласные и нет длинных рядов согласных
function wordLike(s) {
  if (!/^(?:[a-zʻʼ'‘’]{3,10}|[а-яё]{3,10})$/.test(s)) return false;
  const vowels = (s.match(/[aeiouyаеёиоуыэюя]/g) || []).length / s.length;
  return vowels >= 0.25 && vowels <= 0.7 && !/[^aeiouyаеёиоуыэюяʻʼ'‘’]{4}/.test(s);
}
function piece(s, start, end, total) {
  const low = s.toLowerCase(), found = [];
  const caps = s === low ? 1 : /^.[^A-ZА-ЯЁ]*$/.test(s) || s === s.toUpperCase() ? 2 : 2 ** Math.min(s.length, 6);
  if (RANK.has(low)) found.push(["common", RANK.get(low) * caps]);
  else if (/[a-z]/.test(low) && /[^a-z]/.test(low)) {
    const hit = plainForms(low).find((f) => RANK.has(f));
    if (hit) found.push(["common", RANK.get(hit) * caps * 4]);
  }
  if (wordLike(low)) found.push(["word", WORDS_GUESS * caps]);
  if (s.length >= 3 && ALL_ROWS.some((r) => r.includes(low))) found.push(["row", 40 * s.length * caps]);
  if (s.length >= 3 && new Set(low).size === 1) found.push(["repeat", 40 * s.length]);
  if (/^(19\d\d|20[0-3]\d)$/.test(s)) found.push(["year", 140]);
  const d = s.match(/^(\d\d)[.\-/]?(\d\d)(?:[.\-/]?(?:19|20)?\d\d)?$/);
  if (d && +d[1] >= 1 && +d[2] >= 1 && Math.min(d[1], d[2]) <= 12 && Math.max(d[1], d[2]) <= 31) found.push(["date", s.length <= 5 ? 744 : 74400]);
  if (/^[ _.\-]$/.test(s) && start > 0 && end < total) found.push(["gap", 1]);
  if (/^[!?.*]$/.test(s) && start > 0 && end === total) found.push(["end", 5]);
  return found;
}
// Лучший для взломщика разбор: произведение попыток по кускам минимально
function analyse(password) {
  const chars = [...password], n = chars.length, card = cardinality(password);
  const best = [{ log: 0 }];
  for (let end = 1; end <= n; end++) {
    best[end] = { log: best[end - 1].log + Math.log10(card), from: end - 1, kind: card === 10 ? "digits" : "random" };
    for (let start = Math.max(0, end - 32); start < end; start++) {
      const s = chars.slice(start, end).join("");
      if (/^\d+$/.test(s) && (s.length >= 4 || end === n)) {
        const log = best[start].log + s.length;
        if (log < best[end].log) best[end] = { log, from: start, kind: "digits" };
      }
      for (const [kind, guesses] of piece(s, start, end, n)) {
        const log = best[start].log + Math.log10(guesses);
        if (log < best[end].log) best[end] = { log, from: start, kind };
      }
    }
  }
  const parts = [];
  for (let end = n; end > 0; end = best[end].from) {
    const { from, kind } = best[end], text = chars.slice(from, end).join("");
    if (parts[0]?.kind === kind && (kind === "random" || kind === "digits")) parts[0].text = text + parts[0].text;
    else parts.unshift({ text, kind });
  }
  return { log: best[n].log, parts };
}

/* ---------- Скорость атак, попыток в секунду ---------- */
const ATTACKS = [["online", 100 / 3600], ["slow", 1e4], ["fast", 1e10]];
const YEAR = 31557600;
// Работаем с логарифмами, чтобы длинные пароли не выходили за пределы чисел
const secondsLog = (guessesLog, rate) => guessesLog - Math.log10(rate);

/* ---------- Взлом учебных хешей ---------- */
async function sha256(text) {
  const b = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
  return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
}
function* pins() { for (let i = 0; i < 10000; i++) yield String(i).padStart(4, "0"); }
function* wordsAndYears() {
  for (const w of COMMON) {
    yield w;
    for (let y = 1950; y < 2030; y++) yield w + y;
  }
}
function* letters() {
  const abc = "abcdefghijklmnopqrstuvwxyz ";
  for (let len = 1; ; len++) for (let i = 0; i < abc.length ** len; i++) {
    let s = "", x = i;
    for (let k = 0; k < len; k++) { s = abc[x % abc.length] + s; x = Math.floor(x / abc.length); }
    yield s;
  }
}
function* everything() { yield* pins(); yield* wordsAndYears(); yield* letters(); }
// Останавливается, когда нашёл, закончил варианты или вышло время
async function crack(hash, source, limitMs, onProgress) {
  const start = performance.now();
  let tries = 0, last = "";
  for (let batch = []; ;) {
    const next = source.next();
    if (!next.done) batch.push(next.value);
    if (batch.length === 500 || next.done) {
      const hashes = await Promise.all(batch.map(sha256)), hit = hashes.indexOf(hash), ms = performance.now() - start;
      tries += hit < 0 ? batch.length : hit + 1;
      last = batch.at(-1) ?? last;
      if (hit >= 0) return { found: batch[hit], tries, ms };
      if (next.done || ms > limitMs) return { found: null, tries, ms };
      batch = [];
      onProgress(tries, last);
    }
  }
}
