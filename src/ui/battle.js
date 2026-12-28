// Battle screen. Every attack is a spelled word; catching uses a binding scroll plus a bonus word.
import { S, save, maxHp, atk, monName, giveXp, addMon, makeMon } from '../engine/state.js';
import { SPECIES, TYPES, MOVES, typeMult, xpNeed } from '../data/creatures.js';
import { pickWord, grade, record, marks, speedCheck, norm } from '../engine/spell.js';
import { speak, blip, hush } from '../engine/speech.js';
import { esc, lock, unlock, choose } from './ui.js';
import { ITEMS } from '../data/items.js';
import { focusFor } from '../data/words.js';
import { G, fmt, levels } from '../game.js';

const TM = { q: 1, p: 1.7, u: 2.6 };
const TI = { q: 0, p: 1, u: 2 };   // word tiers per region come from G.tiers(region)
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const BGS = {
  athens: 'linear-gradient(#ffd9a0 0%,#f6b48a 55%,#d8c3a0 55%,#c9b089 100%)',
  temple: 'linear-gradient(#e9e2d4 0%,#d9cfbd 55%,#bfb19a 55%,#a99a82 100%)',
  meadow: 'linear-gradient(#9fdcff 0%,#d6f1ff 52%,#8fcf6e 52%,#6eb553 100%)',
  mountain: 'linear-gradient(#bfd9f2 0%,#e8f1fa 50%,#b9ad97 50%,#9d927d 100%)',
  castle: 'linear-gradient(#f3e3f7 0%,#e6d0ee 55%,#c9a8d8 55%,#b892c9 100%)',
  garden: 'linear-gradient(#bfe9ff 0%,#fde3f0 52%,#9be08a 52%,#7cc66b 100%)',
  mushroom: 'linear-gradient(#d9c9ff 0%,#ffe0ee 52%,#93b56f 52%,#7a9a5a 100%)',
  lake: 'linear-gradient(#bfe9ff 0%,#e3f6ff 50%,#5fb8e6 50%,#4aa3df 100%)',
  woods: 'linear-gradient(#6a5a9a 0%,#a98fc9 52%,#3f6a4f 52%,#2d4a3a 100%)',
  dark: 'linear-gradient(#3a2a52 0%,#5a4a7a 55%,#2a2040 55%,#1d1630 100%)',
};
const rnd = (a, b) => a + Math.random() * (b - a);
const wait = ms => new Promise(r => setTimeout(r, ms));

