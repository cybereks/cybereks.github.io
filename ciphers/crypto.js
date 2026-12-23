"use strict";
/* Вся математика мастерской. Работает в браузере, ничего не отправляет. */

/* ---------- Шифр Цезаря ---------- */
const LATIN = "abcdefghijklmnopqrstuvwxyz";
const CYRILLIC = "абвгдеёжзийклмнопрстуфхцчшщъыьэюя";

function caesar(text, shift) {
  return [...text].map((ch) => {
    const low = ch.toLowerCase();
    const abc = [LATIN, CYRILLIC].find((a) => a.includes(low));
    if (!abc) return ch; // пробелы, цифры и знаки не меняются
    const n = abc.length;
    const out = abc[(((abc.indexOf(low) + shift) % n) + n) % n];
    return ch === low ? out : out.toUpperCase();
  }).join("");
}
// Алфавит, букв которого в тексте больше
function alphabetOf(text, fallback) {
  const count = (abc) => [...text.toLowerCase()].filter((c) => abc.includes(c)).length;
  const c = count(CYRILLIC), l = count(LATIN);
  return c === l ? fallback : c > l ? CYRILLIC : LATIN;
}

/* ---------- AES-256-GCM, ключ из пароля через PBKDF2 ---------- */
const ROUNDS = 600000;
const toBase64 = (bytes) => btoa(String.fromCharCode(...bytes));
const fromBase64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function aesKey(password, salt) {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations: ROUNDS }, base,
    { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
// Результат: соль (16 байт) + вектор (12 байт) + шифротекст с проверочной меткой
async function aesEncrypt(text, password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await aesKey(password, salt), new TextEncoder().encode(text));
  return toBase64(new Uint8Array([...salt, ...iv, ...new Uint8Array(data)]));
}
async function aesDecrypt(packed, password) {
  const all = fromBase64(packed);
  const key = await aesKey(password, all.slice(0, 16));
  const data = await crypto.subtle.decrypt({ name: "AES-GCM", iv: all.slice(16, 28) }, key, all.slice(28));
  return new TextDecoder().decode(data);
}
// Портит один бит шифротекста
function tamper(packed) {
  const all = fromBase64(packed);
  all[28] ^= 1;
  return toBase64(all);
}

/* ---------- Учебный RSA на маленьких числах ---------- */
const PRIMES = [11, 13, 17, 19, 23, 29, 31];
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function power(base, exp, mod) {
  let r = 1;
  base %= mod;
  while (exp) {
    if (exp & 1) r = (r * base) % mod;
    base = (base * base) % mod;
    exp >>= 1;
  }
  return r;
}
function rsaKeys(p, q) {
  const n = p * q, phi = (p - 1) * (q - 1);
  for (let e = 3; e < phi; e += 2) {
    if (gcd(e, phi) !== 1) continue;
    let d = 1;
    while ((d * e) % phi !== 1) d++;
    if (d !== e) return { n, phi, e, d };
  }
}
// Перебирает делители, как это сделал бы взломщик
function factor(n) {
  for (let i = 2, tries = 1; i * i <= n; i++, tries++) if (n % i === 0) return { p: i, q: n / i, tries };
}
