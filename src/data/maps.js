// World maps, built in code from simple shapes so they are easy to change.
// Tile letters (see TILES below for what each one is and whether you can walk on it).

export const TILES = {
  '.': { name: 'grass', walk: true },
  ',': { name: 'tallgrass', walk: true, grass: true },
  '=': { name: 'path', walk: true },
  ':': { name: 'plaza', walk: true },
  '_': { name: 'floor', walk: true },
  'r': { name: 'rug', walk: true },
  '*': { name: 'flowers', walk: true },
  'D': { name: 'door', walk: true },
  'x': { name: 'exit', walk: true },
  'b': { name: 'bridge', walk: true },
  '~': { name: 'water' }, 'T': { name: 'tree' }, '#': { name: 'wall' }, '^': { name: 'roof' },
  'C': { name: 'column' }, 'R': { name: 'rock' }, 'F': { name: 'fence' }, 'S': { name: 'sign' },
  'W': { name: 'iwall' }, 'c': { name: 'counter' }, 'A': { name: 'statue' }, 'h': { name: 'shelf' },
  'B': { name: 'boulder' },
};
export const TILE_ORDER = Object.keys(TILES);

function grid(w, h, fill) { return Array.from({ length: h }, () => Array(w).fill(fill)); }
function rect(g, x, y, w, h, c) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) g[j][i] = c; }
function border(g, c) { const h = g.length, w = g[0].length; rect(g, 0, 0, w, 1, c); rect(g, 0, h - 1, w, 1, c); rect(g, 0, 0, 1, h, c); rect(g, w - 1, 0, 1, h, c); }
function set(g, x, y, c) { g[y][x] = c; }
// A building: roof rows on top, then a wall row with a door.
function building(g, x, y, w, h, doorX, wall = '#') { rect(g, x, y, w, h - 1, '^'); rect(g, x, y + h - 1, w, 1, wall); set(g, doorX, y + h - 1, 'D'); }
// A room: walls around, floor inside, exit mat in the middle of the bottom wall.
function room(w, h) { const g = grid(w, h, '_'); border(g, 'W'); rect(g, 1, 0, w - 2, 2, 'W'); const ex = Math.floor(w / 2); set(g, ex, h - 1, 'x'); return { g, ex }; }
const done = g => g.map(r => r.join(''));

// ---------------------------------------------------------------- Athens
function athens() {
  const g = grid(30, 24, '.');
  border(g, 'T');
  rect(g, 8, 1, 14, 7, 'R'); rect(g, 9, 2, 12, 5, ':');              // Acropolis hill
  rect(g, 10, 2, 10, 2, '^'); rect(g, 10, 4, 10, 1, 'C'); set(g, 15, 4, 'D'); // Temple of Athena
  set(g, 15, 7, '=');
  rect(g, 11, 10, 9, 7, ':');                                           // Agora
  rect(g, 17, 11, 2, 2, '~');                                           // fountain
  building(g, 4, 9, 5, 3, 6);                                           // market
  building(g, 21, 9, 5, 3, 23);                                         // shrine of Asclepius
  building(g, 3, 16, 5, 3, 5);                                          // home
  building(g, 19, 17, 7, 3, 22, 'C');                                   // Stoa (trial hall)
  rect(g, 15, 8, 1, 13, '='); rect(g, 1, 13, 29, 1, '=');               // main paths
  set(g, 6, 12, '='); set(g, 23, 12, '=');
  rect(g, 5, 19, 11, 1, '='); rect(g, 15, 20, 8, 1, '=');
  [[3, 3], [5, 5], [25, 3], [27, 6], [2, 8], [27, 9], [10, 21], [26, 22], [2, 20], [12, 18]].forEach(([x, y]) => set(g, x, y, 'T'));
  [[4, 2], [6, 3], [23, 5], [26, 4], [9, 9], [20, 8], [8, 15], [12, 20], [24, 15], [27, 16], [2, 11], [28, 19]].forEach(([x, y]) => set(g, x, y, '*'));
  set(g, 16, 8, 'S'); set(g, 27, 12, 'S'); set(g, 7, 12, 'S'); set(g, 24, 12, 'S'); set(g, 26, 19, 'S');
  return {
    name: 'Athens', region: 1, bg: 'athens', grid: done(g),
    warps: [
      { x: 15, y: 4, to: 'temple', tx: 6, ty: 9, dir: 'up' },
      { x: 6, y: 11, to: 'market', tx: 4, ty: 6, dir: 'up' },
      { x: 23, y: 11, to: 'shrine', tx: 4, ty: 6, dir: 'up' },
      { x: 5, y: 18, to: 'home', tx: 4, ty: 6, dir: 'up' },
      { x: 22, y: 19, to: 'stoa', tx: 6, ty: 14, dir: 'up' },
      { x: 29, y: 13, to: 'marathon', tx: 1, ty: 10, dir: 'right' },
    ],
    signs: [
      { x: 16, y: 8, text: ['THE ACROPOLIS', 'Temple of Athena, protector of the city.'] },
      { x: 27, y: 12, text: ['EAST: MARATHON ROAD', 'Wild creatures live in the tall grass.'] },
      { x: 7, y: 12, text: ['AGORA MARKET', 'Ambrosia and binding scrolls for sale.'] },
      { x: 24, y: 12, text: ['SHRINE OF ASCLEPIUS', 'Asclepius was the Greek god of medicine. Rest here to heal your team.'] },
      { x: 26, y: 19, text: ["THE STOA: ATHENA'S TRIAL", 'Win here to earn the Owl Laurel.'] },
    ],
    npcs: [
      { id: 'eastguard', x: 28, y: 13, look: 'guard', dir: 'left', hideIf: 'starter',
        lines: ["It's too dangerous to leave Athens without a creature.", 'Athena is waiting for you in her temple on the Acropolis, up the stairs to the north.'] },
      { id: 'stoaguard', x: 22, y: 20, look: 'guard', dir: 'down', hideIf: 'team2',
        lines: ["Athena's trial needs a team of at least two creatures.", 'Catch one in the tall grass on Marathon Road, east of town!'] },
      { id: 'olive', x: 12, y: 11, look: 'woman', dir: 'down',
        lines: ['Legend says Athena and Poseidon both wanted to be the protector of this city.', 'Poseidon struck a rock and made a spring of salty water. Athena planted the first olive tree.', 'The people chose the olive tree, and the city was named Athens after her.'] },
      { id: 'builder', x: 18, y: 15, look: 'old', dir: 'left',
        lines: ['The Parthenon up on the Acropolis was finished around 432 BC.', 'Its builders made the columns bulge a tiny bit in the middle, so they would look perfectly straight from far away.'] },
      { id: 'kid', x: 10, y: 14, look: 'kid', dir: 'right',
        lines: ['Look at my coin! It has an owl on it.', "Athens put Athena's little owl on its silver coins. That's why our money is called owls!"] },
      { id: 'healer', x: 21, y: 14, look: 'woman2', dir: 'up',
        lines: ['Wild creatures hide in the tall grass on Marathon Road.', 'If your team gets tired, rest at the Shrine of Asclepius. It is free!'] },
    ],
  };
}

