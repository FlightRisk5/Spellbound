// HTML overlays drawn over the game canvas: dialog, choices, menus, shop, grown-ups' screen.
import { S, save, saveCode, loadCode, maxHp, monName, healAll, wipe } from '../engine/state.js';
import { SPECIES, TYPES, xpNeed } from '../data/creatures.js';
import { WORDS, PAT } from '../data/words.js';
import { ITEMS, SOUVENIRS, sellsHere } from '../data/items.js';
import { patStats } from '../engine/spell.js';
import { speak, blip } from '../engine/speech.js';

export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const root = () => document.getElementById('ui');
let busy = 0;
export const isBusy = () => busy > 0;
export function lock() { busy++; }
export function unlock() { busy = Math.max(0, busy - 1); }

function layer(cls, html) { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; root().appendChild(d); return d; }
let keyHandler = null;
document.addEventListener('keydown', e => { if (keyHandler && !e.repeat) keyHandler(e); });
function onKeys(fn) { const prev = keyHandler; const t0 = performance.now(); keyHandler = e => { if (performance.now() - t0 > 120) fn(e); }; return () => { keyHandler = prev; }; }

// ---- dialog: shows lines one at a time; resolves when done
export function say(lines, who) {
  lines = Array.isArray(lines) ? lines : [lines];
  lock();
  return new Promise(res => {
    let i = 0;
    const box = layer('dlg', '');
    const draw = () => { box.innerHTML = `${who ? `<b class="who">${esc(who)}</b>` : ''}<p>${esc(lines[i])}</p><span class="more">${i < lines.length - 1 ? '▼' : '■'}</span>`; blip('talk'); };
    const next = () => { i++; if (i >= lines.length) { off(); box.remove(); unlock(); res(); } else draw(); };
    const off = onKeys(e => { if (e.key === ' ' || e.key === 'Enter' || e.key === 'e' || e.key === 'E') { e.preventDefault(); next(); } });
    box.onclick = next; draw();
  });
}

// ---- choice list; resolves with the chosen index (or -1 if cancelled and cancel allowed)
export function choose(prompt, options, canCancel = true) {
  lock();
  return new Promise(res => {
    let k = 0;
    const box = layer('dlg choice', '');
    const draw = () => {
      box.innerHTML = `<p>${esc(prompt)}</p><div class="opts">${options.map((o, i) => `<button data-i="${i}" class="${i === k ? 'on' : ''}">${esc(o)}</button>`).join('')}</div>`;
      box.querySelectorAll('button').forEach(b => b.onclick = ev => { ev.stopPropagation(); done(+b.dataset.i); });
    };
    const done = i => { off(); box.remove(); unlock(); res(i); };
    const off = onKeys(e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 's' || e.key === 'd') { k = (k + 1) % options.length; draw(); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'w' || e.key === 'a') { k = (k + options.length - 1) % options.length; draw(); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); done(k); }
      else if (e.key === 'Escape' && canCancel) done(-1);
    });
    draw();
  });
}

export function toast(text) { const t = layer('toast', esc(text)); setTimeout(() => t.classList.add('out'), 1600); setTimeout(() => t.remove(), 2200); }

// ---- full-screen panel helper
function panel(title, bodyFn, onClose) {
  lock();
  return new Promise(res => {
    const p = layer('panel', '');
    const close = () => { off(); p.remove(); unlock(); if (onClose) onClose(); res(); };
    const render = () => { p.innerHTML = `<div class="ptop"><h2>${esc(title)}</h2><button class="ghost" data-close>Close (Esc)</button></div><div class="pbody">${bodyFn.html()}</div>`; p.querySelector('[data-close]').onclick = close; bodyFn.bind && bodyFn.bind(p, render, close); };
    const off = onKeys(e => { if (e.key === 'Escape') close(); });
    render();
  });
}

const bar = (v, max, cls = '') => `<div class="bar ${cls}"><i style="width:${Math.max(0, Math.min(100, v / max * 100))}%"></i></div>`;
const typeTag = t => `<span class="tag" style="background:${TYPES[t].color}">${TYPES[t].name}</span>`;

