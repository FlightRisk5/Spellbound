// Game state, saving and creature helpers.
import { SPECIES, hpAt, atkAt, xpNeed } from '../data/creatures.js';

const KEY = 'spellbound-olympus-v1';
export let S = null;

export function freshState(name) {
  return {
    v: 1, name, flags: {}, map: 'home', x: 6, y: 4, dir: 'down',
    party: [], box: [], bag: { ambrosia: 2, nectar: 0, scroll: 0, owleye: 0, feather: 0, sandals: 0, pipes: 0, goldscroll: 0, quill: 0, honeycake: 0 },
    souvenirs: [], repel: 0, dr: 150, laurels: [], started: new Date().toISOString().slice(0, 10),
    words: {}, lines: {}, turn: 0,
    // st.days: one record per day, for the progress report
    st: { att: 0, ok: 0, cps: [], log: [], days: {}, streak: 0, best: 0, hints: 0, retries: 0 },
    rate: 0.9, clue: true, defeated: {}, seen: {}, caught: {}, t: 0,
  };
}
export function setState(s) { S = s; }
export function hasSave() { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } }
// Fill in anything an older save is missing, so saves from earlier versions keep working.
export function migrate(s) {
  const f = freshState(s.name);
  for (const k in f) if (s[k] === undefined) s[k] = f[k];
  s.bag = Object.assign(f.bag, s.bag); s.st = Object.assign(f.st, s.st);
  return s;
}
export function load() { try { const raw = localStorage.getItem(KEY); if (raw) { S = migrate(JSON.parse(raw)); return true; } } catch (e) {} return false; }
// Today's record in the daily log (created on first use).
export function today() {
  const d = new Date(), key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return S.st.days[key] || (S.st.days[key] = { a: 0, ok: 0, near: 0, miss: 0, hint: 0, ch: 0, ms: 0, min: 0, mastered: 0 });
}
export function save() { if (!S) return; S.t = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
export function wipe() { try { localStorage.removeItem(KEY); } catch (e) {} S = null; }
export const saveCode = () => btoa(unescape(encodeURIComponent(JSON.stringify(S))));
export function loadCode(code) {
  const d = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
  if (!d || !d.party || !d.words) throw new Error('bad code');
  S = migrate(d); save();
}

// ---- creatures
export function makeMon(sp, lvl) { const s = SPECIES[sp]; return { sp, lvl, xp: 0, hp: hpAt(s, lvl) }; }
export const maxHp = m => hpAt(SPECIES[m.sp], m.lvl);
export const atk = m => atkAt(SPECIES[m.sp], m.lvl);
export const monName = m => SPECIES[m.sp].name;
export const lead = () => S.party.find(m => m.hp > 0);
export function healAll() { S.party.forEach(m => { m.hp = maxHp(m); }); }
export function addMon(m) {
  S.caught[m.sp] = true; S.seen[m.sp] = true;
  if (S.party.length < 6) { S.party.push(m); return 'party'; }
  S.box.push(m); return 'box';
}
// Give XP; returns messages about level-ups and evolutions.
export function giveXp(m, n) {
  const out = []; m.xp += n;
  while (m.xp >= xpNeed(m.lvl)) {
    m.xp -= xpNeed(m.lvl); const before = maxHp(m); m.lvl++; m.hp += maxHp(m) - before;
    out.push(`${monName(m)} grew to level ${m.lvl}!`);
    const evo = SPECIES[m.sp].evo;
    if (evo && m.lvl >= evo[1]) {
      const old = monName(m); const frac = m.hp / maxHp(m); m.sp = evo[0]; m.hp = Math.max(1, Math.round(maxHp(m) * frac));
      S.caught[m.sp] = true; S.seen[m.sp] = true;
      out.push({ evolve: true, text: `What's this? ${old} evolved into ${monName(m)}!` });
    }
  }
  return out;
}
export const flag = f => {
  if (f === 'team2') return S.party.length + S.box.length >= 2;
  return !!S.flags[f];
};
