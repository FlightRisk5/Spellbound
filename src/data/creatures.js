// Creature species, types and moves.
// Placeholder art: each species uses an emoji until the art phase.

export const TYPES = {
  sea:   { name: 'Sea',   color: '#3fa7e8', beats: 'forge' },
  forge: { name: 'Forge', color: '#ff7a3d', beats: 'wild' },
  wild:  { name: 'Wild',  color: '#58c15a', beats: 'sea' },
  sky:   { name: 'Sky',   color: '#9fd3ff', beats: 'earth' },
  earth: { name: 'Earth', color: '#c99a5b', beats: 'shade' },
  shade: { name: 'Shade', color: '#9b7bd9', beats: 'sky' },
};

export function typeMult(atk, def) {
  if (TYPES[atk].beats === def) return 1.5;
  if (TYPES[def].beats === atk) return 0.67;
  return 1;
}

// Quick, Power and Ultimate move names for each type.
export const MOVES = {
  sea: ['Splash', 'Tidal Crash', 'Maelstrom'],
  forge: ['Ember', 'Flame Burst', 'Inferno'],
  wild: ['Bramble Lash', 'Thorn Rush', 'Wild Roar'],
  sky: ['Gust', 'Talon Dive', 'Cyclone'],
  earth: ['Pebble Toss', 'Rockslide', 'Earthquake'],
  shade: ['Shade Swipe', 'Night Pounce', 'Eclipse'],
};

// hp/atk are base values; evo = [species id, level]; catch = how easy to bind (1 = easy)
const S = (id, name, type, e, hp, atk, xp, catchRate, myth, evo) => ({ id, name, type, e, hp, atk, xp, catch: catchRate, myth, evo });

export const SPECIES = Object.fromEntries([
  // starters
  S('hippofoal', 'Hippocamp Foal', 'sea', '🐴', 34, 11, 10, 0.5, 'A hippocampus is horse in front and fish behind. In Greek myth they pulled the chariot of Poseidon, god of the sea.', ['hippocamp', 10]),
  S('hippocamp', 'Hippocamp', 'sea', '🐎', 42, 13, 14, 0.4, 'Grown hippocamps race dolphins across the waves.', ['seasteed', 28]),
  S('seasteed', "Poseidon's Steed", 'sea', '🦄', 52, 16, 20, 0.3, 'Only the bravest heroes are allowed to ride one.'),
  S('phoenixchick', 'Phoenix Chick', 'forge', '🐤', 30, 12, 10, 0.5, 'The ancient Greek writer Herodotus described the phoenix, a bird that is reborn from its own ashes.', ['phoenix', 10]),
  S('phoenix', 'Phoenix', 'forge', '🐦', 38, 14, 14, 0.4, 'Its feathers glow like coals in a forge.', ['sunphoenix', 28]),
  S('sunphoenix', 'Sun Phoenix', 'forge', '🦅', 47, 17, 20, 0.3, 'Said to fly so high it touches the chariot of the sun.'),
  S('nemeancub', 'Nemean Cub', 'wild', '🦁', 36, 11, 10, 0.5, 'The Nemean lion had golden fur that no blade could cut. Heracles faced it as his first labor.', ['nemean', 10]),
  S('nemean', 'Nemean Lion', 'wild', '🦁', 45, 13, 14, 0.4, 'Its roar can be heard across three valleys.', ['goldnemean', 28]),
  S('goldnemean', 'Golden Nemean', 'wild', '🦁', 55, 16, 20, 0.3, 'A legend made real: fur of living gold.'),
  // Athens and Marathon Road
  S('glaux', 'Glaux', 'sky', '🦉', 28, 10, 8, 1, 'Glaux is the ancient Greek word for owl. The little owl was the symbol of Athena, and Athens put it on its silver coins.'),
  S('satyrkid', 'Satyr Kid', 'wild', '🐐', 30, 10, 8, 1, 'Satyrs are woodland spirits with the legs of a goat who love music and mischief.', ['satyr', 16]),
  S('satyr', 'Satyr', 'wild', '🐐', 40, 13, 13, 0.6, 'Satyrs followed Dionysus, playing pipes and dancing in the hills.'),
  S('dryadsprout', 'Dryad Sprout', 'wild', '🌱', 32, 9, 8, 1, 'Dryads are nymphs who live in trees. If their tree is healthy, so are they.', ['dryad', 16]),
  S('dryad', 'Dryad', 'wild', '🌳', 42, 12, 13, 0.6, 'An olive dryad watches over the groves of Athena.'),
  S('harpychick', 'Harpy Chick', 'sky', '🦜', 27, 11, 8, 0.9, 'Harpies were swift wind spirits with wings, known for snatching things away.', ['harpy', 18]),
  S('harpy', 'Harpy', 'sky', '🦚', 37, 14, 13, 0.6, 'The harpies troubled King Phineus until two winged heroes chased them off.'),
  S('myrmidant', 'Myrmidon Ant', 'earth', '🐜', 30, 10, 8, 1, 'In one myth, Zeus turned ants into people called the Myrmidons. They later fought beside Achilles at Troy.', ['myrmidon', 16]),
  S('myrmidon', 'Myrmidon', 'earth', '🪲', 41, 13, 13, 0.6, 'Tough, loyal and always marching in a line.'),
].map(s => [s.id, s]));

export const STARTERS = ['hippofoal', 'phoenixchick', 'nemeancub'];

// Rival picks the starter strong against yours.
export function rivalStarter(mine) {
  return { hippofoal: 'nemeancub', phoenixchick: 'hippofoal', nemeancub: 'phoenixchick' }[mine];
}

export const hpAt = (sp, lvl) => Math.round(sp.hp * (1 + lvl * 0.18));
export const atkAt = (sp, lvl) => sp.atk * (1 + lvl * 0.12);
export const xpNeed = lvl => 15 + lvl * 10;
