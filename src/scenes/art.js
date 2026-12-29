// Placeholder pixel art, drawn in code. Replaced by real sprites in the art phase.
export const T = 32;

function px(ctx, c, x, y, w = 1, h = 1) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }
function speck(ctx, ox, c, n, seed) { let s = seed; for (let i = 0; i < n; i++) { s = (s * 9301 + 49297) % 233280; const x = s % 30; s = (s * 9301 + 49297) % 233280; const y = s % 30; px(ctx, c, ox + 1 + x, 1 + y, 2, 2); } }

const DRAW = {
  grass(c, o) { px(c, '#7cc36a', o, 0, T, T); speck(c, o, '#6bb35a', 10, 7); speck(c, o, '#8fd27c', 6, 3); },
  tallgrass(c, o) { DRAW.grass(c, o); for (let i = 0; i < 6; i++) { const x = o + 2 + i * 5; px(c, '#3e8f3c', x, 8 + (i % 2) * 6, 3, 14); px(c, '#58ad4f', x + 1, 6 + (i % 2) * 6, 2, 6); } px(c, '#3e8f3c', o, 26, T, 6); },
  path(c, o) { px(c, '#e3cf9b', o, 0, T, T); speck(c, o, '#d3bd86', 8, 11); speck(c, o, '#efdcae', 5, 5); },
  plaza(c, o) { px(c, '#e8dcc0', o, 0, T, T); px(c, '#d8caa8', o, 15, T, 1); px(c, '#d8caa8', o + 15, 0, 1, 15); px(c, '#d8caa8', o + 7, 16, 1, 16); px(c, '#d8caa8', o + 23, 16, 1, 16); },
  floor(c, o) { px(c, '#efe8da', o, 0, T, T); px(c, '#e0d6c3', o, 0, 16, 16); px(c, '#e0d6c3', o + 16, 16, 16, 16); },
  rug(c, o) { DRAW.floor(c, o); px(c, '#b8463a', o + 4, 0, 24, T); px(c, '#e2b04a', o + 6, 0, 2, T); px(c, '#e2b04a', o + 24, 0, 2, T); },
  flowers(c, o) { DRAW.grass(c, o); [[6, 8, '#ff8fb0'], [20, 6, '#ffd84d'], [12, 20, '#ffffff'], [24, 22, '#ff8fb0'], [4, 26, '#b28dff']].forEach(([x, y, col]) => { px(c, col, o + x, y, 4, 4); px(c, '#fff4a0', o + x + 1, y + 1, 2, 2); }); },
  door(c, o) { px(c, '#f1ece2', o, 0, T, T); px(c, '#6b4226', o + 6, 4, 20, 28); px(c, '#4f2f1a', o + 6, 4, 20, 3); px(c, '#e2b04a', o + 21, 18, 2, 2); },
  exit(c, o) { DRAW.floor(c, o); px(c, '#8a6a4a', o + 4, 8, 24, 20); px(c, '#a7845e', o + 6, 10, 20, 16); },
  bridge(c, o) { px(c, '#4aa3df', o, 0, T, T); px(c, '#a7743f', o, 2, T, 28); for (let i = 0; i < 4; i++) px(c, '#8a5a2b', o + i * 8, 2, 1, 28); px(c, '#6b4226', o, 2, T, 2); px(c, '#6b4226', o, 28, T, 2); },
  water(c, o) { px(c, '#4aa3df', o, 0, T, T); px(c, '#7cc4f0', o + 4, 8, 10, 2); px(c, '#7cc4f0', o + 18, 20, 10, 2); px(c, '#3a8fca', o + 10, 26, 8, 2); },
  tree(c, o) { DRAW.grass(c, o); px(c, '#6b4a2b', o + 14, 18, 5, 12); c.fillStyle = '#7f9a5a'; c.beginPath(); c.arc(o + 16, 13, 12, 0, 7); c.fill(); c.fillStyle = '#93ad6c'; c.beginPath(); c.arc(o + 12, 10, 6, 0, 7); c.fill(); px(c, '#5d7a40', o + 18, 16, 4, 3); },
  wall(c, o) { px(c, '#f1ece2', o, 0, T, T); px(c, '#ddd4c2', o, 10, T, 1); px(c, '#ddd4c2', o, 21, T, 1); px(c, '#9ec6e8', o + 9, 12, 14, 8); px(c, '#6b4226', o + 9, 12, 14, 1); },
  roof(c, o) { px(c, '#c9623f', o, 0, T, T); for (let y = 3; y < T; y += 7) px(c, '#a94e30', o, y, T, 2); for (let x = 4; x < T; x += 8) px(c, '#d9744f', o + x, 0, 2, T); },
  column(c, o) { px(c, '#d9d0bd', o, 0, T, T); px(c, '#f7f3ea', o + 8, 0, 16, T); px(c, '#e3dccd', o + 11, 0, 2, T); px(c, '#e3dccd', o + 17, 0, 2, T); px(c, '#cfc5b0', o + 6, 0, 20, 4); px(c, '#cfc5b0', o + 6, 28, 20, 4); },
  rock(c, o) { px(c, '#a99c86', o, 0, T, T); px(c, '#bdb19a', o + 2, 2, 14, 10); px(c, '#bdb19a', o + 16, 16, 14, 12); px(c, '#8f8370', o, 14, 16, 2); px(c, '#8f8370', o + 16, 6, 16, 2); },
  fence(c, o) { DRAW.grass(c, o); px(c, '#b9ad97', o, 12, T, 12); px(c, '#9d927d', o, 22, T, 2); },
  sign(c, o) { DRAW.grass(c, o); px(c, '#6b4226', o + 14, 16, 4, 14); px(c, '#a7743f', o + 4, 6, 24, 13); px(c, '#6b4226', o + 4, 6, 24, 2); px(c, '#e8d9b8', o + 8, 10, 16, 2); px(c, '#e8d9b8', o + 8, 14, 12, 2); },
  iwall(c, o) { px(c, '#b58a5a', o, 0, T, T); px(c, '#9a7246', o, 0, T, 3); px(c, '#c89b69', o, 22, T, 10); px(c, '#e2b04a', o, 21, T, 2); },
  counter(c, o) { DRAW.floor(c, o); px(c, '#8a5a2b', o, 6, T, 22); px(c, '#a7743f', o, 6, T, 6); },
  statue(c, o) { DRAW.floor(c, o); px(c, '#cfc5b0', o + 6, 24, 20, 8); px(c, '#f7f3ea', o + 10, 6, 12, 18); c.fillStyle = '#f7f3ea'; c.beginPath(); c.arc(o + 16, 6, 5, 0, 7); c.fill(); px(c, '#e2b04a', o + 23, 0, 2, 26); },
  shelf(c, o) { px(c, '#6b4226', o, 0, T, T); for (let y = 2; y < T; y += 10) { px(c, '#4f2f1a', o, y + 7, T, 2); for (let x = 2; x < T; x += 5) px(c, ['#e8d9b8', '#d7c49a', '#f1e6cc'][(x + y) % 3], o + x, y, 3, 7); } },
  mushroom(c, o) { DRAW.grass(c, o); px(c, '#f5e6cf', o + 12, 16, 8, 14); c.fillStyle = '#e8504f'; c.beginPath(); c.arc(o + 16, 16, 13, Math.PI, 0); c.fill(); px(c, '#fff', o + 9, 9, 4, 4); px(c, '#fff', o + 19, 7, 4, 4); px(c, '#fff', o + 14, 12, 3, 3); },
  stonewall(c, o) { px(c, '#8f8aa6', o, 0, T, T); for (let y = 0; y < T; y += 8) { px(c, '#77728f', o, y, T, 1); for (let x = (y / 8) % 2 ? 0 : 8; x < T; x += 16) px(c, '#77728f', o + x, y, 1, 8); } },
  fountain(c, o) { DRAW.plaza(c, o); c.fillStyle = '#d9d0bd'; c.beginPath(); c.arc(o + 16, 17, 14, 0, 7); c.fill(); c.fillStyle = '#6cc4f0'; c.beginPath(); c.arc(o + 16, 17, 10, 0, 7); c.fill(); px(c, '#f7f3ea', o + 14, 4, 4, 13); px(c, '#bfe8ff', o + 10, 4, 3, 3); px(c, '#bfe8ff', o + 19, 4, 3, 3); },
  lilypad(c, o) { DRAW.water(c, o); c.fillStyle = '#4fb05a'; c.beginPath(); c.arc(o + 16, 16, 9, 0.3, 6.0); c.fill(); px(c, '#ff8fc8', o + 15, 12, 4, 4); },
  sand(c, o) { px(c, '#f0dca4', o, 0, T, T); speck(c, o, '#e2c98a', 9, 13); speck(c, o, '#fbeec4', 5, 17); },
  storm(c, o) { px(c, '#4a4f6a', o, 0, T, T); c.fillStyle = '#6d7290'; [[8, 9, 8], [21, 8, 9], [14, 18, 10], [26, 22, 7], [5, 24, 7]].forEach(([x, y, r]) => { c.beginPath(); c.arc(o + x, y, r, 0, 7); c.fill(); }); c.fillStyle = '#ffe14d'; c.beginPath(); c.moveTo(o + 17, 6); c.lineTo(o + 11, 18); c.lineTo(o + 16, 18); c.lineTo(o + 12, 29); c.lineTo(o + 22, 14); c.lineTo(o + 17, 14); c.lineTo(o + 20, 6); c.fill(); },
  boulder(c, o) { DRAW.grass(c, o); c.fillStyle = '#7d7466'; c.beginPath(); c.arc(o + 16, 18, 14, 0, 7); c.fill(); c.fillStyle = '#958b7b'; c.beginPath(); c.arc(o + 12, 13, 6, 0, 7); c.fill(); },
};