export function partyPanel() {
  return panel('Your team', {
    html: () => S.party.map((m, i) => { const sp = SPECIES[m.sp]; return `<div class="mon"><span class="e">${sp.e}</span><div class="mi"><div><b>${esc(sp.name)}</b> Lv ${m.lvl} ${typeTag(sp.type)}</div>${bar(m.hp, maxHp(m))}<span class="small">HP ${m.hp}/${maxHp(m)} · XP ${m.xp}/${xpNeed(m.lvl)}${i ? '' : ' · Leads into battle'}</span></div><div class="order"><button class="ghost" data-mv="${i}" data-d="-1" aria-label="Move ${esc(sp.name)} up" ${i ? '' : 'disabled'}>▲</button><button class="ghost" data-mv="${i}" data-d="1" aria-label="Move ${esc(sp.name)} down" ${i < S.party.length - 1 ? '' : 'disabled'}>▼</button></div></div>`; }).join('') + `<p class="small">The creature at the top leads into battle.${S.box.length ? ` ${S.box.length} more resting at the shrine.` : ''}</p>`,
    bind: (p, render) => p.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => { const i = +b.dataset.mv, j = i + +b.dataset.d; if (j < 0 || j >= S.party.length) return; [S.party[i], S.party[j]] = [S.party[j], S.party[i]]; save(); render(); const again = p.querySelector(`[data-mv="${j}"][data-d="${b.dataset.d}"]`); if (again && !again.disabled) again.focus(); }),
  });
}
export function bagPanel() {
  return panel('Bag', {
    html: () => {
      const have = Object.keys(ITEMS).filter(k => S.bag[k] > 0);
      const rows = have.map(k => { const it = ITEMS[k]; const usable = it.use !== 'battle'; return `<div class="mon"><span class="e">${it.e}</span><div class="mi"><b>${esc(it.name)} × ${S.bag[k]}</b><span class="small">${esc(it.desc)}${it.use === 'battle' ? ' (Use in battle.)' : ''}</span></div>${usable ? `<button data-use="${k}">Use</button>` : ''}</div>`; }).join('');
      const souv = S.souvenirs.map(k => SOUVENIRS[k]).filter(Boolean);
      return `<p>Drachmas: <b>${S.dr}</b>${S.repel > 0 ? ` · Pan's Pipes: ${S.repel} steps left` : ''}</p>${rows || '<p class="small">Your bag is empty. Visit a market!</p>'}
        ${S.laurels.length ? `<h3>Laurels</h3><p>${S.laurels.map(esc).join(' · ')}</p>` : ''}
        <h3>Souvenirs (${souv.length} of ${Object.keys(SOUVENIRS).length})</h3>${souv.length ? `<div class="journal">${souv.map(v => `<div class="jx"><span class="e">${v.e}</span><b>${esc(v.name)}</b><span class="small">${esc(v.fact)}</span></div>`).join('')}</div>` : '<p class="small">Each town\'s market sells souvenirs from ancient Greece. Collect them all!</p>'}`;
    },
    bind: (p, render) => p.querySelectorAll('[data-use]').forEach(b => b.onclick = async () => {
      const id = b.dataset.use, it = ITEMS[id];
      if (id === 'pipes') { S.bag.pipes--; S.repel += 100; save(); toast("You play Pan's Pipes. Wild creatures will stay away for 100 steps."); return render(); }
      if (id === 'honeycake') { if (!S.party.some(m => m.hp > 0 && m.hp < maxHp(m))) { toast('Everyone is already healthy.'); return; } S.bag.honeycake--; S.party.forEach(m => { if (m.hp > 0) m.hp = Math.min(maxHp(m), m.hp + 25); }); save(); toast('Your team shared a honey cake.'); return render(); }
      const list = S.party.filter(m => id === 'feather' ? m.hp <= 0 : m.hp > 0 && m.hp < maxHp(m));
      if (!list.length) { toast(id === 'feather' ? 'Nobody has fainted.' : 'Everyone is already healthy.'); return; }
      const i = await choose(`Use ${it.name} on which creature?`, list.map(m => `${monName(m)} (${m.hp}/${maxHp(m)})`)); if (i < 0) return;
      const m = list[i];
      if (id === 'ambrosia') m.hp = Math.min(maxHp(m), m.hp + 30); else if (id === 'nectar') m.hp = maxHp(m); else if (id === 'feather') m.hp = Math.ceil(maxHp(m) / 2);
      S.bag[id]--; blip('lvl'); save(); render();
    }),
  });
}
export function journalPanel() {
  const all = Object.values(SPECIES);
  return panel('Creature journal', {
    html: () => `<p class="small">${Object.keys(S.caught).length} caught · ${Object.keys(S.seen).length} seen</p><div class="journal">${all.map(sp => S.seen[sp.id] ? `<div class="jx"><span class="e">${sp.e}</span><b>${esc(sp.name)}</b> ${typeTag(sp.type)}<span class="small">${S.caught[sp.id] ? 'Caught' : 'Seen'}</span><span class="small">${esc(sp.myth)}</span></div>` : `<div class="jx no"><span class="e" style="filter:brightness(0) opacity(.4)">${sp.e}</span><b>???</b></div>`).join('')}</div>`,
  });
}

export function parentPanel() {
  return panel("Grown-ups' corner", {
    html: () => {
      const st = S.st, ws = Object.entries(S.words), ps = patStats();
      const pats = Object.entries(ps).map(([k, p]) => [k, p.a, p.ok / p.a]).sort((a, b) => a[2] - b[2]);
      const trouble = ws.filter(([, r]) => r.x + r.n > 0).sort((a, b) => (b[1].x + b[1].n - b[1].ok * 0.3) - (a[1].x + a[1].n - a[1].ok * 0.3)).slice(0, 15);
      const days = st.log.slice(-10);
      return `<div class="tiles"><div><b>${ws.length}</b>words practiced</div><div><b>${st.att ? Math.round(st.ok / st.att * 100) : 0}%</b>right first try</div><div><b>${ws.filter(([, r]) => r.b >= 3).length}</b>words solid (3 in a row)</div><div><b>${st.cps.length ? (st.cps.reduce((a, b) => a + b, 0) / st.cps.length).toFixed(1) : '–'}</b>letters per second, recent</div></div>
      <div class="row"><a class="btn" href="report.html" target="_blank" rel="noopener">Open the full progress report</a><span class="small">Best streak: ${st.best} words in a row · Hints used: ${st.hints}</span></div>
      <h3>Typing speed by day</h3>${days.length ? `<table>${days.map(d => `<tr><td>${esc(d.d)}</td><td style="text-align:right">${(d.c / d.n).toFixed(1)} letters/sec</td><td style="text-align:right">${d.n} words</td></tr>`).join('')}</table>` : '<p class="small">No typing yet.</p>'}
      <h3>Spelling patterns, weakest first</h3>${pats.length ? `<table>${pats.map(([k, a, r]) => `<tr><td>${PAT[k]}</td><td style="text-align:right">${a} tries</td><td style="width:40%">${bar(r, 1)}</td><td style="text-align:right">${Math.round(r * 100)}%</td></tr>`).join('')}</table>` : '<p class="small">No battles yet.</p>'}
      <h3>Trouble words</h3>${trouble.length ? `<table>${trouble.map(([w, r]) => `<tr><td><b>${esc(w)}</b></td><td class="small">${r.m.map(esc).join(', ')}</td><td style="text-align:right">${r.ok}/${r.a}</td></tr>`).join('')}</table>` : '<p class="small">Nothing missed yet.</p>'}
      <h3>Settings</h3><label>Voice speed <input type="range" id="rt" min="0.6" max="1.1" step="0.05" value="${S.rate}"></label>
      <label class="row"><input type="checkbox" id="cl" ${S.clue ? 'checked' : ''}> Show the clue sentence with the word blanked out</label>
      <h3>Backup</h3><p class="small">The game saves itself in this browser. Copy the save code to keep a spare or move to another computer.</p>
      <div class="row"><button class="ghost" id="cp">Copy save code</button><span class="small" id="cpm"></span></div>
      <textarea id="ld" rows="3" placeholder="Paste a save code here"></textarea>
      <div class="row"><button class="ghost" id="lb">Load save code</button><button class="ghost danger" id="rs">Erase this save</button></div>`;
    },
    bind: (p) => {
      p.querySelector('#rt').oninput = e => { S.rate = +e.target.value; save(); };
      p.querySelector('#cl').onchange = e => { S.clue = e.target.checked; save(); };
      p.querySelector('#cp').onclick = async () => { const code = saveCode(); try { await navigator.clipboard.writeText(code); p.querySelector('#cpm').textContent = 'Copied.'; } catch (e) { p.querySelector('#ld').value = code; p.querySelector('#cpm').textContent = 'Copy the code from the box.'; } };
      p.querySelector('#lb').onclick = () => { try { loadCode(p.querySelector('#ld').value); location.reload(); } catch (e) { p.querySelector('#cpm').textContent = 'That code did not work.'; } };
      let arm = false; p.querySelector('#rs').onclick = () => { if (!arm) { arm = true; p.querySelector('#rs').textContent = 'Click again to erase everything'; return; } wipe(); location.reload(); };
    },
  });
}

// Menu bar along the bottom of the map. Hidden while a dialog, menu or battle is open.
let menuBar = null;
export function showMenuBar(on) {
  if (!menuBar) {
    menuBar = layer('menubar', `<span class="money" id="mbdr"></span><button data-p="team">Team</button><button data-p="bag">Bag</button><button data-p="journal">Journal</button><button data-p="grown">Grown-ups</button><button data-p="save">Save</button>`);
    const acts = { team: partyPanel, bag: bagPanel, journal: journalPanel, grown: parentPanel, save: async () => { save(); toast('Game saved.'); } };
    menuBar.querySelectorAll('button').forEach(b => b.onclick = () => { b.blur(); if (!isBusy()) acts[b.dataset.p](); });
  }
  if (on) menuBar.querySelector('#mbdr').textContent = `${S.dr} dr · ${S.laurels.length} laurel${S.laurels.length === 1 ? '' : 's'}`;
  menuBar.classList.toggle('hide', !on);
}

export async function mainMenu() {
  while (true) {
    const i = await choose(`${S.name} · ${S.dr} drachmas · ${S.laurels.length} laurel${S.laurels.length === 1 ? '' : 's'}`, ['Team', 'Bag', 'Journal', "Grown-ups' corner", 'Save', 'Close']);
    if (i === 0) await partyPanel(); else if (i === 1) await bagPanel(); else if (i === 2) await journalPanel();
    else if (i === 3) await parentPanel(); else if (i === 4) { save(); toast('Game saved.'); return; } else return;
  }
}

// ---- starter choice
export function pickStarter(ids) {
  lock();
  return new Promise(res => {
    const p = layer('panel', `<div class="ptop"><h2>Choose your first creature</h2></div><div class="pbody"><div class="starters">${ids.map(id => { const sp = SPECIES[id]; return `<button class="pick" data-id="${id}"><span class="e">${sp.e}</span><b>${esc(sp.name)}</b>${typeTag(sp.type)}<span class="small">${esc(sp.myth)}</span></button>`; }).join('')}</div><p class="small">Sea beats Forge, Forge beats Wild, Wild beats Sea.</p></div>`);
    p.querySelectorAll('.pick').forEach(b => b.onclick = () => { p.remove(); unlock(); res(b.dataset.id); });
  });
}

// ---- shop: each town sells its own items plus everything from earlier towns
export function shop(town, title) {
  const items = Object.entries(ITEMS).filter(([, it]) => sellsHere(it, town));
  const souv = Object.entries(SOUVENIRS).filter(([, v]) => sellsHere(v, town));
  return panel(title || 'Market', {
    html: () => `<p>You have <b>${S.dr}</b> drachmas. <span class="small">Earn more by spelling correctly. Perfect battles pay a bonus!</span></p>
      ${items.map(([k, it]) => `<div class="mon"><span class="e">${it.e}</span><div class="mi"><b>${esc(it.name)}</b> <span class="small">${it.price} dr · you have ${S.bag[k] || 0}</span><span class="small">${esc(it.desc)}</span></div><button data-buy="${k}" ${S.dr >= it.price ? '' : 'disabled'}>Buy</button></div>`).join('')}
      <h3>Souvenirs</h3>${souv.map(([k, v]) => { const own = S.souvenirs.includes(k); return `<div class="mon"><span class="e">${v.e}</span><div class="mi"><b>${esc(v.name)}</b> <span class="small">${v.price} dr</span><span class="small">${own ? esc(v.fact) : 'Buy it to learn its story and add it to your collection.'}</span></div>${own ? '<span class="small">Owned</span>' : `<button data-souv="${k}" ${S.dr >= v.price ? '' : 'disabled'}>Buy</button>`}</div>`; }).join('')}`,
    bind: (p, render) => {
      p.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => { const it = ITEMS[b.dataset.buy]; if (S.dr < it.price) return; S.dr -= it.price; S.bag[b.dataset.buy] = (S.bag[b.dataset.buy] || 0) + 1; blip('catch'); save(); render(); });
      p.querySelectorAll('[data-souv]').forEach(b => b.onclick = () => { const v = SOUVENIRS[b.dataset.souv]; if (S.dr < v.price || S.souvenirs.includes(b.dataset.souv)) return; S.dr -= v.price; S.souvenirs.push(b.dataset.souv); blip('lvl'); save(); render(); toast(`${v.name} added to your souvenirs!`); });
    },
  });
}

// ---- spelling pattern lessons shown before trials
export const LESSONS = {
  homo: { title: 'Sound-alike words', lines: ['Sound-alikes (homophones) sound the same but are spelled differently and mean different things.', 'Listen to the clue sentence. It tells you which one you need.', 'their = belongs to them · there = a place · they\'re = they are', 'its = belongs to it · it\'s = it is', 'your = belongs to you · you\'re = you are', 'whose = belongs to who · who\'s = who is', 'Trick: if you can say "it is" or "they are" in its place, use the word with the apostrophe.'] },
  ie: { title: 'The ie / ei rule', lines: ['"I before E, except after C, or when it sounds like AY, as in neighbor and weigh."', 'I before E: believe, piece, field, chief, shield.', 'After C, it flips to EI: receive, ceiling, receipt, deceive.', 'Sounds like AY: eight, neighbor, weigh.', 'Rule breakers to memorize: weird, height, foreign, seize, ancient.'] },
};
export function lesson(key) {
  const l = LESSONS[key];
  return panel(l.title, { html: () => `<div class="scroll">${l.lines.map(x => `<p>${esc(x)}</p>`).join('')}</div><p class="small">Press Esc or Close when you are ready.</p>` }).then(() => {});
}

// ---- title screen and name entry (before the game world starts)
export function titleScreen(hasSave) {
  return new Promise(res => {
    const p = layer('panel title', `<div class="hero"><div class="logo">Spellbound</div><div class="sub">Legends of Olympus</div><p>The Titans have stolen the Words of Power. Spell them back!</p>
      <div class="row center">${hasSave ? '<button id="cont">Continue</button>' : ''}<button id="new" class="${hasSave ? 'ghost' : ''}">New game</button></div>
      <p class="small">Arrow keys or WASD to move · Space or Enter to talk · Menu buttons are at the bottom of the screen · Turn your sound on</p></div>`);
    if (hasSave) p.querySelector('#cont').onclick = () => { p.remove(); res('continue'); };
    let arm = false;
    p.querySelector('#new').onclick = () => {
      if (hasSave && !arm) { arm = true; const b = p.querySelector('#new'); b.textContent = 'Click again: this erases the saved game'; b.classList.add('danger'); return; }
      p.innerHTML = `<div class="hero"><div class="sub">What is your name, hero?</div><input id="nm" maxlength="12" autocomplete="off" spellcheck="false"><div class="row center"><button id="go">Begin</button></div></div>`;
      const nm = p.querySelector('#nm'); nm.focus();
      const go = () => { const v = nm.value.trim(); if (!v) return; p.remove(); res({ name: v }); };
      p.querySelector('#go').onclick = go; nm.onkeydown = e => { if (e.key === 'Enter') go(); };
    };
  });
}
export { speak };
