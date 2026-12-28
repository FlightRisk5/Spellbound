// Game state, saving and creature helpers.
import { SPECIES, hpAt, atkAt, xpNeed } from '../data/creatures.js';
import { ALL_ITEM_IDS } from '../data/items.js';

// ---- player profiles: each player has a name, a game and a grade level, and their own save.
const LEGACY = 'spellbound-olympus-v1', PKEY = 'spellbound-profiles';
export const saveKey = id => `${LEGACY}:${id}`;
let KEY = LEGACY;
export let S = null, profile = null;

export function profiles() {
  let list = [];
  try { list = JSON.parse(localStorage.getItem(PKEY) || '[]'); } catch (e) {}
  // A save from before profiles existed becomes the first player.
  try {
    const old = localStorage.getItem(LEGACY);
    if (old && !list.length) {
      const d = JSON.parse(old), p = { id: 'p' + Date.now().toString(36), name: d.name || 'Player 1', game: 'olympus', grade: 6 };
      localStorage.setItem(saveKey(p.id), old); localStorage.removeItem(LEGACY); list = [p]; writeProfiles(list);
    }
  } catch (e) {}
  return list;
}
function writeProfiles(list) { try { localStorage.setItem(PKEY, JSON.stringify(list)); } catch (e) {} }
export function addProfile(name, game, grade) { const list = profiles(); const p = { id: 'p' + Date.now().toString(36), name, game, grade }; list.push(p); writeProfiles(list); return p; }
export function updateProfile(id, changes) { const list = profiles(); const p = list.find(x => x.id === id); if (p) Object.assign(p, changes); writeProfiles(list); return p; }
export function removeProfile(id) {
  writeProfiles(profiles().filter(p => p.id !== id));
  try { localStorage.removeItem(saveKey(id)); localStorage.removeItem('princess-spell-v1:' + id); } catch (e) {}
}
export function selectProfile(id) { profile = profiles().find(p => p.id === id) || null; KEY = profile ? saveKey(id) : LEGACY; return profile; }
export function lastPlayed(id) { try { const raw = localStorage.getItem(saveKey(id)) || localStorage.getItem('princess-spell-v1:' + id); return raw ? JSON.parse(raw).t || 0 : 0; } catch (e) { return 0; } }

export function freshState(name, grade = 6, game = 'olympus') {
  return {
    v: 1, name, grade, game, mode: 'normal', tone: 0, flags: {}, map: 'home', x: 6, y: 4, dir: 'down',
    party: [], box: [], bag: Object.fromEntries(ALL_ITEM_IDS.map(k => [k, 0])),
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
  const f = freshState(s.name, s.grade ?? (profile && profile.grade) ?? 6, s.game || (profile && profile.game) || 'olympus');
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