export function drawTiles(ctx, order, TILES) { order.forEach((k, i) => DRAW[TILES[k].name](ctx, i * T)); }

// ---- characters: palette per look
const LOOKS = {
  hero: { skin: '#f1c9a0', hair: '#5a3a22', tunic: '#3f7fd9', belt: '#e2b04a' },
  mom: { skin: '#e8b98f', hair: '#2e2018', tunic: '#c85a8a', belt: '#f1ece2', long: true },
  guard: { skin: '#d9a77a', hair: '#3a2a1a', tunic: '#8a3b2b', belt: '#c9a24a', helm: '#c9a24a' },
  woman: { skin: '#f1c9a0', hair: '#7a4a2a', tunic: '#6fae5a', belt: '#f1ece2', long: true },
  woman2: { skin: '#c88f62', hair: '#1e1612', tunic: '#e2904a', belt: '#f1ece2', long: true },
  old: { skin: '#e8c0a0', hair: '#e8e8e8', tunic: '#8a7a6a', belt: '#5a4a3a', beard: true },
  kid: { skin: '#f1c9a0', hair: '#c9862a', tunic: '#e2c84a', belt: '#8a5a2b', small: true },
  merchant: { skin: '#d9a77a', hair: '#3a2a1a', tunic: '#7a4ab0', belt: '#e2b04a', hat: '#5a3a8a' },
  priest: { skin: '#e8c0a0', hair: '#f1ece2', tunic: '#f1ece2', belt: '#3fa7e8', hood: true },
  apollo: { skin: '#f3d4b4', hair: '#e2b04a', tunic: '#ffffff', belt: '#e2b04a', helm: '#ffd84d', long: true, cape: '#e8a23a' },
  athena: { skin: '#f3d4b4', hair: '#3a2a1a', tunic: '#f6f1e4', belt: '#e2b04a', helm: '#e2b04a', crest: '#c0392b', long: true },
  apprentice: { skin: '#f1c9a0', hair: '#2e2018', tunic: '#5a7fb0', belt: '#e2b04a', long: true },
  apprentice2: { skin: '#c88f62', hair: '#1e1612', tunic: '#5a7fb0', belt: '#e2b04a' },
  hunter: { skin: '#e8b98f', hair: '#5a3a22', tunic: '#4f7a3a', belt: '#6b4226' },
  shepherd: { skin: '#d9a77a', hair: '#7a4a2a', tunic: '#d9c9a0', belt: '#6b4226', hat: '#a7743f', long: true },
  queen: { skin: '#f1c9a0', hair: '#c9862a', tunic: '#9b4fd0', belt: '#ffd84d', helm: '#ffd84d', long: true },
  fairy: { skin: '#f6dccb', hair: '#ff9fd0', tunic: '#bfe8ff', belt: '#ffffff', long: true, wings: true },
  witch: { skin: '#b8d8a8', hair: '#3a2a4a', tunic: '#3a2a4a', belt: '#8a4ab0', hat: '#2a1a3a', long: true },
  baker: { skin: '#e8b98f', hair: '#7a4a2a', tunic: '#ffffff', belt: '#e2904a', hat: '#ffffff' },
  dknight: { skin: '#8a8a9a', hair: '#2a2a3a', tunic: '#3a3a4a', belt: '#8a1a2a', helm: '#4a4a5a', cape: '#2a1a2a' },
  gorgo: { skin: '#f1c9a0', hair: '#2e2018', tunic: '#b02b2b', belt: '#e2b04a', helm: '#e2b04a', long: true, cape: '#7a1a1a' },
  spartan: { skin: '#d9a77a', hair: '#3a2a1a', tunic: '#b02b2b', belt: '#c9a24a', helm: '#c9a24a', crest: '#b02b2b' },
  spartan2: { skin: '#e8b98f', hair: '#7a4a2a', tunic: '#b02b2b', belt: '#f1ece2', long: true },
  sailor: { skin: '#c88f62', hair: '#1e1612', tunic: '#3f6fb0', belt: '#f1ece2', hat: '#f1ece2' },
  rival: { skin: '#e8b98f', hair: '#1e1612', tunic: '#b02b2b', belt: '#2e2e2e', cape: '#6b1a1a' },
};
['#f6d3b3', '#f1c9a0', '#e3b58e', '#c88f62', '#a66d45', '#6e4a32'].forEach((skin, i) => {
  LOOKS['princess' + i] = { skin, hair: ['#e8c45a', '#5a3a22', '#c9862a', '#2e2018', '#1e1612', '#1e1612'][i], tunic: '#ff8fc8', belt: '#ffd84d', crown: true, long: true };
});
export const LOOK_KEYS = Object.keys(LOOKS);
export const DIRS = ['down', 'left', 'right', 'up'];

