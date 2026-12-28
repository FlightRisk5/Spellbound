// Battle screen. Every attack is a spelled word; catching uses a binding scroll plus a bonus word.
import { S, save, maxHp, atk, monName, giveXp, addMon, makeMon } from '../engine/state.js';
import { SPECIES, TYPES, MOVES, typeMult, xpNeed } from '../data/creatures.js';
import { pickWord, grade, record, marks, speedCheck, norm } from '../engine/spell.js';
import { speak, blip, hush } from '../engine/speech.js';
import { esc, lock, unlock, choose } from './ui.js';
import { ITEMS } from '../data/items.js';
import { focusFor } from '../data/words.js';

const TM = { q: 1, p: 1.7, u: 2.6 };
// Word tiers by region: [quick, power]. Ultimate moves unlock in Sparta (region 4).
const TIERS = { 1: [[1], [2]], 2: [[1], [2]], 3: [[1], [2]], 4: [[1, 2], [2, 3]], 5: [[1, 2], [2, 3]], 6: [[2], [3]], 7: [[2], [3]], 8: [[2, 3], [3, 4]], 9: [[2, 3], [3, 4]], 10: [[3], [4, 5]] };
const ULT_REGION = 4;
const BGS = {
  athens: 'linear-gradient(#ffd9a0 0%,#f6b48a 55%,#d8c3a0 55%,#c9b089 100%)',
  temple: 'linear-gradient(#e9e2d4 0%,#d9cfbd 55%,#bfb19a 55%,#a99a82 100%)',
  meadow: 'linear-gradient(#9fdcff 0%,#d6f1ff 52%,#8fcf6e 52%,#6eb553 100%)',
  mountain: 'linear-gradient(#bfd9f2 0%,#e8f1fa 50%,#b9ad97 50%,#9d927d 100%)',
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
    const el = document.createElement('div'); el.className = 'battle';
    el.innerHTML = `<div class="arena" style="background:${BGS[opts.bg] || BGS.meadow}"><div class="plat fp"></div><div class="plat mp"></div><div class="spr fs" id="fs"></div><div class="spr ms" id="ms"></div>
      <div class="card fc"><b id="fn"></b><span class="lv" id="fl"></span><div class="bar"><i id="fb"></i></div></div>
      <div class="card mc"><b id="mn"></b><span class="lv" id="ml"></span><div class="bar"><i id="mb"></i></div><div class="small" id="mh"></div><div class="bar xp"><i id="xb"></i></div></div></div>
      <div class="bpanel" id="bp"></div>`;
    document.getElementById('ui').appendChild(el);
    const $ = s => el.querySelector(s);
    S.seen[foe().sp] = true;

    function draw() {
      const f = foe(), m = me(), fs = SPECIES[f.sp], ms = SPECIES[m.sp];
      $('#fs').textContent = fs.e; $('#fs').style.setProperty('--aura', TYPES[fs.type].color);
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
      B.busy = false; const m = me(), mv = MOVES[SPECIES[m.sp].type], ultOk = opts.region >= ULT_REGION;
      const f = foe(), tm = typeMult(SPECIES[m.sp].type, SPECIES[f.sp].type);
      const hint = tm > 1 ? 'Strong against this foe!' : tm < 1 ? 'Weak against this foe.' : '';
      const armed = [B.hint && "Owl's Eye ready", B.quill && "Muse's Quill ready", B.sandals && "Runner's Sandals on"].filter(Boolean).join(' · ');
      $('#bp').innerHTML = `<div class="msg">${esc(text || `What will ${monName(m)} do?`)} <span class="small">${hint}</span><span class="streak">Streak ${S.st.streak}${armed ? ' · ' + armed : ''}</span></div>
        <div class="moves"><button class="mv t1" data-t="q"><b>1 · ${mv[0]}</b><span>Quick: easier word</span></button><button class="mv t2" data-t="p"><b>2 · ${mv[1]}</b><span>Power: harder word</span></button><button class="mv t3" data-t="u" ${ultOk ? '' : 'disabled'}><b>3 · ${mv[2]}</b><span>${ultOk ? 'Ultimate: sentence' : 'Unlocks in Sparta'}</span></button></div>
        <div class="row"><button class="ghost" id="bag">Bag</button><button class="ghost" id="sw" ${S.party.filter(x => x.hp > 0).length > 1 ? '' : 'disabled'}>Switch</button>${opts.wild ? '<button class="ghost" id="run">Run</button>' : ''}</div>`;
      $('#bp').querySelectorAll('[data-t]').forEach(b => b.onclick = () => attack(b.dataset.t));
      $('#bag').onclick = bag; $('#sw').onclick = () => switchMon(false);
      if ($('#run')) $('#run').onclick = async () => { await tell('You got away safely!', 900); finish('run'); };
      B.keys = e => { if (B.busy) return; if (e.key === '1') attack('q'); else if (e.key === '2') attack('p'); else if (e.key === '3' && ultOk) attack('u'); };
    }
    document.addEventListener('keydown', e => { if (B.keys && !e.repeat && document.activeElement.tagName !== 'INPUT') B.keys(e); });

    // ---------- spelling prompt (shared by attacks and catching); resolves {res, typed, ms}
    function spellPrompt(item, title) {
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
      const m = me(), f = foe(), mt = SPECIES[m.sp].type, ft = SPECIES[f.sp].type, mv = MOVES[mt];
      const tiers = TIERS[opts.region] || TIERS[1];
      const item = pickWord(tier === 'q' ? tiers[0] : tiers[1], opts.focus);
      const r = await spellPrompt(item, tier === 'q' ? 'Listen, then spell the word.' : 'A harder word. Listen carefully!');
      record(item.w, r.res, r.typed, r.hinted);
      B.words++; if (r.res === 'ok') B.right++; else B.misses++;
      let q = r.res === 'ok' ? 1 : r.res === 'near' ? 0.5 : 0, crit = false, retried = false;
      if (r.res === 'ok') crit = speedCheck(item.w.length, r.ms, B.sandals).crit;
      // Muse's Quill: one more try after a miss. The first try still counts as a miss in his record.
      if (r.res !== 'ok' && B.quill) {
        B.quill = false; S.st.retries++;
        await tell("The Muse's Quill glows. One more try!", 1100);
        const r2 = await spellPrompt(item, 'Listen again and try once more.');
        if (r2.res === 'ok') { q = 0.5; retried = true; } else r.typed = r2.typed;
      }
      const tm = typeMult(mt, ft);
      const d = q ? Math.max(1, Math.round(atk(m) * TM[tier] * tm * q * (crit ? 1.5 : 1) * rnd(0.9, 1.1))) : 0;
      save();
      if (d) { anim('#ms', 'lunge'); await wait(180); anim('#fs', 'shake'); float('#fs', d, crit); blip('hit'); f.hp -= d; bars(); }
      else blip('miss');
      const eff = tm > 1 ? " It's super effective!" : tm < 1 ? " It's not very effective." : '';
      const name = monName(m), moveName = mv[tier === 'q' ? 0 : 1];
      if (r.res === 'ok') await tell(`${crit ? 'Swift! Critical hit! ' : ''}"${item.w}" is right! ${name} used ${moveName} for ${d} damage.${eff}${S.st.streak >= 5 && S.st.streak % 5 === 0 ? ` That's ${S.st.streak} in a row!` : ''}`, 1500);
      else if (retried) await tell(`Second try worked! "${item.w}" is right. ${moveName} hit for ${d}.`, 1500);
      else { await fixUp(item, r.typed, r.res === 'near' ? `So close! ${moveName} grazed it for ${d}.` : `${moveName} missed!`); }
      await afterPlayer();
    }

    async function afterPlayer() {
      if (foe().hp <= 0) return foeFainted();
      await foeTurn();
    }
    async function foeTurn() {
      const f = foe(), m = me(), ft = SPECIES[f.sp].type, tm = typeMult(ft, SPECIES[m.sp].type);
      const d = Math.max(1, Math.round(atk(f) * 0.55 * tm * rnd(0.85, 1.15)));
      msg(`${opts.wild ? 'The wild ' : ''}${monName(f)} used ${MOVES[ft][Math.random() < 0.7 ? 0 : 1]}!`); await wait(700);
      anim('#fs', 'lunge2'); await wait(180); anim('#ms', 'shake'); float('#ms', d); blip('foe'); m.hp -= d; bars(); await wait(700);
      if (m.hp <= 0) { m.hp = 0; bars(); await tell(`${monName(m)} is too tired to go on!`); if (S.party.some(x => x.hp > 0)) { await switchMon(true); return; } await tell('Your whole team is worn out! You hurry back to the shrine.', 1500); return finish('lose'); }
      menu();
    }
    async function foeFainted() {
      const f = foe(); f.hp = 0; bars(); await tell(`${opts.wild ? 'The wild ' : ''}${monName(f)} was defeated!`);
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
      if (coins) { S.dr += coins; blip('catch'); await tell(`You earned ${coins} drachmas for your spelling${perfect ? ', including a perfect-battle bonus' : ''}!`, 1500); }
      finish('win');
    }

    // ---------- switching
    async function switchMon(forced) {
      const opts2 = S.party.map((m, i) => ({ m, i })).filter(o => o.m.hp > 0 && o.i !== B.ai);
      const k = await choose(forced ? 'Choose your next creature.' : 'Switch to which creature?', opts2.map(o => `${monName(o.m)} Lv ${o.m.lvl} (${o.m.hp}/${maxHp(o.m)})`), !forced);
      if (k < 0) return menu();
      B.ai = opts2[k].i; B.used.add(B.ai); draw(); await tell(`Go, ${monName(me())}!`, 900);
      if (forced) return menu();
      B.busy = true; await foeTurn();
    }

    // ---------- bag
    async function bag() {
      const keys = Object.keys(ITEMS).filter(k => S.bag[k] > 0 && ITEMS[k].use !== 'field' && (opts.wild || !/scroll/.test(k)));
      if (!keys.length) return menu(opts.wild ? 'Nothing to use! Buy items at a market.' : 'Nothing useful in your bag. (Binding scrolls only work on wild creatures.)');
      const k = await choose('Use which item?', keys.map(k => `${ITEMS[k].name} × ${S.bag[k]}`));
      if (k < 0) return menu();
      const id = keys[k], it = ITEMS[id];
      // Helpers that change the next word cost no turn.
      if (id === 'owleye') { S.bag.owleye--; B.hint = true; save(); return menu("Owl's Eye is ready. It will show the first letter of your next word."); }
      if (id === 'quill') { S.bag.quill--; B.quill = true; save(); return menu("The Muse's Quill is ready. If you miss your next word, you get one more try."); }
      if (id === 'sandals') { if (B.sandals) return menu('You are already wearing them!'); S.bag.sandals--; B.sandals = true; save(); return menu("Runner's Sandals on! Swift hits are easier for the rest of this battle."); }
      if (id === 'scroll' || id === 'goldscroll') { B.busy = true; return bind(id); }
      // Healing items use up your turn.
      let target = me();
      if (id === 'feather' || id === 'nectar') {
        const list = S.party.filter(m => id === 'feather' ? m.hp <= 0 : m.hp > 0 && m.hp < maxHp(m));
        if (!list.length) return menu(id === 'feather' ? 'Nobody needs a Phoenix Feather right now.' : 'Everyone is already healthy.');
        const j = await choose(`Use ${it.name} on which creature?`, list.map(m => `${monName(m)} (${m.hp}/${maxHp(m)})`)); if (j < 0) return menu();
        target = list[j];
      }
      B.busy = true; S.bag[id]--; blip('lvl');
      if (id === 'ambrosia') { target.hp = Math.min(maxHp(target), target.hp + 30); await tell(`${monName(target)} ate ambrosia and feels better!`); }
      if (id === 'nectar') { target.hp = maxHp(target); await tell(`${monName(target)} drank nectar and is fully healed!`); }
      if (id === 'feather') { target.hp = Math.ceil(maxHp(target) / 2); await tell(`The Phoenix Feather glows. ${monName(target)} is back on its feet!`); }
      if (id === 'honeycake') { S.party.forEach(m => { if (m.hp > 0) m.hp = Math.min(maxHp(m), m.hp + 25); }); await tell('Everyone shares a honey cake. Your team feels better!'); }
      bars(); save(); return foeTurn();
    }
    async function bind(kind) {
      const f = foe(); S.bag[kind]--;
      const item = pickWord(f.lvl < 5 ? [1] : [1, 2]);
      const r = await spellPrompt(item, 'You unroll a binding scroll. Spell the word to bind the creature!');
      record(item.w, r.res, r.typed, r.hinted); save();
      if (r.res === 'miss') { await fixUp(item, r.typed, 'The scroll fizzled!'); return foeTurn(); }
      const frac = f.hp / maxHp(f);
      let chance = (0.25 + 0.75 * (1 - frac)) * SPECIES[f.sp].catch * (r.res === 'near' ? 0.5 : 1) * (kind === 'goldscroll' ? 1.8 : 1);
      chance = Math.min(0.95, chance + (frac < 0.25 ? 0.2 : 0));
      msg('The scroll glows and wraps around it...'); $('#fs').classList.add('binding'); await wait(600); blip('catch'); await wait(600); blip('catch'); await wait(600);
      $('#fs').classList.remove('binding');
      if (Math.random() < chance) {
        $('#fs').classList.add('caught'); blip('lvl');
        const nm = makeMon(f.sp, f.lvl); nm.hp = Math.max(1, f.hp); const where = addMon(nm);
        await tell(`Gotcha! ${monName(f)} was bound${where === 'box' ? ' and sent to rest at the shrine' : ' and joined your team'}!`, 1800);
        save(); return finish('caught');
      }
      await tell(`Oh no! ${monName(f)} broke free!${frac > 0.6 ? ' Try weakening it first.' : ''}`, 1400);
      return foeTurn();
    }

    draw();
    (async () => {
      if (opts.wild) await tell(`A wild ${monName(foe())} appeared!`, 1200);
      else await tell(`${opts.trainer.name} sends out ${monName(foe())}!`, 1200);
      await tell(`Go, ${monName(me())}!`, 800);
      menu();
    })();
  });
}
