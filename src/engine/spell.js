// Adaptive spelling engine: picks words, grades answers, tracks progress.
import { WORDS, LINES, PAT } from '../data/words.js';
import { S, today } from './state.js';

const INT = [0, 2, 5, 12, 30, 70];   // turns before a word comes back, by mastery box
let recent = [], lastRes = [];

export const norm = s => s.trim().toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, ' ');
export function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
// Which letters of the target were wrong or missing (for the gold highlight).
export function marks(t, a) {
  t = t.toLowerCase(); const n = t.length, m = a.length;
  const d = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i ? (j ? 0 : i) : j)));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (t[i - 1] === a[j - 1] ? 0 : 1));
  const bad = Array(n).fill(false); let i = n, j = m;
  while (i > 0 || j > 0) {
    if (i && j && d[i][j] === d[i - 1][j - 1] + (t[i - 1] === a[j - 1] ? 0 : 1)) { if (t[i - 1] !== a[j - 1]) bad[i - 1] = true; i--; j--; }
    else if (i && d[i][j] === d[i - 1][j] + 1) { bad[i - 1] = true; i--; }
    else { bad[Math.min(i, n - 1)] = true; if (i) bad[i - 1] = true; j--; }
  }
  return bad;
}

function rec(w) { return S.words[w] || (S.words[w] = { b: 0, a: 0, ok: 0, x: 0, n: 0, l: -99, m: [] }); }
export function patStats() {
  const o = {};
  for (const it of WORDS) { const r = S.words[it.w]; if (!r || !r.a) continue; const p = o[it.p] || (o[it.p] = { a: 0, ok: 0, x: 0 }); p.a += r.a; p.ok += r.ok; p.x += r.x + r.n * 0.5; }
  return o;
}
// Mix in easier words while he is struggling.
function ease(tiers) { const acc = lastRes.length >= 5 ? lastRes.filter(Boolean).length / lastRes.length : 1; const lo = Math.min(...tiers); return acc < 0.5 && lo > 1 ? [lo - 1, ...tiers] : tiers; }

// focus: a spelling pattern to favour (trial halls); about 60% of words follow it.
export function pickWord(tiers, focus) {
  tiers = ease(tiers);
  let pool = WORDS.filter(x => tiers.includes(x.t) && !recent.includes(x.w));
  if (focus && Math.random() < 0.6) { const f = WORDS.filter(x => x.p === focus && x.t <= Math.max(...tiers) + 1 && !recent.includes(x.w)); if (f.length) pool = f; }
  if (!pool.length) pool = WORDS.filter(x => tiers.includes(x.t));
  const ps = patStats(); let tot = 0;
  const sc = pool.map(x => {
    const r = S.words[x.w]; let s;
    if (!r || !r.a) s = 1; else s = S.turn - r.l >= INT[r.b] ? 1.4 + (5 - r.b) * 0.5 : 0.12;
    const p = ps[x.p]; s *= 1 + 2 * (p ? (p.x + 0.5) / (p.a + 3) : 0.17); tot += s; return s;
  });
  let k = Math.random() * tot, it = pool[pool.length - 1];
  for (let i = 0; i < pool.length; i++) { k -= sc[i]; if (k <= 0) { it = pool[i]; break; } }
  recent.unshift(it.w); recent = recent.slice(0, 10); return it;
}
export function pickLine(tier) { const pool = LINES.filter(l => l.t <= tier); return pool[Math.floor(Math.random() * pool.length)]; }

// Grade a typed answer: 'ok', 'near' (one or two letters off) or 'miss'.
export function grade(target, typed) {
  const t = target.toLowerCase(), a = norm(typed);
  if (a === t) return 'ok';
  const d = lev(a, t);
  return t.length >= 4 && d <= (t.length >= 8 ? 2 : 1) ? 'near' : 'miss';
}
// hinted: the word was spelled with a hint (Owl's Eye). It counts as correct but does not build mastery.
export function record(word, res, typed, hinted) {
  const r = rec(word); r.a++;
  const day = today(); day.a++; day[res === 'ok' ? 'ok' : res]++; if (hinted) { day.hint++; S.st.hints++; }
  if (res === 'ok') { S.st.streak++; S.st.best = Math.max(S.st.best, S.st.streak); } else S.st.streak = 0;
  if (res === 'ok') { r.ok++; if (!hinted) r.b = Math.min(5, r.b + 1); }
  else { if (res === 'near') { r.n++; r.b = Math.max(0, r.b - 1); } else { r.x++; r.b = 0; } r.m.unshift(typed); r.m = r.m.slice(0, 3); }
  r.l = S.turn; S.turn++;
  S.st.att++; if (res === 'ok') S.st.ok++;
  day.mastered = Object.values(S.words).filter(x => x.b >= 3).length;
  lastRes.unshift(res === 'ok'); lastRes = lastRes.slice(0, 8);
}
// Typing speed: letters per second on correct answers. Critical hit = beating his own recent average.
// easy: Runner's Sandals make a swift hit count at 95% of his average instead of 110%.
export function speedCheck(len, ms, easy) {
  ms = Math.max(ms, len * 80, 300);   // cap at 12.5 letters/sec so a paste or a glitch can't skew the numbers
  const cps = len / (ms / 1000); const h = S.st.cps;
  const td = today(); td.ch += len; td.ms += ms;
  const avg = h.length >= 3 ? h.reduce((a, b) => a + b, 0) / h.length : null;
  h.push(+cps.toFixed(2)); if (h.length > 15) h.shift();
  const day = new Date().toISOString().slice(0, 10); const log = S.st.log; const last = log.at(-1);
  if (last && last.d === day) { last.n++; last.c += cps; } else { log.push({ d: day, n: 1, c: cps }); if (log.length > 60) log.shift(); }
  return { cps, crit: avg != null && cps >= avg * (easy ? 0.95 : 1.1), avg };
}
export { PAT };
