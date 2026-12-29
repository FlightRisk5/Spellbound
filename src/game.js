// Which game is being played. Both games share one engine; everything that differs lives here.
import { MAPS, OLYMPUS_MAPS } from './data/maps.js';
import { PRINCESS_MAPS } from './data/princessMaps.js';
import { useItems } from './data/items.js';
import { setGrade, BANKS } from './data/words.js';
import { STARTERS, PRINCESS_STARTERS } from './data/creatures.js';

export const fmt = (t, o) => t.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');

const OLYMPUS = {
  id: 'olympus', title: 'Spellbound', maps: OLYMPUS_MAPS, starters: STARTERS, input: 'type', typesOn: true, speedOn: true, readAloud: false,
  // word tiers by region: [quick, power, ultimate]
  tiers: r => ({ 1: [[1], [2], [2]], 2: [[1], [2], [2]], 3: [[1], [2], [2]], 4: [[1, 2], [2, 3], [3]], 5: [[1, 2], [2, 3], [3]], 6: [[2], [3], [3]], 7: [[2], [3], [3]], 8: [[2, 3], [3, 4], [4]], 9: [[2, 3], [3, 4], [4]], 10: [[3], [4, 5], [5]] })[r] || [[1], [2], [2]],
  ultOk: (lvl, region) => region >= 4, ultLocked: 'Unlocks past Delphi',
  moves: null, moveDesc: ['Quick: easier word', 'Power: harder word', 'Ultimate: sentence'],
  bindTiers: lvl => (lvl < 5 ? [1] : [1, 2]),
  money: 'drachmas', heroLook: () => 'hero',
  labels: { team: 'Team', bag: 'Bag', journal: 'Journal', souvenirs: 'Souvenirs' },
  text: {
    wild: 'A wild {x} appeared!', wildFoe: 'The wild {x}', defeated: '{x} was defeated!', foeAttack: '{x} used {m}!',
    tired: '{x} is too tired to go on!', lose: 'Your whole team is worn out! You hurry back to the shrine.',
    bindStart: 'You unroll a binding scroll. Spell the word to bind the creature!', bindGlow: 'The scroll glows and wraps around it...', bindFizzle: 'The scroll fizzled!',
    caught: 'Gotcha! {x} was bound and joined your team!', caughtBox: 'Gotcha! {x} was bound and sent to rest at the shrine!', broke: 'Oh no! {x} broke free!',
    go: 'Go, {x}!', switchTo: 'Switch to which creature?', next: 'Choose your next creature.', pickStarter: 'Choose your first creature',
  },
};

const PRINCESS = {
  id: 'princess', title: 'Princess Spell Quest', maps: PRINCESS_MAPS, starters: PRINCESS_STARTERS, input: 'tiles', typesOn: false, speedOn: false, readAloud: true,
  decoys: { q: 1, p: 2, u: 3 },
  tiers: r => ({ 1: [[1], [2], [3]], 2: [[1, 2], [2], [3]], 3: [[2], [2, 3], [3]], 4: [[2], [3], [3, 4]], 5: [[2, 3], [3, 4], [4, 5]] })[r] || [[1], [2], [3]],
  ultOk: lvl => lvl >= 7, ultLocked: 'Opens at level 7',
  moves: ['Sparkle', 'Flower Blast', 'Rainbow Magic'], moveDesc: ['Short word', 'Bigger word', 'Hardest word'],
  bindTiers: lvl => (lvl < 6 ? [1, 2] : [2]),
  money: 'coins', heroLook: S => 'princess' + (S.tone || 0),
  labels: { team: 'Friends', bag: 'Bag', journal: 'Friends Book', souvenirs: 'Stickers' },
  text: {
    wild: 'A grumpy {x} is under a spell!', wildFoe: 'The grumpy {x}', defeated: 'The spell is broken! {x} is happy again.', foeAttack: '{x} bumped your friend!',
    tired: '{x} is sleepy and needs a nap!', lose: 'All your friends are sleepy! Back to the fairy fountain.',
    bindStart: 'You hold out a friendship ribbon. Spell the word to make friends!', bindGlow: 'The ribbon sparkles...', bindFizzle: 'The ribbon slipped away!',
    caught: 'Yay! {x} is your friend now!', caughtBox: 'Yay! {x} is your friend! Your team is full, so {x} will wait at the fountain.', broke: 'Not yet! {x} still feels grumpy.',
    go: 'Go, {x}!', switchTo: 'Which friend should help?', next: 'Which friend should help next?', pickStarter: 'Choose your first friend',
  },
};

export const G = { ...OLYMPUS };
// grade: 0 (kindergarten) to 8. mode: 'normal' or 'advanced'.
// Young players (K-2) tap letter tiles and hear everything read aloud; 3rd grade and up type, in either game.
export function setGame(id, grade, mode = 'normal') {
  const cfg = id === 'princess' ? PRINCESS : OLYMPUS;
  for (const k in G) delete G[k]; Object.assign(G, cfg);
  for (const k in MAPS) delete MAPS[k]; Object.assign(MAPS, cfg.maps);
  useItems(cfg.id);
  grade = BANKS[grade] ? +grade : (id === 'princess' ? 0 : 6);
  setGrade(grade);
  G.grade = grade; G.advanced = mode === 'advanced';
  G.input = grade <= 2 ? 'tiles' : 'type';
  G.readAloud = id === 'princess' || grade <= 2;
  G.speedOn = grade >= 3;
  G.decoys = G.advanced ? { q: 3, p: 4, u: 5 } : { q: 1, p: 2, u: 3 };
  G.pictures = !G.advanced;
}
// Word levels for an attack: Advanced mode moves every level up one, capped at the bank's hardest level.
export function levels(list) {
  const max = BANKS[G.grade]?.maxTier || 5;
  return [...new Set(list.map(t => Math.min(max, t + (G.advanced ? 1 : 0))))];
}
