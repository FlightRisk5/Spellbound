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
  // Marathon, Parnassus Trail and Delphi
  S('bullcalf', 'Bull Calf', 'earth', '🐂', 34, 11, 9, 0.9, 'Legend says a wild bull terrorized the plain of Marathon until the hero Theseus captured it.', ['marathonbull', 20]),
  S('marathonbull', 'Marathon Bull', 'earth', '🐃', 46, 15, 15, 0.5, 'Strong enough to plow a whole field in one morning.'),
  S('korax', 'Korax', 'sky', '🪶', 29, 12, 9, 0.9, 'Korax is the ancient Greek word for raven. In one myth, ravens were messengers for Apollo, god of light and music.'),
  S('pythonling', 'Python Hatchling', 'earth', '🐍', 32, 12, 10, 0.8, 'In myth, a giant serpent called Python guarded Delphi until Apollo defeated it. The Oracle\'s priestess, the Pythia, was named after it.', ['python', 22]),
  S('python', 'Python', 'earth', '🐲', 45, 15, 16, 0.5, 'Coils around a whole temple column to take a nap.'),
  S('laurelnymph', 'Laurel Nymph', 'wild', '🌿', 31, 12, 10, 0.8, 'In myth, the nymph Daphne turned into a laurel tree. Apollo made the laurel his sacred plant, and winners wore laurel crowns.', ['laurelguard', 22]),
  S('laurelguard', 'Laurel Guardian', 'wild', '🪴', 44, 15, 16, 0.5, 'Its leaves are woven into crowns for champions.'),
  S('naiad', 'Naiad', 'sea', '💧', 31, 12, 10, 0.8, 'Naiads are nymphs of springs, rivers and fountains. Each one watches over her own stream.', ['castalia', 22]),
  S('castalia', 'Castalian Naiad', 'sea', '🧜', 44, 15, 16, 0.5, 'Guardian of the sacred spring at Delphi.'),
  S('sphinxkit', 'Sphinx Kit', 'earth', '🐈', 33, 13, 12, 0.5, 'The sphinx of Greek myth had a lion\'s body and wings, and asked travelers a famous riddle.', ['sphinx', 24]),
  S('sphinx', 'Sphinx', 'earth', '🐆', 48, 16, 18, 0.35, 'Answer its riddle correctly, and it lets you pass.'),
  // Chapter 3: Gulf Road, Corinth, the Arcadian Pass and Sparta
  S('tritonling', 'Tritonling', 'sea', '🐬', 33, 13, 11, 0.8, 'In myth, Triton was a son of Poseidon. He blew into a big conch shell to calm the waves or stir them up.', ['triton', 26]),
  S('triton', 'Triton', 'sea', '🐚', 47, 16, 17, 0.45, 'One blast on its conch shell can be heard across the whole gulf.'),
  S('pegafoal', 'Pegasus Foal', 'sky', '🪽', 32, 14, 13, 0.5, 'In myth, the hero Bellerophon tamed the winged horse Pegasus at a spring in Corinth. Corinth put Pegasus on its silver coins.', ['pegasus', 28]),
  S('pegasus', 'Pegasus', 'sky', '🦄', 48, 17, 19, 0.3, 'Legend says Zeus turned Pegasus into a group of stars. You can still find it in the night sky.'),
  S('boarlet', 'Boarlet', 'earth', '🐗', 35, 13, 11, 0.8, 'In myth, a giant boar lived on Mount Erymanthos in Arcadia. Catching it alive was one of the labors of Heracles.', ['erymanthian', 28]),
  S('erymanthian', 'Erymanthian Boar', 'earth', '🐗', 50, 17, 18, 0.4, 'Heracles chased it into deep snow until it was too tired to run.'),
  S('stymphchick', 'Stymphalian Chick', 'forge', '🐥', 31, 14, 11, 0.8, 'In myth, birds with bronze feathers lived around Lake Stymphalia. Heracles scared them off with a bronze rattle.', ['stymphalian', 26]),
  S('stymphalian', 'Stymphalian Bird', 'forge', '🦅', 45, 17, 17, 0.45, 'Its bronze feathers clang like cymbals when it flies.'),
  S('goldhind', 'Golden Hind', 'wild', '🦌', 40, 15, 16, 0.35, 'In myth, the Ceryneian Hind was a deer with golden antlers, sacred to the goddess Artemis. Heracles chased it for a whole year.'),
  S('laconpup', 'Laconian Pup', 'wild', '🐕', 34, 13, 11, 0.8, 'This one is real history! Laconian hounds were hunting dogs from the land around Sparta. Ancient writers praised their speed and sharp noses.', ['laconhound', 26]),
  S('laconhound', 'Laconian Hound', 'wild', '🐕‍🦺', 48, 16, 17, 0.45, 'Fast, loyal and never gives up the chase.'),
].map(s => [s.id, s]));

