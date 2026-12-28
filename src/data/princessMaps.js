// Princess Spell Quest world. Each land's boss stands on the only path onward and holds a Crown Jewel.
import { grid, rect, border, set, building, room, done, market } from './maps.js';

const em = (id, x, y, emoji, dir, extra) => ({ id, x, y, emoji, look: 'guard', dir, ...extra });

function throne() {
  const { g, ex } = room(13, 11);
  [3, 5, 7].forEach(y => { set(g, 1, y, 'C'); set(g, 11, y, 'C'); });
  rect(g, 6, 3, 1, 7, 'r'); rect(g, 4, 2, 5, 1, 'r');
  return { name: 'Rosewood Castle', region: 1, bg: 'castle', indoor: true, grid: done(g),
    warps: [{ x: ex, y: 10, to: 'rosewood', tx: 15, ty: 7, dir: 'down' }], signs: [],
    npcs: [
      { id: 'queen', x: 6, y: 2, look: 'queen', dir: 'down', script: 'queen' },
      { id: 'lumi', x: 4, y: 5, look: 'fairy', dir: 'right', script: 'lumi' },
    ] };
}

function rosewood() {
  const g = grid(30, 22, '.');
  border(g, 'T');
  rect(g, 9, 1, 12, 6, 'K'); rect(g, 9, 1, 1, 1, '^'); rect(g, 20, 1, 1, 1, '^'); set(g, 15, 6, 'D');  // castle
  rect(g, 11, 9, 9, 7, ':'); set(g, 17, 11, 'f');                                                    // courtyard and fountain
  rect(g, 15, 7, 1, 14, '='); rect(g, 1, 12, 29, 1, '='); set(g, 6, 12, '=');
  building(g, 4, 9, 5, 3, 6);                                                                        // market
  building(g, 22, 8, 5, 3, null); building(g, 3, 16, 5, 3, null); building(g, 21, 16, 6, 3, null);   // houses
  [[3, 3], [6, 4], [24, 3], [27, 5], [2, 7], [11, 19], [26, 20], [8, 20]].forEach(([x, y]) => set(g, x, y, 'T'));
  [[4, 2], [7, 3], [23, 5], [26, 3], [9, 8], [21, 7], [9, 15], [24, 14], [12, 17], [18, 18], [2, 14]].forEach(([x, y]) => set(g, x, y, '*'));
  set(g, 16, 7, 'S'); set(g, 27, 11, 'S'); set(g, 7, 13, 'S');
  return { name: 'Rosewood', region: 1, bg: 'garden', grid: done(g),
    warps: [{ x: 15, y: 6, to: 'throne', tx: 6, ty: 9, dir: 'up' }, { x: 6, y: 11, to: 'market_r', tx: 4, ty: 6, dir: 'up' }, { x: 29, y: 12, to: 'meadow', tx: 1, ty: 10, dir: 'right' }],
    signs: [
      { x: 16, y: 7, text: ['Rosewood Castle. Home of the Queen.'] },
      { x: 27, y: 11, text: ['This way to Bluebell Meadow!'] },
      { x: 7, y: 13, text: ['The Rosewood Market. Snacks, ribbons and stickers!'] },
    ],
    npcs: [
      { id: 'eastguard', x: 28, y: 12, look: 'guard', dir: 'left', hideIf: 'starter', lines: ['Wait, Princess! It is not safe to go alone.', 'Talk to Fairy Lumi in the castle first.'] },
      { id: 'fairyR', x: 18, y: 11, look: 'fairy', dir: 'left', script: 'fountain', spawn: [17, 12] },
      { id: 'baker', x: 12, y: 14, look: 'baker', dir: 'right', lines: ['Good morning, Princess!', 'Visit the market for berry tarts. They help your friends feel better.'] },
      { id: 'kidR', x: 21, y: 13, look: 'kid', dir: 'left', lines: ['I saw a grumpy squirrel in Bluebell Meadow!', 'Princess magic can break the grumpy spell.'] },
      { id: 'grandma', x: 9, y: 13, look: 'old', dir: 'right', lines: ['Our fountain is magic.', 'If your friends get sleepy, the fountain fairy will help them.'] },
    ] };
}