// opts: { wild: bool, foes: [mon], trainer: {name, look}, bg, region, focus }
export function battle(opts) {
  lock();
  return new Promise(resolve => {
    opts.focus = focusFor(opts.focus);
    const B = { ...opts, fi: 0, ai: S.party.findIndex(m => m.hp > 0), used: new Set(), busy: false, words: 0, right: 0, misses: 0, hint: false, sandals: false, quill: false };
    B.used.add(B.ai);
    const foe = () => B.foes[B.fi], me = () => S.party[B.ai];
    const el = document.createElement('div'); el.className = 'battle' + (G.input === 'tiles' ? ' tilemode' : '');
    el.innerHTML = `<div class="arena" style="background:${BGS[opts.bg] || BGS.meadow}"><div class="plat fp"></div><div class="plat mp"></div><div class="spr fs" id="fs"></div><div class="spr ms" id="ms"></div>
      <div class="card fc"><b id="fn"></b><span class="lv" id="fl"></span><div class="bar"><i id="fb"></i></div></div>
      <div class="card mc"><b id="mn"></b><span class="lv" id="ml"></span><div class="bar"><i id="mb"></i></div><div class="small" id="mh"></div><div class="bar xp"><i id="xb"></i></div></div></div>
      <div class="bpanel" id="bp"></div>`;
    document.getElementById('ui').appendChild(el);
    const $ = s => el.querySelector(s);
    S.seen[foe().sp] = true;

    function draw() {
      const f = foe(), m = me(), fs = SPECIES[f.sp], ms = SPECIES[m.sp];
      $('#fs').textContent = fs.e; $('#fs').style.setProperty('--aura', TYPES[fs.type].color); $('#fs').style.filter = fs.filter ? `${fs.filter} drop-shadow(0 6px 3px #0005)` : '';
      $('#ms').textContent = ms.e; $('#ms').style.setProperty('--aura', TYPES[ms.type].color);
      $('#fn').textContent = fs.name; $('#fl').textContent = `Lv ${f.lvl}`;
      $('#mn').textContent = ms.name; $('#ml').textContent = `Lv ${m.lvl}`;
      bars();
    }
    function bars() {
      const f = foe(), m = me(); const fr = f.hp / maxHp(f), mr = m.hp / maxHp(m);
      const cls = r => r < 0.2 ? 'crit' : r < 0.5 ? 'low' : '';
      $('#fb').style.width = Math.max(0, fr * 100) + '%'; $('#fb').className = cls(fr);
      $('#mb').style.width = Math.max(0, mr * 100) + '%'; $('#mb').className = cls(mr);
      $('#mh').textContent = `${Math.max(0, m.hp)} / ${maxHp(m)}`; $('#xb').style.width = Math.min(100, m.xp / xpNeed(m.lvl) * 100) + '%';
    }
    function anim(sel, c) { const e = $(sel); e.classList.remove(c); void e.offsetWidth; e.classList.add(c); }
    function float(sel, txt, gold) {
      const ar = $('.arena'), e = $(sel), a = ar.getBoundingClientRect(), b = e.getBoundingClientRect();
      const n = document.createElement('span'); n.className = 'num' + (gold ? ' g' : ''); n.textContent = txt;
      n.style.left = (b.left - a.left + b.width / 2 - 20) + 'px'; n.style.top = (b.top - a.top) + 'px'; ar.appendChild(n); setTimeout(() => n.remove(), 1000);
    }
    const msg = t => { $('#bp').innerHTML = `<div class="msg">${esc(t)}</div>`; };
    async function tell(t, ms = 1100) { msg(t); await wait(ms); }
    function finish(result) { B.keys = null; hush(); el.remove(); unlock(); save(); resolve(result); }

    // ---------- main menu
    function menu(text) {
      B.busy = false; const m = me(), mv = G.moves || MOVES[SPECIES[m.sp].type], ultOk = G.ultOk(m.lvl, opts.region);
      const f = foe(), tm = G.typesOn ? typeMult(SPECIES[m.sp].type, SPECIES[f.sp].type) : 1;
      const hint = tm > 1 ? 'Strong against this foe!' : tm < 1 ? 'Weak against this foe.' : '';
      const armed = [B.hint && 'Hint ready', B.quill && 'Second try ready', B.sandals && 'Swift hits easier'].filter(Boolean).join(' · ');
      $('#bp').innerHTML = `<div class="msg">${esc(text || `What will ${monName(m)} do?`)} <span class="small">${hint}</span><span class="streak">Streak ${S.st.streak}${armed ? ' · ' + armed : ''}</span></div>
        <div class="moves"><button class="mv t1" data-t="q"><b>1 · ${mv[0]}</b><span>${G.moveDesc[0]}</span></button><button class="mv t2" data-t="p"><b>2 · ${mv[1]}</b><span>${G.moveDesc[1]}</span></button><button class="mv t3" data-t="u" ${ultOk ? '' : 'disabled'}><b>3 · ${mv[2]}</b><span>${ultOk ? G.moveDesc[2] : G.ultLocked}</span></button></div>
        <div class="row"><button class="ghost" id="bag">Bag</button><button class="ghost" id="sw" ${S.party.filter(x => x.hp > 0).length > 1 ? '' : 'disabled'}>Switch</button>${opts.wild ? '<button class="ghost" id="run">Run</button>' : ''}</div>`;
      $('#bp').querySelectorAll('[data-t]').forEach(b => b.onclick = () => attack(b.dataset.t));
      $('#bag').onclick = bag; $('#sw').onclick = () => switchMon(false);
      if ($('#run')) $('#run').onclick = async () => { await tell('You got away safely!', 900); finish('run'); };
      if (G.readAloud && text) speak([text]);
      B.keys = e => { if (B.busy) return; if (e.key === '1') attack('q'); else if (e.key === '2') attack('p'); else if (e.key === '3' && ultOk) attack('u'); };
    }
    document.addEventListener('keydown', e => { if (e.repeat || document.activeElement.tagName === 'INPUT') return; if (B.tileKeys) B.tileKeys(e); else if (B.keys) B.keys(e); });

    // ---------- letter tiles (kindergarten): tap tiles to fill the boxes. resolves like spellPrompt.
    function tilePrompt(item, title, decoys, hinted, guide) {
      B.keys = null;
      return new Promise(done => {
        const w = item.w.toLowerCase(), pool = 'abcdefghijklmnoprstuvwy'.split('').filter(c => !w.includes(c));
        const tiles = shuffle([...w, ...shuffle(pool).slice(0, decoys)]).map(c => ({ c, u: false })), slots = [];
        const glowAt = hinted ? tiles.findIndex(t => t.c === w[0]) : -1;
        $('#bp').innerHTML = `<div class="msg">${esc(title)}</div><div class="hint">${item.e && !guide && G.pictures ? `<div class="pic" aria-hidden="true">${item.e}</div>` : ''}<button class="ghost" id="hr">Hear it</button><button class="ghost" id="sl">Slower</button><button class="ghost" id="un">Undo</button></div>
          ${guide ? `<div class="word">${guide}</div>` : ''}<div class="slots" id="slots"></div><div class="ltiles" id="tiles"></div>`;
        const drawT = () => {
          $('#slots').innerHTML = [...w].map((c, i) => { const t = slots[i]; return `<button class="slot ${t != null ? 'f' : guide ? 'guide' : ''}" data-i="${i}">${t != null ? esc(tiles[t].c) : guide ? esc(c) : ''}</button>`; }).join('');
          $('#tiles').innerHTML = tiles.map((t, i) => `<button class="tile ${t.u ? 'used' : ''} ${i === glowAt && !slots.length ? 'glow' : ''}" data-i="${i}">${esc(t.c)}</button>`).join('');
          $('#tiles').querySelectorAll('.tile').forEach(b => b.onclick = () => tap(+b.dataset.i));
          $('#slots').querySelectorAll('.slot').forEach(b => b.onclick = () => { const i = +b.dataset.i; while (slots.length > i) tiles[slots.pop()].u = false; drawT(); });
        };
        const tap = i => { if (tiles[i].u || slots.length >= w.length) return; blip('talk'); tiles[i].u = true; slots.push(i); drawT(); if (slots.length === w.length) setTimeout(check, 250); };
        const undo = () => { if (slots.length) { tiles[slots.pop()].u = false; drawT(); } };
        const check = () => {
          const typed = slots.map(i => tiles[i].c).join('');
          $('#slots').querySelectorAll('.slot').forEach((el, i) => el.classList.add(typed[i] === w[i] ? 'ok' : 'bad'));
          if (guide && typed !== w) { blip('miss'); setTimeout(() => { tiles.forEach(t => { t.u = false; }); slots.length = 0; drawT(); }, 700); return; }
          B.tileKeys = null; setTimeout(() => done({ res: grade(item.w, typed), typed, ms: 0, hinted }), 450);
        };
        B.tileKeys = e => { if (e.key === 'Backspace') { e.preventDefault(); undo(); return; } const k = e.key.toLowerCase(); if (k.length !== 1) return; const i = tiles.findIndex(t => !t.u && t.c === k); if (i >= 0) tap(i); };
        const say = slow => guide ? speak([item.w, [...item.w].map(c => c.toUpperCase()).join(', '), item.w], true) : speak(['Spell ' + item.w + '.', item.s, item.w], slow);
        $('#hr').onclick = () => say(false); $('#sl').onclick = () => say(true); $('#un').onclick = undo;
        window.__item = item; drawT(); say(false);
      });
    }

    // ---------- spelling prompt (shared by attacks and catching); resolves {res, typed, ms}
    function spellPrompt(item, title, tier = 'q') {
      if (G.input === 'tiles') { const hinted = B.hint; B.hint = false; return tilePrompt(item, title, G.decoys[tier], hinted); }
      B.keys = null;
      return new Promise(done => {
        const blank = item.s.replace(new RegExp(item.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '______');
        const hinted = B.hint; B.hint = false;
        $('#bp').innerHTML = `<div class="msg">${esc(title)}</div>${S.clue ? `<div class="clue">${esc(blank)}</div>` : ''}${hinted ? `<div class="clue">Owl's Eye: it starts with <b>${esc(item.w[0])}</b></div>` : ''}
          <form id="fm" autocomplete="off"><input id="ans" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Type the word"></form>
          <div class="row"><button id="go">Go!</button><button class="ghost" id="hr">Hear again</button><button class="ghost" id="sl">Slower</button></div>`;
        window.__item = item; const inp = $('#ans'); let t0 = 0; inp.focus();
        inp.addEventListener('input', () => { if (!t0) t0 = performance.now(); });
        const say = slow => speak([item.w, item.s, item.w], slow);
        $('#hr').onclick = () => { say(false); inp.focus(); }; $('#sl').onclick = () => { say(true); inp.focus(); };
        const submit = () => { const v = inp.value; if (!v.trim()) return; done({ res: grade(item.w, v), typed: v.trim(), ms: t0 ? performance.now() - t0 : 3000, hinted }); };
        $('#fm').onsubmit = e => { e.preventDefault(); submit(); }; $('#go').onclick = submit;
        say(false);
      });
    }
    // After a miss: show the fix and make him retype it.
    function fixUp(item, typed, note) {
      if (G.input === 'tiles') {
        const bad = marks(item.w, typed.toLowerCase());
        return tilePrompt(item, `${note} Let's spell it together.`, 0, false, [...item.w].map((c, i) => bad[i] ? `<span class="bad">${esc(c)}</span>` : esc(c)).join(''));
      }
      return new Promise(done => {
        const bad = marks(item.w, norm(typed));
        $('#bp').innerHTML = `<div class="msg">${esc(note)} Look at the gold letters, then type it correctly.</div><div class="their">${esc(typed)}</div>
          <div class="word">${[...item.w].map((c, i) => bad[i] ? `<span class="bad">${esc(c)}</span>` : esc(c)).join('')}</div>
          <form id="fm" autocomplete="off"><input id="ans" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Type ${esc(item.w)}"></form>
          <div class="row"><button id="go">Got it</button><button class="ghost" id="hr">Hear it</button></div>`;
        const inp = $('#ans'); inp.focus(); speak([item.w]);
        const go = () => { if (norm(inp.value) === item.w.toLowerCase()) done(); else { inp.value = ''; inp.placeholder = 'Copy it letter by letter: ' + item.w; anim('#ans', 'shake'); } };
        $('#fm').onsubmit = e => { e.preventDefault(); go(); }; $('#go').onclick = go; $('#hr').onclick = () => speak([item.w], true);
      });
    }

    // ---------- attacking
    async function attack(tier) {
      if (B.busy) return; B.busy = true;
      const m = me(), f = foe(), mt = SPECIES[m.sp].type, ft = SPECIES[f.sp].type, mv = G.moves || MOVES[mt];
      const item = pickWord(levels(G.tiers(opts.region)[TI[tier]]), opts.focus);
      const r = await spellPrompt(item, G.input === 'tiles' ? 'Listen, then tap the letters.' : tier === 'q' ? 'Listen, then spell the word.' : 'A harder word. Listen carefully!', tier);
      record(item.w, r.res, r.typed, r.hinted);
      B.words++; if (r.res === 'ok') B.right++; else B.misses++;
      // Advanced mode gives no credit for a near miss.
      let q = r.res === 'ok' ? 1 : r.res === 'near' && !G.advanced ? 0.5 : 0, crit = false, retried = false;
      if (r.res === 'ok' && G.speedOn) crit = speedCheck(item.w.length, r.ms, B.sandals).crit;
      // Muse's Quill: one more try after a miss. The first try still counts as a miss in his record.
      if (r.res !== 'ok' && B.quill) {
        B.quill = false; S.st.retries++;
        await tell('One more try!', 1100);
        const r2 = await spellPrompt(item, 'Listen again and try once more.', tier);
        if (r2.res === 'ok') { q = 0.5; retried = true; } else r.typed = r2.typed;
      }
      const tm = G.typesOn ? typeMult(mt, ft) : 1;
      const d = q ? Math.max(1, Math.round(atk(m) * TM[tier] * tm * q * (crit ? 1.5 : 1) * rnd(0.9, 1.1))) : 0;
      save();
      if (d) { anim('#ms', 'lunge'); await wait(180); anim('#fs', 'shake'); float('#fs', d, crit); blip('hit'); f.hp -= d; bars(); }
      else blip('miss');
      const eff = tm > 1 ? " It's super effective!" : tm < 1 ? " It's not very effective." : '';
      const name = monName(m), moveName = mv[TI[tier]];
      if (r.res === 'ok') { if (G.readAloud) speak([['Yes!', 'Great job!', 'You did it!', 'Super!'][Math.floor(Math.random() * 4)] + ' ' + item.w + '!']); await tell(`${crit ? 'Swift! Critical hit! ' : ''}"${item.w}" is right! ${name} used ${moveName} for ${d} damage.${eff}${S.st.streak >= 5 && S.st.streak % 5 === 0 ? ` That's ${S.st.streak} in a row!` : ''}`, 1500); }
      else if (retried) await tell(`Second try worked! "${item.w}" is right. ${moveName} hit for ${d}.`, 1500);
      else { await fixUp(item, r.typed, r.res === 'near' ? `So close! ${moveName} grazed it for ${d}.` : `${moveName} missed!`); }
      await afterPlayer();
    }

    async function afterPlayer() {
      if (foe().hp <= 0) return foeFainted();
      await foeTurn();
    }
    async function foeTurn() {
      const f = foe(), m = me(), ft = SPECIES[f.sp].type, tm = G.typesOn ? typeMult(ft, SPECIES[m.sp].type) : 1;
      const d = Math.max(1, Math.round(atk(f) * 0.55 * tm * rnd(0.85, 1.15)));
      msg(fmt(G.text.foeAttack, { x: opts.wild ? fmt(G.text.wildFoe, { x: monName(f) }) : monName(f), m: MOVES[ft][Math.random() < 0.7 ? 0 : 1] })); await wait(700);
      anim('#fs', 'lunge2'); await wait(180); anim('#ms', 'shake'); float('#ms', d); blip('foe'); m.hp -= d; bars(); await wait(700);
      if (m.hp <= 0) { m.hp = 0; bars(); await tell(fmt(G.text.tired, { x: monName(m) })); if (S.party.some(x => x.hp > 0)) { await switchMon(true); return; } await tell(G.text.lose, 1800); return finish('lose'); }
      menu();
    }
    async function foeFainted() {
      const f = foe(); f.hp = 0; bars(); await tell(fmt(G.text.defeated, { x: opts.wild ? fmt(G.text.wildFoe, { x: monName(f) }) : monName(f) }), 1400);
      const xp = Math.round(SPECIES[f.sp].xp * f.lvl * 0.8 * (opts.wild ? 1 : 1.5));
      const share = [...B.used].filter(i => S.party[i] && S.party[i].hp > 0);
      for (const i of share) {
        const m = S.party[i]; const each = Math.max(1, Math.round(xp / share.length));
        await tell(`${monName(m)} gained ${each} XP.`, 800);
        for (const o of giveXp(m, each)) { blip('lvl'); if (typeof o === 'string') await tell(o, 1100); else { draw(); await tell(o.text, 2000); } }
        bars();
      }
      draw(); save();
      if (!opts.wild && B.fi < B.foes.length - 1) { B.fi++; S.seen[foe().sp] = true; draw(); return menu(`${opts.trainer.name} sends out ${monName(foe())}!`); }
      // Drachmas reward accurate spelling: some for each correct word, a bonus for a battle with no misses.
      const perfect = B.words > 0 && B.misses === 0;
      const coins = (opts.wild ? 4 : 0) + B.right * 2 + (perfect ? (opts.wild ? 10 : 25) : 0);
      if (coins) { S.dr += coins; blip('catch'); await tell(`You earned ${coins} ${G.money} for your spelling${perfect ? ', including a perfect-battle bonus' : ''}!`, 1500); }
      finish('win');
    }

    // ---------- switching
    async function switchMon(forced) {
      const opts2 = S.party.map((m, i) => ({ m, i })).filter(o => o.m.hp > 0 && o.i !== B.ai);
      const k = await choose(forced ? G.text.next : G.text.switchTo, opts2.map(o => `${monName(o.m)} Lv ${o.m.lvl} (${o.m.hp}/${maxHp(o.m)})`), !forced);
      if (k < 0) return menu();
      B.ai = opts2[k].i; B.used.add(B.ai); draw(); await tell(fmt(G.text.go, { x: monName(me()) }), 900);
      if (forced) return menu();
      B.busy = true; await foeTurn();
    }

    // ---------- bag
    async function bag() {
      const keys = Object.keys(ITEMS).filter(k => S.bag[k] > 0 && ITEMS[k].use !== 'field' && (opts.wild || !/^bind/.test(ITEMS[k].act)));
      if (!keys.length) return menu(opts.wild ? 'Nothing to use! Buy items at a market.' : 'Nothing useful in your bag right now.');
      const k = await choose('Use which item?', keys.map(k => `${ITEMS[k].name} × ${S.bag[k]}`));
      if (k < 0) return menu();
      const id = keys[k], it = ITEMS[id], act = it.act;
      // Helpers that change the next word cost no turn.
      if (act === 'hint') { S.bag[id]--; B.hint = true; save(); return menu(`${it.name} is ready. It will help with the first letter of your next word.`); }
      if (act === 'retry') { S.bag[id]--; B.quill = true; save(); return menu(`${it.name} is ready. If you miss your next word, you get one more try.`); }
      if (act === 'swift') { if (B.sandals) return menu('You are already wearing them!'); S.bag[id]--; B.sandals = true; save(); return menu(`${it.name} on! Swift hits are easier for the rest of this battle.`); }
      if (act === 'bind' || act === 'bind2') { B.busy = true; return bind(id); }
      // Healing items use up your turn.
      let target = me();
      if (act === 'revive' || act === 'healfull') {
        const list = S.party.filter(m => act === 'revive' ? m.hp <= 0 : m.hp > 0 && m.hp < maxHp(m));
        if (!list.length) return menu(act === 'revive' ? 'Nobody needs that right now.' : 'Everyone is already healthy.');
        const j = await choose(`Use ${it.name} on which ${G.labels.team === 'Friends' ? 'friend' : 'creature'}?`, list.map(m => `${monName(m)} (${m.hp}/${maxHp(m)})`)); if (j < 0) return menu();
        target = list[j];
      }
      B.busy = true; S.bag[id]--; blip('lvl');
      if (act === 'heal30') { target.hp = Math.min(maxHp(target), target.hp + 30); await tell(`${monName(target)} had some ${it.name} and feels better!`); }
      if (act === 'healfull') { target.hp = maxHp(target); await tell(`${monName(target)} is all better!`); }
      if (act === 'revive') { target.hp = Math.ceil(maxHp(target) / 2); await tell(`${monName(target)} is back on its feet!`); }
      if (act === 'healteam') { S.party.forEach(m => { if (m.hp > 0) m.hp = Math.min(maxHp(m), m.hp + 25); }); await tell(`Everyone shares the ${it.name}. Your team feels better!`); }
      bars(); save(); return foeTurn();
    }
    async function bind(kind) {
      const f = foe(); S.bag[kind]--;
      const item = pickWord(levels(G.bindTiers(f.lvl)));
      const r = await spellPrompt(item, G.text.bindStart, 'q');
      record(item.w, r.res, r.typed, r.hinted); save();
      if (r.res === 'miss') { await fixUp(item, r.typed, G.text.bindFizzle); return foeTurn(); }
      const frac = f.hp / maxHp(f);
      let chance = (0.25 + 0.75 * (1 - frac)) * SPECIES[f.sp].catch * (r.res === 'near' ? 0.5 : 1) * (ITEMS[kind].act === 'bind2' ? 1.8 : 1);
      chance = Math.min(0.95, chance + (frac < 0.25 ? 0.2 : 0));
      msg(G.text.bindGlow); $('#fs').classList.add('binding'); await wait(600); blip('catch'); await wait(600); blip('catch'); await wait(600);
      $('#fs').classList.remove('binding');
      if (Math.random() < chance) {
        $('#fs').classList.add('caught'); blip('lvl');
        const nm = makeMon(f.sp, f.lvl); nm.hp = Math.max(1, f.hp); const where = addMon(nm);
        if (G.readAloud) speak([fmt(G.text.caught, { x: monName(f) })]);
        await tell(fmt(where === 'box' ? G.text.caughtBox : G.text.caught, { x: monName(f) }), 2000);
        save(); return finish('caught');
      }
      await tell(`${fmt(G.text.broke, { x: monName(f) })}${frac > 0.6 ? ' Try weakening it first.' : ''}`, 1600);
      return foeTurn();
    }

    draw();
    (async () => {
      const first = opts.wild ? fmt(G.text.wild, { x: monName(foe()) }) : `${opts.trainer.name} sends out ${monName(foe())}!`;
      if (G.readAloud) speak([first]);
      await tell(first, 1500);
      await tell(fmt(G.text.go, { x: monName(me()) }), 800);
      menu();
    })();
  });
}