Object.values(SPECIES).forEach(sp => { sp.game = 'olympus'; });

// ---- Princess Spell Quest: forest friends you can befriend (catch < 1) and monsters you can't (catch 0).
const P = (id, name, e, hp, atk, xp, catchRate, about, evo, filter) => ({ id: 'p_' + id, name, type: catchRate ? 'wild' : 'shade', e, hp, atk, xp, catch: catchRate, myth: about, evo: evo && ['p_' + evo[0], evo[1]], filter, game: 'princess' });
[
  P('bunny', 'Bramble', '🐰', 34, 11, 10, 0.5, 'A brave little bunny with very good ears.', ['moonbunny', 8]),
  P('moonbunny', 'Moonbeam Bramble', '🐰', 42, 13, 14, 0.4, 'Her fur glows softly at night.', ['starbunny', 16]),
  P('starbunny', 'Starlight Bramble', '🐰', 52, 16, 20, 0.3, 'She can hop all the way to the stars.'),
  P('fawn', 'Fern', '🦌', 36, 10, 10, 0.5, 'A gentle fawn whose hooves make flowers grow.', ['glimfawn', 8]),
  P('glimfawn', 'Glimmer Fern', '🦌', 45, 12, 14, 0.4, 'Flowers bloom wherever she walks.', ['crystalfawn', 16]),
  P('crystalfawn', 'Crystal Fern', '🦌', 55, 15, 20, 0.3, 'Her antlers sparkle like ice.'),
  P('hedgehog', 'Pip', '🦔', 32, 12, 10, 0.5, 'A tiny hedgehog with a big, brave heart.', ['sparklepip', 8]),
  P('sparklepip', 'Sparkle Pip', '🦔', 40, 14, 14, 0.4, 'His spikes twinkle like candy.', ['rainbowpip', 16]),
  P('rainbowpip', 'Rainbow Pip', '🦔', 50, 17, 20, 0.3, 'Every spike is a different color.'),
  P('bluebird', 'Bluebird', '🐦', 26, 10, 8, 1, 'Sings a wake-up song every morning.'),
  P('butterfly', 'Butterfly', '🦋', 24, 10, 8, 1, 'Her wings shimmer like a rainbow.'),
  P('squirrel', 'Squirrel', '🐿️', 28, 10, 8, 1, 'Knows where every acorn is hidden.'),
  P('mouse', 'Mouse', '🐭', 25, 11, 8, 1, 'Small, quick and very good at hiding.'),
  P('kitten', 'Kitten', '🐱', 28, 11, 9, 0.9, 'Loves naps in the sunshine.'),
  P('puppy', 'Puppy', '🐶', 30, 11, 9, 0.9, 'Wags its tail at everyone.'),
  P('frog', 'Frog', '🐸', 28, 11, 9, 1, 'Jumps from lily pad to lily pad.'),
  P('turtle', 'Turtle', '🐢', 36, 9, 9, 0.9, 'Slow and steady and very wise.'),
  P('swan', 'Swan', '🦢', 30, 12, 10, 0.8, 'Glides across Sparkle Lake.'),
  P('duck', 'Duck', '🦆', 28, 11, 9, 1, 'Quacks a happy hello.'),
  P('owl', 'Owl', '🦉', 30, 12, 10, 0.8, 'Stays up all night watching the stars.'),
  P('fox', 'Fox', '🦊', 30, 13, 10, 0.8, 'A clever fox with a fluffy tail.'),
  P('badger', 'Badger', '🦡', 36, 12, 10, 0.8, 'Digs tunnels under the whole forest.'),
  P('raccoon', 'Raccoon', '🦝', 32, 12, 10, 0.8, 'Wears a little mask, but is very friendly.'),
  P('unicorn', 'Opal the Unicorn', '🦄', 50, 17, 20, 0.2, 'The magical unicorn who was trapped in Thornwood Castle.'),
  // monsters (cannot be befriended)
  P('gloop', 'Gloop the Slime', '👾', 26, 10, 9, 0, 'A wobbly, giggly slime.'),
  P('nightbat', 'Night Bat', '🦇', 26, 11, 9, 0, 'Flaps around in the dark.'),
  P('webby', 'Webby Spider', '🕷️', 28, 11, 9, 0, 'Spins sticky webs across the path.'),
  P('goblin', 'Grumble Goblin', '👺', 40, 12, 14, 0, 'Grumbles all day long.'),
  P('snail', 'Sludge Snail', '🐌', 34, 10, 10, 0, 'Leaves a slimy trail.'),
  P('boar', 'Bully Boar', '🐗', 34, 12, 10, 0, 'Pushes everyone around.'),
  P('rat', 'Rascal Rat', '🐀', 30, 12, 10, 0, 'Steals cheese from the mice.'),
  P('ogre', 'Ogre Bogg', '👹', 50, 13, 16, 0, 'A big, grumpy ogre who lives in a cave.'),
  P('croc', 'Snappy Croc', '🐊', 38, 13, 11, 0, 'Snap, snap, snap!'),
  P('snake', 'Hissy Snake', '🐍', 34, 13, 11, 0, 'Hisses at anyone who walks by.'),
  P('crabby', 'Crabby Claws', '🦀', 36, 13, 11, 0, 'Always in a bad mood.'),
  P('octo', 'Muddy Octo', '🐙', 55, 14, 18, 0, 'Splashes mud with all eight arms.'),
  P('wolf', 'Howl Wolf', '🐺', 40, 14, 12, 0, 'Howls at the moon.'),
  P('ghost', 'Boo Ghost', '👻', 36, 15, 12, 0, 'Boo! Just kidding. Mostly.'),
  P('gloom', 'Gloom Dragon', '🐲', 62, 15, 20, 0, 'A dragon who forgot how to smile.'),
  P('knight1', 'Sir Grumble', '🤺', 50, 15, 16, 0, 'An evil knight of Thornwood.', null, 'grayscale(1) brightness(.55) sepia(1) hue-rotate(220deg) saturate(3)'),
  P('knight2', 'Sir Sulk', '🤺', 50, 15, 16, 0, 'An evil knight of Thornwood.', null, 'grayscale(1) brightness(.6) sepia(1) hue-rotate(320deg) saturate(3)'),
  P('knight3', 'Sir Thorn', '🤺', 52, 16, 16, 0, 'An evil knight of Thornwood.', null, 'grayscale(1) brightness(.5) sepia(1) hue-rotate(80deg) saturate(2)'),
  P('shadow', 'The Shadow Knight', '🤺', 70, 17, 24, 0, 'The leader of the evil knights.', null, 'grayscale(1) brightness(.35)'),
].forEach(sp => { SPECIES[sp.id] = sp; });
export const PRINCESS_STARTERS = ['p_bunny', 'p_fawn', 'p_hedgehog'];

// Which form a creature is in at a given level (trainers use this for evolved teams).
export function formAt(sp, lvl) { let s = sp; while (SPECIES[s].evo && lvl >= SPECIES[s].evo[1]) s = SPECIES[s].evo[0]; return s; }

export const STARTERS = ['hippofoal', 'phoenixchick', 'nemeancub'];

// Rival picks the starter strong against yours.
export function rivalStarter(mine) {
  return { hippofoal: 'nemeancub', phoenixchick: 'hippofoal', nemeancub: 'phoenixchick' }[mine];
}

export const hpAt = (sp, lvl) => Math.round(sp.hp * (1 + lvl * 0.18));
export const atkAt = (sp, lvl) => sp.atk * (1 + lvl * 0.12);
export const xpNeed = lvl => 15 + lvl * 10;