function meadow() {
  const g = grid(40, 20, '.');
  border(g, 'T');
  rect(g, 4, 3, 7, 5, ','); rect(g, 13, 12, 8, 5, ','); rect(g, 24, 3, 8, 5, ','); rect(g, 26, 13, 7, 4, ',');
  rect(g, 0, 10, 40, 1, '='); rect(g, 36, 1, 1, 18, 'T'); set(g, 36, 10, '=');
  [[2, 2], [12, 3], [16, 6], [19, 3], [34, 4], [3, 15], [9, 16], [23, 16], [11, 14]].forEach(([x, y]) => set(g, x, y, 'T'));
  [[6, 12], [8, 13], [17, 8], [28, 11], [33, 12], [3, 6], [29, 2], [22, 9], [14, 9]].forEach(([x, y]) => set(g, x, y, '*'));
  set(g, 2, 9, 'S');
  return { name: 'Bluebell Meadow', region: 1, bg: 'meadow', grid: done(g),
    warps: [{ x: 0, y: 10, to: 'rosewood', tx: 28, ty: 12, dir: 'left' }, { x: 39, y: 10, to: 'hollow', tx: 1, ty: 10, dir: 'right' }],
    signs: [{ x: 2, y: 9, text: ['Bluebell Meadow. Grumpy friends hide in the tall grass!'] }],
    wild: { rate: 0.12, table: [['p_bluebird', 2, 4, 3], ['p_butterfly', 2, 4, 3], ['p_squirrel', 2, 4, 3], ['p_mouse', 3, 5, 2]] },
    npcs: [
      { id: 'ribbongift', x: 4, y: 9, look: 'woman', dir: 'down', script: 'ribbonGift' },
      em('gloop', 12, 9, '👾', 'down', { trainer: { name: 'Gloop the Slime', sight: 2, team: [['p_gloop', 3], ['p_nightbat', 3]], reward: 30, before: ['Blub blub! I want to play!'], after: ['Blub! You are good at spelling.'] } }),
      em('webby', 24, 11, '🕷️', 'up', { trainer: { name: 'Webby Spider', sight: 2, team: [['p_webby', 4], ['p_gloop', 4]], reward: 35, before: ['You are stuck in my web! Spell your way out!'], after: ['Oh no, you got out!'] } }),
      em('goblin', 36, 10, '👺', 'left', { hideIf: 'jewel1', trainer: { name: 'Grumble Goblin', sight: 3, team: [['p_goblin', 6], ['p_nightbat', 5]], reward: 60, flag: 'jewel1', laurel: 'Ruby',
        before: ['Grumble grumble! This is MY meadow!', 'I have the red Crown Jewel. You can not have it!'], after: ['Grumble... fine. Take the Ruby.', 'You got the Ruby! Now you can go to Mushroom Hollow.'] } }),
    ] };
}

function hollow() {
  const g = grid(28, 20, '.');
  border(g, 'T');
  rect(g, 0, 10, 15, 1, '='); rect(g, 14, 0, 1, 16, '='); rect(g, 14, 15, 6, 1, '=');
  rect(g, 7, 12, 5, 4, ':'); set(g, 9, 13, 'f');
  building(g, 17, 12, 5, 3, 19);
  rect(g, 2, 2, 8, 5, ','); rect(g, 19, 3, 6, 5, ',');
  [[3, 9], [4, 8], [11, 8], [17, 9], [22, 10], [24, 14], [3, 15], [5, 17], [10, 17], [23, 17], [12, 4], [16, 3]].forEach(([x, y]) => set(g, x, y, 'm'));
  [[6, 8], [20, 9], [25, 12], [8, 17]].forEach(([x, y]) => set(g, x, y, '*'));
  set(g, 13, 11, 'S');
  return { name: 'Mushroom Hollow', region: 2, bg: 'mushroom', grid: done(g),
    warps: [{ x: 0, y: 10, to: 'meadow', tx: 38, ty: 10, dir: 'left' }, { x: 14, y: 0, to: 'lake', tx: 14, ty: 28, dir: 'up' }, { x: 19, y: 14, to: 'market_h', tx: 4, ty: 6, dir: 'up' }],
    signs: [{ x: 13, y: 11, text: ['Mushroom Hollow. North: Sparkle Lake.'] }],
    wild: { rate: 0.12, table: [['p_kitten', 5, 7, 3], ['p_puppy', 5, 7, 3], ['p_mouse', 5, 7, 2], ['p_squirrel', 6, 8, 2]] },
    npcs: [
      { id: 'fairyH', x: 10, y: 13, look: 'fairy', dir: 'left', script: 'fountain', spawn: [9, 14] },
      em('mouse1', 4, 12, '🐭', 'right', { lines: ['Squeak! Welcome to Mushroom Hollow!', 'We mice live in the mushroom houses.'] }),
      em('mouse2', 23, 11, '🐭', 'left', { lines: ['A big ogre lives at the north gate.', 'He took the green Crown Jewel. Be brave!'] }),
      em('mouse3', 16, 6, '🐭', 'down', { lines: ['Our market sells Golden Ribbons.', 'They make it easier to make new friends!'] }),
      em('rat', 6, 9, '🐀', 'down', { trainer: { name: 'Rascal Rat', sight: 1, team: [['p_rat', 6], ['p_boar', 6]], reward: 45, before: ['I took all the cheese! Hee hee!'], after: ['Okay, okay. I will give the cheese back.'] } }),
      em('snail', 12, 11, '🐌', 'up', { trainer: { name: 'Sludge Snail', sight: 1, team: [['p_snail', 7]], reward: 40, before: ['Sloooow down. Battle me!'], after: ['You are too fast for me.'] } }),
      em('ogre', 14, 1, '👹', 'down', { hideIf: 'jewel2', trainer: { name: 'Ogre Bogg', sight: 3, team: [['p_ogre', 9], ['p_boar', 8]], reward: 80, flag: 'jewel2', laurel: 'Emerald',
        before: ['ROAR! Who is there?', 'Nobody gets my shiny green jewel!'], after: ['You are a good speller. Here is the Emerald.', 'You got the Emerald! Now you can go to Sparkle Lake.'] } }),
    ] };
}