function temple() {
  const { g, ex } = room(13, 11);
  [3, 5, 7].forEach(y => { set(g, 1, y, 'C'); set(g, 11, y, 'C'); });
  set(g, 6, 2, 'A'); rect(g, 6, 4, 1, 6, 'r');
  return { name: 'Temple of Athena', region: 1, bg: 'temple', indoor: true, grid: done(g),
    warps: [{ x: ex, y: 10, to: 'athens', tx: 15, ty: 5, dir: 'down' }],
    signs: [{ x: 6, y: 2, text: ['A tall statue of Athena, holding a spear and a shield.', 'The real statue in the Parthenon was about 12 meters tall, covered in gold and ivory.'] }],
    npcs: [{ id: 'athena', x: 6, y: 3, look: 'athena', dir: 'down', script: 'athenaTemple' }] };
}
function home() {
  const { g, ex } = room(9, 8);
  rect(g, 1, 2, 2, 1, 'h'); set(g, 6, 2, 'c'); set(g, 7, 2, 'c');
  return { name: 'Home', region: 1, bg: 'athens', indoor: true, grid: done(g),
    warps: [{ x: ex, y: 7, to: 'athens', tx: 5, ty: 19, dir: 'down' }], signs: [],
    npcs: [{ id: 'mom', x: 2, y: 4, look: 'mom', dir: 'right', script: 'mom' }] };
}
function market() {
  const { g, ex } = room(9, 8);
  rect(g, 2, 3, 5, 1, 'c'); rect(g, 1, 2, 1, 1, 'h'); rect(g, 7, 2, 1, 1, 'h');
  return { name: 'Agora Market', region: 1, bg: 'athens', indoor: true, grid: done(g),
    warps: [{ x: ex, y: 7, to: 'athens', tx: 6, ty: 12, dir: 'down' }], signs: [],
    npcs: [{ id: 'shop', x: 4, y: 2, look: 'merchant', dir: 'down', script: 'shop' }] };
}
function shrine() {
  const { g, ex } = room(9, 8);
  rect(g, 2, 3, 5, 1, 'c'); set(g, 1, 2, 'A'); set(g, 7, 2, 'A');
  return { name: 'Shrine of Asclepius', region: 1, bg: 'temple', indoor: true, grid: done(g),
    warps: [{ x: ex, y: 7, to: 'athens', tx: 23, ty: 12, dir: 'down' }], signs: [],
    npcs: [{ id: 'priest', x: 4, y: 2, look: 'priest', dir: 'down', script: 'heal' }] };
}
function stoa() {
  const { g, ex } = room(13, 16);
  for (let y = 4; y <= 12; y += 2) { set(g, 2, y, 'C'); set(g, 10, y, 'C'); }
  rect(g, 6, 3, 1, 12, 'r'); rect(g, 1, 2, 3, 1, 'h'); rect(g, 9, 2, 3, 1, 'h'); set(g, 4, 14, 'S');
  return { name: 'Stoa of Athena', region: 1, bg: 'temple', indoor: true, focus: 'ie', grid: done(g),
    warps: [{ x: ex, y: 15, to: 'athens', tx: 22, ty: 20, dir: 'down' }],
    signs: [{ x: 4, y: 14, scroll: 'ie' }],
    npcs: [
      { id: 'iris', x: 4, y: 11, look: 'apprentice', dir: 'right', trainer: { name: 'Apprentice Iris', sight: 3, team: [['glaux', 6], ['dryadsprout', 6]], reward: 80,
        before: ['Halt! To reach Athena, you must get past me.', 'Every word in this hall follows the i-before-e rule... or breaks it!'], after: ['You know your ie and ei. Go on.'] } },
      { id: 'nikos', x: 8, y: 7, look: 'apprentice2', dir: 'left', trainer: { name: 'Apprentice Nikos', sight: 3, team: [['myrmidant', 7], ['harpychick', 7]], reward: 90,
        before: ["Athena's owls see everything. Let's see how well you spell!"], after: ['Wise and quick. Athena will like you.'] } },
      { id: 'athena2', x: 6, y: 2, look: 'athena', dir: 'down', script: 'athenaTrial' },
    ] };
}

