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
  'm': { name: 'mushroom' }, 'K': { name: 'stonewall' }, 'f': { name: 'fountain' }, 'p': { name: 'lilypad' },
};
export const TILE_ORDER = Object.keys(TILES);

export function grid(w, h, fill) { return Array.from({ length: h }, () => Array(w).fill(fill)); }
export function rect(g, x, y, w, h, c) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) g[j][i] = c; }
export function border(g, c) { const h = g.length, w = g[0].length; rect(g, 0, 0, w, 1, c); rect(g, 0, h - 1, w, 1, c); rect(g, 0, 0, 1, h, c); rect(g, w - 1, 0, 1, h, c); }
export function set(g, x, y, c) { g[y][x] = c; }
// A building: roof rows on top, then a wall row with a door.
export function building(g, x, y, w, h, doorX, wall = '#') { rect(g, x, y, w, h - 1, '^'); rect(g, x, y + h - 1, w, 1, wall); if (doorX != null) set(g, doorX, y + h - 1, 'D'); }
// A room: walls around, floor inside, exit mat in the middle of the bottom wall.
export function room(w, h) { const g = grid(w, h, '_'); border(g, 'W'); rect(g, 1, 0, w - 2, 2, 'W'); const ex = Math.floor(w / 2); set(g, ex, h - 1, 'x'); return { g, ex }; }
export const done = g => g.map(r => r.join(''));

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
      { x: 7, y: 12, text: ['AGORA MARKET', 'Healing items, scrolls, hint items and souvenirs.'] },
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
// Markets and shrines look the same in every town; `back` is where the door leads outside.
export function market(name, region, back, town) {
  const { g, ex } = room(9, 8);
  rect(g, 2, 3, 5, 1, 'c'); rect(g, 1, 2, 1, 1, 'h'); rect(g, 7, 2, 1, 1, 'h');
  return { name, region, town, bg: 'athens', indoor: true, grid: done(g),
    warps: [{ x: ex, y: 7, ...back, dir: 'down' }], signs: [],
    npcs: [{ id: 'shop', x: 4, y: 2, look: 'merchant', dir: 'down', script: 'shop' }] };
}
function shrine(name, region, back) {
  const { g, ex } = room(9, 8);
  rect(g, 2, 3, 5, 1, 'c'); set(g, 1, 2, 'A'); set(g, 7, 2, 'A');
  return { name, region, bg: 'temple', indoor: true, shrine: true, grid: done(g),
    warps: [{ x: ex, y: 7, ...back, dir: 'down' }], signs: [],
    npcs: [{ id: 'priest', x: 4, y: 2, look: 'priest', dir: 'down', script: 'heal' }] };
}
function stoa() {
  const { g, ex } = room(13, 16);
  for (let y = 4; y <= 12; y += 2) { set(g, 2, y, 'C'); set(g, 10, y, 'C'); }
  rect(g, 6, 3, 1, 12, 'r'); rect(g, 1, 2, 3, 1, 'h'); rect(g, 9, 2, 3, 1, 'h'); set(g, 4, 14, 'S');
  return { name: 'Stoa of Athena', region: 1, bg: 'temple', indoor: true, focus: 'ie', lesson: 'ie', grid: done(g),
    warps: [{ x: ex, y: 15, to: 'athens', tx: 22, ty: 20, dir: 'down' }],
    signs: [{ x: 4, y: 14, scroll: 'ie' }],
    npcs: [
      { id: 'iris', x: 4, y: 11, look: 'apprentice', dir: 'right', trainer: { name: 'Apprentice Iris', sight: 3, team: [['glaux', 6], ['dryadsprout', 6]], reward: 80,
        before: ['Halt! To reach Athena, you must get past me.', 'The words in this hall follow the spelling rule on the scroll by the door... or break it!'], after: ['You know your ie and ei. Go on.'] } },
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
    // Once the Owl Laurel breaks the boulder, the road opens east to Marathon.
    variants: [{ flag: 'boulder', set: [...[8, 9, 11, 12].flatMap(y => [[37, y, '.'], [38, y, '.']]), [37, 10, '='], [38, 10, '='], [39, 10, '=']] }],
    triggers: [{ x: 33, y: 10, w: 4, h: 1, if: 'laurel1', unless: 'boulder', script: 'boulder' }],
    warps: [{ x: 0, y: 10, to: 'athens', tx: 28, ty: 13, dir: 'left' }, { x: 39, y: 10, to: 'marathonv', tx: 1, ty: 10, dir: 'right' }],
    signs: [
      { x: 2, y: 9, text: ['MARATHON ROAD', 'West: Athens. East: the plain of Marathon.'] },
      { x: 36, y: 8, text: ['The road is blocked by a huge boulder the Titans threw from the sky!', 'Maybe the power of a laurel could break it...'], alt: { flag: 'boulder', text: ['EAST: MARATHON', 'The Titans\' boulder lies in pieces.'] } },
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
      { id: 'deimos', x: 35, y: 10, look: 'rival', dir: 'left', hideIf: 'rival1', trainer: { flag: 'rival1', name: 'Deimos', sight: 4, reward: 100, team: [['$rival', 6], ['harpychick', 5]],
        before: ['Well, well. Athena picked YOU too?', "I'm Deimos, son of Ares, and I'll win every laurel before you do. Let's battle!"],
        after: ['Hmph. Lucky words.', "Next time, the laurel is mine!"] } },
    ] };
}



// ---------------------------------------------------------------- Chapter 2: Marathon, Parnassus Trail, Delphi
function marathonVillage() {
  const g = grid(26, 20, '.');
  border(g, 'T');
  rect(g, 0, 10, 21, 1, '='); rect(g, 13, 0, 1, 16, '='); rect(g, 13, 15, 5, 1, '=');
  rect(g, 2, 1, 9, 3, ','); rect(g, 7, 16, 5, 3, ',');
  building(g, 4, 5, 5, 3, 6); rect(g, 6, 8, 1, 2, '=');                 // shrine
  building(g, 15, 12, 5, 3, 17);                                          // market (entered from below)
  building(g, 20, 12, 4, 3, null); building(g, 1, 15, 4, 3, null);        // houses
  rect(g, 17, 3, 5, 4, 'R');                                              // the Soros burial mound
  [[23, 3], [24, 7], [2, 12], [9, 13], [23, 17], [16, 18]].forEach(([x, y]) => set(g, x, y, 'T'));
  [[11, 6], [15, 4], [22, 9], [5, 11], [19, 17]].forEach(([x, y]) => set(g, x, y, '*'));
  set(g, 12, 9, 'S'); set(g, 19, 8, 'S');
  return { name: 'Marathon', region: 2, bg: 'meadow', grid: done(g),
    warps: [
      { x: 0, y: 10, to: 'marathon', tx: 38, ty: 10, dir: 'left' },
      { x: 13, y: 0, to: 'parnassus', tx: 11, ty: 38, dir: 'up' },
      { x: 6, y: 7, to: 'shrine_m', tx: 4, ty: 6, dir: 'up' },
      { x: 17, y: 14, to: 'market_m', tx: 4, ty: 6, dir: 'up' },
    ],
    signs: [
      { x: 12, y: 9, text: ['MARATHON', 'North: the Parnassus Trail to Delphi. West: Athens.'] },
      { x: 19, y: 8, text: ['THE SOROS', 'A burial mound for the 192 Athenians who fell at the Battle of Marathon in 490 BC. It still stands on the plain today.'] },
    ],
    wild: { rate: 0.1, table: [['bullcalf', 6, 8, 3], ['satyrkid', 6, 8, 2], ['harpychick', 6, 8, 2], ['myrmidant', 7, 9, 2], ['korax', 7, 9, 2]] },
    npcs: [
      { id: 'fennel', x: 10, y: 11, look: 'woman', dir: 'up', lines: ['Did you know "marathon" is the Greek word for fennel?', 'Long ago this whole plain was covered in fennel plants. The town took its name from them.'] },
      { id: 'veteran', x: 16, y: 9, look: 'old', dir: 'down', lines: ['In 490 BC, a huge Persian army landed on this very beach.', 'The Athenians and their allies from Plataea charged across the plain and won. People still talk about it 2,500 years later!'] },
      { id: 'bullkid', x: 21, y: 9, look: 'kid', dir: 'left', lines: ['Legend says a wild bull once stomped all over Marathon.', 'The hero Theseus caught it with his bare hands! Now baby bulls hide in the tall grass.'] },
    ] };
}

function parnassus() {
  const g = grid(22, 40, '.');
  border(g, 'R');
  rect(g, 11, 30, 1, 10, '='); rect(g, 5, 30, 7, 1, '='); rect(g, 5, 20, 1, 11, '='); rect(g, 5, 20, 12, 1, '=');
  rect(g, 16, 10, 1, 11, '='); rect(g, 11, 10, 6, 1, '='); rect(g, 11, 0, 1, 11, '=');
  rect(g, 13, 31, 7, 6, ','); rect(g, 7, 22, 6, 6, ','); rect(g, 1, 11, 10, 7, ','); rect(g, 13, 2, 7, 6, ',');
  rect(g, 17, 23, 3, 2, '~');
  [[2, 33], [3, 36], [8, 34], [18, 28], [2, 25], [14, 24], [19, 20], [3, 7], [6, 3], [8, 6], [18, 13], [19, 9]].forEach(([x, y]) => set(g, x, y, 'R'));
  [[2, 30], [9, 37], [15, 27], [3, 19], [13, 14], [7, 2], [17, 37]].forEach(([x, y]) => set(g, x, y, 'T'));
  set(g, 12, 38, 'S');
  return { name: 'Parnassus Trail', region: 3, bg: 'mountain', grid: done(g),
    warps: [{ x: 11, y: 39, to: 'marathonv', tx: 13, ty: 1, dir: 'down' }, { x: 11, y: 0, to: 'delphi', tx: 14, ty: 20, dir: 'up' }],
    signs: [{ x: 12, y: 38, text: ['PARNASSUS TRAIL', 'North: Delphi, home of the Oracle of Apollo. In myth, Mount Parnassus was sacred to Apollo and the Muses.'] }],
    wild: { rate: 0.11, table: [['pythonling', 9, 11, 3], ['laurelnymph', 9, 11, 3], ['korax', 9, 12, 3], ['satyrkid', 10, 12, 2], ['sphinxkit', 11, 13, 1]] },
    npcs: [
      { id: 'goatherd', x: 10, y: 36, look: 'shepherd', dir: 'right', lines: ['One legend says a goatherd found Delphi when his goats started acting strangely near a crack in the mountain.', 'People decided the spot was sacred, and the Oracle was born.'] },
      { id: 'pilgrim', x: 8, y: 29, look: 'woman2', dir: 'down', trainer: { name: 'Pilgrim Daphne', sight: 1, team: [['laurelnymph', 10], ['korax', 10]], reward: 110,
        before: ["I'm walking to Delphi to ask the Oracle a question. First, a battle!"], after: ['The Oracle speaks in riddles. Listen carefully to every word!'] } },
      { id: 'poet', x: 7, y: 25, look: 'apprentice2', dir: 'left', trainer: { name: 'Poet Linos', sight: 2, team: [['satyrkid', 11], ['pythonling', 11]], reward: 120,
        before: ['The Muses gave me words. Can you spell them?'], after: ['Your spelling would make the Muses proud.'] } },
      { id: 'climber', x: 12, y: 19, look: 'hunter', dir: 'down', trainer: { name: 'Climber Ariston', sight: 1, team: [['bullcalf', 11], ['korax', 12], ['myrmidant', 11]], reward: 130,
        before: ['The air is thin up here. Hope your spelling is strong!'], after: ['Delphi is just to the north. Good luck at the temple.'] } },
      { id: 'deimos2', x: 11, y: 7, look: 'rival', dir: 'down', hideIf: 'rival2', trainer: { flag: 'rival2', name: 'Deimos', sight: 3, reward: 200, team: [['$rival', 13], ['harpychick', 12], ['pythonling', 12]],
        before: ['You again? I already asked the Oracle who will win the most laurels.', 'She said "the one who spells best." That means me! Battle!'],
        after: ['What?! The Oracle must have meant you...', "Whatever. Apollo's trial is mine. See you at the top!"] } },
    ] };
}

function delphi() {
  const g = grid(28, 22, '.');
  border(g, 'R');
  rect(g, 8, 1, 12, 5, 'R'); rect(g, 9, 2, 10, 3, ':');                   // terrace of the temple
  rect(g, 10, 2, 8, 2, '^'); rect(g, 10, 4, 8, 1, 'C'); set(g, 14, 4, 'D'); // Temple of Apollo
  rect(g, 8, 6, 13, 4, ':');                                              // sacred plaza
  rect(g, 14, 5, 1, 17, '='); rect(g, 14, 12, 8, 1, '='); rect(g, 6, 15, 9, 1, '=');
  rect(g, 3, 8, 3, 2, '~');                                               // Castalian Spring
  building(g, 19, 9, 5, 3, 21); set(g, 21, 12, '=');                      // shrine
  building(g, 4, 12, 5, 3, 6);                                            // market (entered from below)
  rect(g, 20, 15, 6, 4, 'R');                                             // theater
  rect(g, 1, 16, 4, 4, ',');
  set(g, 11, 7, 'A'); set(g, 2, 11, 'S'); set(g, 19, 17, 'S');
  [[24, 3], [3, 3], [5, 5], [9, 19], [25, 11], [17, 19]].forEach(([x, y]) => set(g, x, y, 'T'));
  [[7, 10], [22, 6], [11, 17], [24, 20]].forEach(([x, y]) => set(g, x, y, '*'));
  return { name: 'Delphi', region: 3, bg: 'mountain', grid: done(g),
    warps: [
      { x: 14, y: 21, to: 'parnassus', tx: 11, ty: 1, dir: 'down' },
      { x: 14, y: 4, to: 'apollo', tx: 6, ty: 14, dir: 'up' },
      { x: 21, y: 11, to: 'shrine_d', tx: 4, ty: 6, dir: 'up' },
      { x: 6, y: 14, to: 'market_d', tx: 4, ty: 6, dir: 'up' },
    ],
    signs: [
      { x: 11, y: 7, text: ['THE OMPHALOS', 'Legend says Zeus let two eagles fly from opposite ends of the world. They met here, so Delphi was called the navel of the world.', 'This carved stone marked the spot.'] },
      { x: 2, y: 11, text: ['WEST ROAD TO SPARTA', 'A Titan storm blocks the way. It opens in the next update.'] },
      { x: 19, y: 17, text: ['THE THEATER', 'Thousands of people watched plays and music contests here.'] },
    ],
    wild: { rate: 0.12, table: [['naiad', 10, 12, 3], ['korax', 10, 12, 2], ['laurelnymph', 10, 12, 2]] },
    npcs: [
      { id: 'springkeeper', x: 6, y: 10, look: 'priest', dir: 'left', lines: ['This is the Castalian Spring. Visitors washed here before asking the Oracle a question.', 'In one myth, Castalia was a nymph who became this spring. Water nymphs called naiads still play in the grass nearby.'] },
      { id: 'knowthyself', x: 17, y: 7, look: 'woman', dir: 'down', lines: ['Two famous sayings were carved at the Temple of Apollo.', '"Know thyself" and "Nothing in excess." People still quote them today.'] },
      { id: 'pythia', x: 10, y: 9, look: 'woman2', dir: 'right', lines: ['The Oracle was a priestess called the Pythia.', 'Kings and ordinary people came from all over the Greek world to ask her questions. Her answers were often riddles!'] },
      { id: 'games', x: 18, y: 14, look: 'kid', dir: 'up', lines: ['Every four years Delphi held the Pythian Games, with races and music contests.', 'The winners got a crown of laurel leaves, the plant sacred to Apollo.'] },
      { id: 'treasury', x: 23, y: 13, look: 'old', dir: 'left', lines: ['Greek cities built little treasure houses here to show off their gifts to Apollo.', 'The Athenian Treasury was put back together about a hundred years ago from its original stones.'] },
    ] };
}

function apollo() {
  const { g, ex } = room(13, 16);
  for (let y = 4; y <= 12; y += 2) { set(g, 2, y, 'C'); set(g, 10, y, 'C'); }
  rect(g, 6, 3, 1, 12, 'r'); set(g, 1, 2, 'A'); set(g, 11, 2, 'A'); set(g, 4, 14, 'S');
  return { name: 'Temple of Apollo', region: 3, bg: 'temple', indoor: true, focus: 'homo', lesson: 'homo', grid: done(g),
    warps: [{ x: ex, y: 15, to: 'delphi', tx: 14, ty: 5, dir: 'down' }],
    signs: [{ x: 4, y: 14, scroll: 'homo' }],
    npcs: [
      { id: 'lykos', x: 4, y: 11, look: 'apprentice2', dir: 'right', trainer: { name: 'Priest Lykos', sight: 3, team: [['korax', 13], ['naiad', 13]], reward: 150,
        before: ['Welcome to the Temple of Apollo. Here, words that SOUND the same must be SPELLED right.'], after: ['Listen to the clue sentence. It tells you which word you need.'] } },
      { id: 'phoebe', x: 8, y: 7, look: 'apprentice', dir: 'left', trainer: { name: 'Priestess Phoebe', sight: 3, team: [['laurelnymph', 14], ['sphinxkit', 14]], reward: 160,
        before: ["Their, there or they're? Let's see if you know!"], after: ["You're ready for Apollo."] } },
      { id: 'apollo', x: 6, y: 2, look: 'apollo', dir: 'down', script: 'apolloTrial' },
    ] };
}

export const OLYMPUS_MAPS = {
  athens: athens(), temple: temple(), home: home(), stoa: stoa(), marathon: marathon(),
  market: market('Agora Market', 1, { to: 'athens', tx: 6, ty: 12 }, 'athens'),
  shrine: shrine('Shrine of Asclepius', 1, { to: 'athens', tx: 23, ty: 12 }),
  marathonv: marathonVillage(), parnassus: parnassus(), delphi: delphi(), apollo: apollo(),
  market_m: market('Marathon Market', 2, { to: 'marathonv', tx: 17, ty: 15 }, 'marathon'),
  shrine_m: shrine('Marathon Shrine', 2, { to: 'marathonv', tx: 6, ty: 8 }),
  market_d: market('Delphi Market', 3, { to: 'delphi', tx: 6, ty: 15 }, 'delphi'),
  shrine_d: shrine('Delphi Shrine', 3, { to: 'delphi', tx: 21, ty: 12 }),
};

// The maps in use; game.js swaps these when a player starts the other game.
export const MAPS = { ...OLYMPUS_MAPS };