function lake() {
  const g = grid(30, 30, '.');
  border(g, 'T');
  rect(g, 4, 6, 22, 18, '~');
  rect(g, 14, 25, 1, 5, '='); rect(g, 2, 25, 13, 1, '='); rect(g, 2, 4, 1, 22, '='); rect(g, 2, 4, 13, 1, '='); rect(g, 14, 0, 1, 5, '=');
  [[7, 9], [12, 12], [18, 8], [22, 15], [9, 18], [16, 20], [20, 11], [6, 14]].forEach(([x, y]) => set(g, x, y, 'p'));
  rect(g, 16, 25, 10, 3, ','); rect(g, 3, 1, 10, 2, ','); rect(g, 27, 6, 2, 16, ',');
  set(g, 6, 27, 'f'); set(g, 1, 3, 'T');
  return { name: 'Sparkle Lake', region: 3, bg: 'lake', grid: done(g),
    warps: [{ x: 14, y: 29, to: 'hollow', tx: 14, ty: 1, dir: 'down' }, { x: 14, y: 0, to: 'woods', tx: 1, ty: 11, dir: 'up' }],
    signs: [],
    wild: { rate: 0.12, table: [['p_frog', 7, 9, 3], ['p_duck', 7, 9, 3], ['p_turtle', 8, 10, 2], ['p_swan', 8, 10, 2]] },
    npcs: [
      { id: 'fairyL', x: 7, y: 27, look: 'fairy', dir: 'left', script: 'fountain', spawn: [6, 26] },
      em('croc', 8, 26, '🐊', 'up', { trainer: { name: 'Snappy Croc', sight: 1, team: [['p_croc', 9]], reward: 50, before: ['Snap snap! I am hungry for words!'], after: ['Snap... you win.'] } }),
      em('snake', 3, 15, '🐍', 'left', { trainer: { name: 'Hissy Snake', sight: 1, team: [['p_snake', 9], ['p_crabby', 9]], reward: 55, before: ['Hisssss! Spell if you can!'], after: ['Hiss... good job.'] } }),
      em('crab', 9, 5, '🦀', 'up', { trainer: { name: 'Crabby Claws', sight: 1, team: [['p_crabby', 10], ['p_croc', 10]], reward: 60, before: ['Pinch pinch! I am very crabby today!'], after: ['I feel a little less crabby now.'] } }),
      em('octo', 14, 1, '🐙', 'down', { hideIf: 'jewel3', trainer: { name: 'Muddy Octo', sight: 2, team: [['p_octo', 12], ['p_croc', 11]], reward: 100, flag: 'jewel3', laurel: 'Sapphire',
        before: ['Splish splash! I muddied the whole lake!', 'The blue jewel is mine!'], after: ['Glub... you win. The lake can sparkle again.', 'You got the Sapphire! Now you can go to Whispering Woods.'] } }),
    ] };
}

