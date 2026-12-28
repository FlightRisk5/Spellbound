// Parent progress report. Reads the save from this browser, or from a pasted save code.
import { WORDS, PAT, setGrade, BANKS } from './data/words.js';
import { SPECIES } from './data/creatures.js';
import { SOUVENIRS, useItems } from './data/items.js';

const KEY = 'spellbound-olympus-v1';
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pct = (a, b) => (b ? Math.round(a / b * 100) : null);
const dkey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const short = k => `${MONTHS.at(+k.slice(5, 7) - 1)} ${+k.slice(8)}`;

function decode(code) { return JSON.parse(decodeURIComponent(escape(atob(code.trim())))); }
// Spellbound players saved in this browser (Princess Spell Quest has its own Grown-ups' corner).
function players() {
  let list = []; try { list = JSON.parse(localStorage.getItem('spellbound-profiles') || '[]').filter(p => p.game === 'olympus' || p.game === 'princess'); } catch (e) {}
  return list.map(p => { try { const raw = localStorage.getItem(`${KEY}:${p.id}`) || null; return raw ? { ...p, save: JSON.parse(raw) } : null; } catch (e) { return null; } }).filter(Boolean);
}
let current = null;
function fromBrowser() {
  const ps = players(), want = new URLSearchParams(location.search).get('p');
  if (ps.length) { const p = ps.find(p => p.id === want) || ps[0]; current = p.id; return p.save; }
  try { const raw = localStorage.getItem(KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
}

// Sum the daily records for the n days ending `end` days ago (0 = today).
function windowStats(days, n, end) {
  const t = { a: 0, ok: 0, near: 0, miss: 0, hint: 0, ch: 0, ms: 0, min: 0, active: 0 };
  for (let i = end; i < end + n; i++) {
    const d = new Date(); d.setDate(d.getDate() - i); const r = days[dkey(d)];
    if (r) { for (const k in t) if (k in r) t[k] += r[k]; if (r.a || r.min) t.active++; }
  }
  return t;
}
const lps = t => (t.ms ? t.ch / (t.ms / 1000) : null);

function delta(now, before, unit, digits = 0) {
  if (now == null || before == null) return '<span class="d">No earlier week to compare yet</span>';
  const diff = now - before; if (Math.abs(diff) < (digits ? 0.05 : 0.5)) return '<span class="d">Same as the week before</span>';
  return `<span class="d ${diff > 0 ? 'up' : 'down'}">${diff > 0 ? '▲' : '▼'} ${Math.abs(diff).toFixed(digits)}${unit} vs the week before</span>`;
}

// Line chart of one value per active day. rows: [{k, v}], drawn at real pixel size.
function lineChart(el, rows, { max, fmt, color }) {
  const draw = () => {
    const W = el.clientWidth, H = el.clientHeight, L = 44, R = 12, T = 12, B = 28;
    if (!rows.length) { el.innerHTML = `<svg><text x="${L}" y="${H / 2}" fill="#6a5f7a" font-size="14">Not enough days yet. Check back after a few play sessions.</text></svg>`; return; }
    const top = max || Math.max(...rows.map(r => r.v)) * 1.2 || 1;
    const X = i => L + (rows.length === 1 ? (W - L - R) / 2 : i * (W - L - R) / (rows.length - 1));
    const Y = v => T + (1 - v / top) * (H - T - B);
    const ticks = [0, top / 2, top];
    const every = Math.ceil(rows.length / Math.max(2, Math.floor((W - L) / 70)));
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img">
      ${ticks.map(t => `<line x1="${L}" x2="${W - R}" y1="${Y(t)}" y2="${Y(t)}" stroke="#e6e0ee"/><text x="${L - 6}" y="${Y(t) + 4}" text-anchor="end" font-size="12" fill="#6a5f7a">${fmt(t)}</text>`).join('')}
      <polyline fill="none" stroke="${color}" stroke-width="2.5" points="${rows.map((r, i) => `${X(i)},${Y(r.v)}`).join(' ')}"/>
      ${rows.map((r, i) => `<circle cx="${X(i)}" cy="${Y(r.v)}" r="4" fill="${color}"><title>${short(r.k)}: ${fmt(r.v)}</title></circle>`).join('')}
      ${rows.map((r, i) => i % every === 0 || i === rows.length - 1 ? `<text x="${X(i)}" y="${H - 8}" text-anchor="${rows.length > 1 && i === rows.length - 1 ? 'end' : i === 0 && rows.length > 1 ? 'start' : 'middle'}" font-size="12" fill="#6a5f7a">${short(r.k)}</text>` : '').join('')}
    </svg>`;
  };
  new ResizeObserver(draw).observe(el); draw();
}

function render(S) {
  setGrade(S.game === 'princess' ? 0 : (S.grade || 6)); useItems(S.game || 'olympus');
  const st = S.st || {}, days = st.days || {}, words = S.words || {};
  // Older saves only kept typing speed by day; use it where the daily record is missing.
  for (const l of st.log || []) if (!days[l.d]) days[l.d] = { a: l.n, ok: 0, near: 0, miss: 0, hint: 0, ch: 0, ms: 0, min: 0, speedOnly: l.c / l.n };
  const keys = Object.keys(days).sort();
  const wk = windowStats(days, 7, 0), prev = windowStats(days, 7, 7);
  const accNow = pct(wk.ok, wk.a), accPrev = prev.a ? pct(prev.ok, prev.a) : null;
  const spNow = lps(wk), spPrev = prev.ms ? lps(prev) : null;
  const entries = Object.entries(words);
  const mastered = entries.filter(([, r]) => r.b >= 3).map(([w]) => w).sort();
  const totalMin = keys.reduce((a, k) => a + (days[k].min || 0), 0);

  // patterns, weakest first
  const pats = {};
  for (const it of WORDS) { const r = words[it.w]; if (!r || !r.a) continue; const p = pats[it.p] || (pats[it.p] = { a: 0, ok: 0, words: 0 }); p.a += r.a; p.ok += r.ok; p.words++; }
  const patRows = Object.entries(pats).map(([k, p]) => ({ k, ...p, acc: p.ok / p.a })).sort((a, b) => a.acc - b.acc);
  const focus = patRows.filter(p => p.a >= 5 && p.acc < 0.85).slice(0, 2);
  const trouble = entries.filter(([, r]) => (r.x || 0) + (r.n || 0) > 0).map(([w, r]) => ({ w, r, score: (r.x || 0) + (r.n || 0) * 0.5 - r.ok * 0.3 })).sort((a, b) => b.score - a.score).slice(0, 15);
  const tiers = [1, 2, 3, 4, 5].map(t => { const all = WORDS.filter(x => x.t === t); return { t, all: all.length, seen: all.filter(x => words[x.w]?.a).length, solid: all.filter(x => words[x.w]?.b >= 3).length }; });
  const tierName = S.game === 'princess' ? { 1: 'Level 1 (two-letter words)', 2: 'Level 2 (three-letter words, sight words)', 3: 'Level 3 (blends, sh/ch/th, long vowels)', 4: 'Level 4 (longer words)', 5: 'Level 5' } : (S.grade || 6) === 3
    ? { 1: 'Level 1 (2nd-grade review)', 2: 'Level 2 (3rd grade)', 3: 'Level 3 (harder 3rd grade)', 4: 'Level 4 (3rd-grade challenge)', 5: 'Level 5 (4th-grade stretch)' }
    : { 1: 'Level 1 (easier 6th grade)', 2: 'Level 2 (6th grade)', 3: 'Level 3 (harder 6th grade)', 4: 'Level 4 (6th-grade challenge)', 5: 'Level 5 (7th–8th grade stretch)' };
  const ps = players();

  const lead = wk.a
    ? `This week ${esc(S.name)} spelled ${wk.a} words and got ${accNow}% right on the first try${spNow ? `, typing about ${spNow.toFixed(1)} letters per second` : ''}. ${focus.length ? `The best thing to practice next is ${focus.map(f => PAT[f.k].toLowerCase()).join(' and ')}.` : 'No spelling pattern stands out as a weak spot right now.'}`
    : `${esc(S.name)} hasn't played in the last 7 days.`;

  app.innerHTML = `
    ${ps.length > 1 ? `<div class="bar noprint" style="margin:0 0 14px"><span class="note">Player:</span>${ps.map(p => `<button class="${p.id === current ? 'primary' : ''}" data-player="${p.id}">${esc(p.name)}</button>`).join('')}</div>` : ''}
    <h1>${esc(S.name)}'s progress report</h1>
    <p class="sub">${S.game === 'princess' ? 'Princess Spell Quest' : 'Spellbound: Legends of Olympus'} · ${BANKS[S.game === 'princess' ? 0 : (S.grade || 6)].label} words · as of ${new Date().toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}${S.started ? ` · playing since ${short(S.started)}` : ''}</p>
    <p class="lead">${lead}</p>
    <div class="kpis">
      <div class="kpi"><b>${accNow ?? '–'}${accNow != null ? '%' : ''}</b>right on first try, last 7 days ${delta(accNow, accPrev, ' points')}</div>
      <div class="kpi"><b>${spNow ? spNow.toFixed(1) : '–'}</b>letters per second, last 7 days ${delta(spNow, spPrev, '', 1)}</div>
      <div class="kpi"><b>${mastered.length}</b>words mastered <span class="d">spelled right 3+ times in a row without hints</span></div>
      <div class="kpi"><b>${wk.min}</b>minutes played, last 7 days <span class="d">${totalMin} minutes in all</span></div>
    </div>

    ${focus.length || trouble.length ? `<h2>What to practice next</h2><div class="focus"><ul>
      ${focus.map(f => `<li><b>${esc(PAT[f.k])}</b>: ${Math.round(f.acc * 100)}% right over ${f.a} tries.</li>`).join('')}
      ${trouble.length ? `<li>Words to review together: ${trouble.slice(0, 6).map(t => `<b>${esc(t.w)}</b>`).join(', ')}.</li>` : ''}
      <li class="note">The game already brings these back more often. Saying them aloud and writing them by hand away from the screen helps too.</li></ul></div>` : ''}

    <h2>Accuracy by day</h2><p class="note">Percent of words spelled right on the first try. Near misses (one letter off) and words spelled with a hint are not counted as right.</p>
    <div class="fig" id="acc"></div>
    <h2>Typing speed by day</h2><p class="note">Letters per second on correctly spelled words, measured from the first keystroke. About ${spNow ? Math.round(spNow * 12) : '–'} words per minute this week.</p>
    <div class="fig" id="spd"></div>

    <h2>Spelling patterns</h2><p class="note">Weakest first. Patterns with fewer than 5 tries may not be reliable yet.</p>
    ${patRows.length ? `<table><thead><tr><th>Pattern</th><th class="n">Words seen</th><th class="n">Tries</th><th>Right on first try</th></tr></thead><tbody>
      ${patRows.map(p => `<tr><td>${esc(PAT[p.k])}</td><td class="n">${p.words}</td><td class="n">${p.a}</td><td><div style="display:flex;gap:8px;align-items:center"><div class="meter" style="flex:1"><i style="width:${Math.round(p.acc * 100)}%"></i></div><span style="width:3em;text-align:right">${Math.round(p.acc * 100)}%</span></div></td></tr>`).join('')}</tbody></table>` : '<p class="note">No words practiced yet.</p>'}

    <div class="two">
      <div><h2>Trouble words</h2>${trouble.length ? `<table><thead><tr><th>Word</th><th>Recent tries</th><th class="n">Right / tries</th></tr></thead><tbody>
        ${trouble.map(t => `<tr><td><b>${esc(t.w)}</b></td><td>${(t.r.m || []).map(esc).join(', ') || '–'}</td><td class="n">${t.r.ok} / ${t.r.a}</td></tr>`).join('')}</tbody></table>` : '<p class="note">Nothing missed yet.</p>'}</div>
      <div><h2>Word levels</h2><table><thead><tr><th>Level</th><th class="n">Seen</th><th class="n">Mastered</th></tr></thead><tbody>
        ${tiers.map(t => `<tr><td>${tierName[t.t]}</td><td class="n">${t.seen} of ${t.all}</td><td class="n">${t.solid}</td></tr>`).join('')}</tbody></table></div>
    </div>

    <h2>Mastered words (${mastered.length})</h2>${mastered.length ? `<div class="chips">${mastered.map(w => `<span>${esc(w)}</span>`).join('')}</div>` : '<p class="note">None yet. A word counts as mastered after 3 correct spellings in a row without a hint.</p>'}

    <h2>In the game</h2>
    <table><tbody>
      <tr><td>${S.game === 'princess' ? 'Crown jewels' : 'Laurels earned'}</td><td class="n">${(S.laurels || []).length ? S.laurels.map(esc).join(', ') : 'None yet'}</td></tr>
      <tr><td>${S.game === 'princess' ? 'Friends made' : 'Creatures caught'}</td><td class="n">${Object.keys(S.caught || {}).length} of ${Object.values(SPECIES).filter(sp => sp.game === (S.game || 'olympus') && sp.catch > 0).length}</td></tr>
      <tr><td>Souvenirs collected</td><td class="n">${(S.souvenirs || []).length} of ${Object.keys(SOUVENIRS).length}</td></tr>
      <tr><td>Best streak of correct words</td><td class="n">${st.best || 0}</td></tr>
      <tr><td>Hints used (Owl's Eye) · second tries (Muse's Quill)</td><td class="n">${st.hints || 0} · ${st.retries || 0}</td></tr>
      <tr><td>Words attempted in all</td><td class="n">${st.att || 0}, ${pct(st.ok, st.att) ?? 0}% right first try</td></tr>
    </tbody></table>

    <div class="bar noprint"><button class="primary" id="print">Print or save as PDF</button><button id="other">View a different save</button></div>
    <div id="paste" class="noprint" hidden><p class="note">In the game, open Grown-ups' corner, copy the save code, and paste it here.</p><textarea id="code" rows="3"></textarea><div class="bar"><button class="primary" id="load">Show report</button><span class="note" id="err"></span></div></div>`;

  const accRows = keys.filter(k => days[k].a && !days[k].speedOnly).map(k => ({ k, v: days[k].ok / days[k].a * 100 })).slice(-30);
  const spdRows = keys.map(k => ({ k, v: days[k].ms ? days[k].ch / (days[k].ms / 1000) : days[k].speedOnly })).filter(r => r.v).slice(-30);
  lineChart(document.getElementById('acc'), accRows, { max: 100, fmt: v => `${Math.round(v)}%`, color: '#6b3fb0' });
  lineChart(document.getElementById('spd'), spdRows, { fmt: v => v.toFixed(1), color: '#1f8a5b' });
  document.getElementById('print').onclick = () => window.print();
  document.querySelectorAll('[data-player]').forEach(b => b.onclick = () => { const p = ps.find(x => x.id === b.dataset.player); current = p.id; history.replaceState(null, '', `?p=${p.id}`); render(p.save); window.scrollTo(0, 0); });
  document.getElementById('other').onclick = () => { document.getElementById('paste').hidden = false; document.getElementById('code').focus(); };
  bindPaste();
}

function bindPaste() {
  const btn = document.getElementById('load'); if (!btn) return;
  btn.onclick = () => { try { current = null; render(decode(document.getElementById('code').value)); } catch (e) { document.getElementById('err').textContent = 'That code did not work. Make sure you copied all of it.'; } };
}

const saved = fromBrowser();
if (saved) render(saved);
else {
  app.innerHTML = `<h1>Spellbound progress report</h1><div class="empty"><p>No saved game was found in this browser.</p>
    <p>If the game is played on a different computer, open the game there, go to Grown-ups' corner, click <b>Copy save code</b>, and paste the code below.</p>
    <textarea id="code" rows="4"></textarea><div class="bar"><button class="primary" id="load">Show report</button><span class="note" id="err"></span></div></div>`;
  bindPaste();
}