// ---------------------------------------------------------------- Marathon Road
function marathon() {
  const g = grid(40, 20, '.');
  border(g, 'T');
  rect(g, 4, 3, 7, 5, ','); rect(g, 13, 12, 8, 5, ','); rect(g, 24, 3, 8, 6, ','); rect(g, 26, 13, 9, 4, ',');
  rect(g, 21, 1, 2, 18, '~');
  rect(g, 0, 10, 38, 1, '='); rect(g, 21, 10, 2, 1, 'b');
  rect(g, 37, 8, 2, 5, 'B'); set(g, 36, 8, 'S');
  [[2, 2], [12, 3], [15, 6], [17, 3], [34, 3], [36, 5], [3, 15], [9, 16], [24, 16], [35, 17], [11, 14], [19, 8]].forEach(([x, y]) => set(g, x, y, 'T'));
  [[6, 12], [8, 13], [16, 8], [28, 11], [33, 12], [3, 6], [29, 2]].forEach(([x, y]) => set(g, x, y, '*'));
  set(g, 2, 9, 'S');
  return { name: 'Marathon Road', region: 2, bg: 'meadow', grid: done(g),
    warps: [{ x: 0, y: 10, to: 'athens', tx: 28, ty: 13, dir: 'left' }],
    signs: [
      { x: 2, y: 9, text: ['MARATHON ROAD', 'West: Athens. East: the plain of Marathon.'] },
      { x: 36, y: 8, text: ['The road is blocked by a huge boulder the Titans threw from the sky!', 'The way to Marathon and Delphi opens in the next update.'] },
    ],
    wild: { rate: 0.1, table: [['glaux', 2, 4, 3], ['satyrkid', 2, 4, 3], ['dryadsprout', 2, 4, 3], ['harpychick', 3, 5, 2], ['myrmidant', 3, 5, 2]] },
    npcs: [
      { id: 'scrollgift', x: 4, y: 9, look: 'woman2', dir: 'down', script: 'scrollGift' },
      { id: 'runner', x: 8, y: 11, look: 'old', dir: 'up',
        lines: ['Legend says a runner named Pheidippides ran from Marathon all the way to Athens in 490 BC to announce a great victory.', "Today's marathon races are named after that run. I run this road every morning!"] },
      { id: 'alexios', x: 12, y: 9, look: 'hunter', dir: 'down', trainer: { name: 'Hunter Alexios', sight: 3, team: [['satyrkid', 4], ['glaux', 4]], reward: 60,
        before: ["You're new here! Let's see what your creature can do."], after: ['Nice spelling! Try the tall grass to find more creatures.'] } },
      { id: 'thalia', x: 30, y: 11, look: 'shepherd', dir: 'up', trainer: { name: 'Shepherd Thalia', sight: 2, team: [['myrmidant', 5], ['dryadsprout', 5]], reward: 70,
        before: ['My sheep are hiding from the Titans. Help me practice!'], after: ['Thank you. The shrine in Athens heals your team for free.'] } },
      { id: 'deimos', x: 35, y: 10, look: 'rival', dir: 'left', hideIf: 'rival1', trainer: { rival: true, name: 'Deimos', sight: 4, reward: 100,
        before: ['Well, well. Athena picked YOU too?', "I'm Deimos, son of Ares, and I'll win every laurel before you do. Let's battle!"],
        after: ['Hmph. Lucky words.', "Next time, the laurel is mine!"] } },
    ] };
}

export const MAPS = { athens: athens(), temple: temple(), home: home(), market: market(), shrine: shrine(), stoa: stoa(), marathon: marathon() };