function woods() {
  const g = grid(36, 22, '.');
  border(g, 'T');
  rect(g, 0, 11, 36, 1, '=');
  rect(g, 4, 3, 8, 5, ','); rect(g, 14, 14, 8, 5, ','); rect(g, 24, 4, 7, 5, ',');
  for (let i = 0; i < 26; i++) { const x = 2 + (i * 7) % 32, y = 1 + (i * 5) % 20; if (y !== 11 && y !== 10 && y !== 12 && g[y][x] === '.') set(g, x, y, 'T'); }
  rect(g, 34, 1, 1, 20, 'T'); set(g, 34, 11, '='); set(g, 17, 8, 'f');
  return { name: 'Whispering Woods', region: 4, bg: 'woods', grid: done(g),
    warps: [{ x: 0, y: 11, to: 'lake', tx: 14, ty: 1, dir: 'left' }, { x: 35, y: 11, to: 'thornwood', tx: 7, ty: 20, dir: 'up' }],
    signs: [],
    wild: { rate: 0.12, table: [['p_owl', 10, 12, 3], ['p_fox', 10, 12, 3], ['p_badger', 11, 13, 2], ['p_raccoon', 11, 13, 2]] },
    npcs: [
      { id: 'fairyW', x: 18, y: 8, look: 'fairy', dir: 'left', script: 'fountain', spawn: [17, 9] },
      em('wolf', 10, 10, '🐺', 'down', { trainer: { name: 'Howl Wolf', sight: 1, team: [['p_wolf', 12], ['p_nightbat', 12]], reward: 70, before: ['Awoooo! Spell or be howled at!'], after: ['Awoo... nice spelling.'] } }),
      em('ghost', 20, 12, '👻', 'up', { trainer: { name: 'Boo Ghost', sight: 1, team: [['p_ghost', 13], ['p_webby', 12]], reward: 75, before: ['Boo! Did I scare you? Let us battle!'], after: ['You are not scared of anything!'] } }),
      { id: 'witch', x: 27, y: 10, look: 'witch', dir: 'down', trainer: { name: 'Bramble Witch', sight: 1, team: [['p_wolf', 13], ['p_ghost', 13], ['p_snake', 13]], reward: 90, before: ['Hee hee! My spells are strong. Are yours?'], after: ['Your word magic is stronger than mine!'] } },
      em('gloom', 34, 11, '🐲', 'left', { hideIf: 'jewel4', trainer: { name: 'Gloom Dragon', sight: 3, team: [['p_gloom', 15], ['p_ghost', 13]], reward: 120, flag: 'jewel4', laurel: 'Amethyst',
        before: ['Grrr. I am the Gloom Dragon.', 'I keep the purple jewel. I forgot how to smile.'], after: ['You know what? I am smiling now. Thank you!', 'You got the Amethyst! Thornwood Castle is just ahead.'] } }),
    ] };
}

function thornwood() {
  const { g, ex } = room(15, 22);
  for (let y = 4; y <= 18; y += 2) { set(g, 2, y, 'C'); set(g, 12, y, 'C'); }
  rect(g, 7, 3, 1, 18, 'r');
  return { name: 'Thornwood Castle', region: 5, bg: 'dark', indoor: true, grid: done(g),
    warps: [{ x: ex, y: 21, to: 'woods', tx: 33, ty: 11, dir: 'left' }], signs: [],
    npcs: [
      { id: 'k1', x: 5, y: 17, look: 'dknight', dir: 'right', trainer: { name: 'Sir Grumble', sight: 2, team: [['p_knight1', 14], ['p_wolf', 13]], reward: 90, before: ['Halt! No princesses allowed!'], after: ['Hmph. Go on, then.'] } },
      { id: 'k2', x: 9, y: 12, look: 'dknight', dir: 'left', trainer: { name: 'Sir Sulk', sight: 2, team: [['p_knight2', 15], ['p_ghost', 14]], reward: 95, before: ['I am Sir Sulk. I never smile!'], after: ['Maybe I will smile. Just a little.'] } },
      { id: 'k3', x: 5, y: 7, look: 'dknight', dir: 'right', trainer: { name: 'Sir Thorn', sight: 2, team: [['p_knight3', 16], ['p_snake', 15]], reward: 100, before: ['You will never reach the Shadow Knight!'], after: ['You are the bravest princess I have ever seen.'] } },
      { id: 'shadow', x: 7, y: 2, look: 'dknight', dir: 'down', hideIf: 'jewel5', script: 'shadowKnight' },
    ] };
}

export const PRINCESS_MAPS = {
  throne: throne(), rosewood: rosewood(), meadow: meadow(), hollow: hollow(), lake: lake(), woods: woods(), thornwood: thornwood(),
  market_r: market('Rosewood Market', 1, { to: 'rosewood', tx: 6, ty: 12 }, 'rosewood'),
  market_h: market('Hollow Market', 2, { to: 'hollow', tx: 19, ty: 15 }, 'hollow'),
};