export function drawChar(ctx, look, dir, ox) {
  const L = LOOKS[look]; const s = L.small ? 2 : 0;
  ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(ox + 16, 29, 9, 3, 0, 0, 7); ctx.fill();
  if (L.cape && dir !== 'down') px(ctx, L.cape, ox + 8, 13 + s, 16, 13);
  px(ctx, L.skin, ox + 11, 24, 4, 5); px(ctx, L.skin, ox + 17, 24, 4, 5);                  // legs
  px(ctx, '#6b4226', ox + 10, 28, 5, 2); px(ctx, '#6b4226', ox + 17, 28, 5, 2);              // sandals
  px(ctx, L.tunic, ox + 9, 14 + s, 14, L.long ? 14 - s : 11 - s);                           // tunic
  px(ctx, L.belt, ox + 9, 19 + s, 14, 2);
  if (dir !== 'left') px(ctx, L.skin, ox + 23, 15 + s, 3, 8); if (dir !== 'right') px(ctx, L.skin, ox + 6, 15 + s, 3, 8);
  if (L.cape && dir === 'down') { px(ctx, L.cape, ox + 7, 14 + s, 2, 10); px(ctx, L.cape, ox + 23, 14 + s, 2, 10); }
  ctx.fillStyle = L.skin; ctx.beginPath(); ctx.arc(ox + 16, 9 + s, 7, 0, 7); ctx.fill();    // head
  ctx.fillStyle = L.hood ? '#f1ece2' : L.hair;
  if (dir === 'up') { ctx.beginPath(); ctx.arc(ox + 16, 9 + s, 7.2, 0, 7); ctx.fill(); if (L.long) px(ctx, L.hair, ox + 10, 12 + s, 12, 6); }
  else { ctx.beginPath(); ctx.arc(ox + 16, 7 + s, 7.2, Math.PI, 0); ctx.fill(); px(ctx, ctx.fillStyle, ox + 9, 5 + s, 14, 3);
    if (L.long || L.hood) { px(ctx, ctx.fillStyle, ox + 8, 7 + s, 3, 9); px(ctx, ctx.fillStyle, ox + 21, 7 + s, 3, 9); } }
  if (L.beard && dir !== 'up') px(ctx, '#e8e8e8', ox + 12, 13 + s, 8, 4);
  if (L.helm) { px(ctx, L.helm, ox + 9, 1 + s, 14, 5); if (L.crest) px(ctx, L.crest, ox + 14, -1 + s + 1, 4, 4); }
  if (L.hat) px(ctx, L.hat, ox + 7, 2 + s, 18, 4);
  if (L.crown) { px(ctx, '#ffd84d', ox + 10, 0 + s, 12, 3); px(ctx, '#ffd84d', ox + 10, -2 + s, 2, 2); px(ctx, '#ffd84d', ox + 15, -2 + s, 2, 2); px(ctx, '#ffd84d', ox + 20, -2 + s, 2, 2); px(ctx, '#ff5a8a', ox + 15, 0 + s, 2, 2); }
  if (L.wings && dir !== 'up') { ctx.fillStyle = 'rgba(200,235,255,.8)'; ctx.beginPath(); ctx.ellipse(ox + 5, 15, 4, 7, -0.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(ox + 27, 15, 4, 7, 0.4, 0, 7); ctx.fill(); }
  const eye = '#2a1a10';
  if (dir === 'down') { px(ctx, eye, ox + 13, 10 + s, 2, 2); px(ctx, eye, ox + 18, 10 + s, 2, 2); }
  if (dir === 'left') px(ctx, eye, ox + 12, 10 + s, 2, 2);
  if (dir === 'right') px(ctx, eye, ox + 19, 10 + s, 2, 2);
}
