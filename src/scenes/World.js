// The overworld: maps, walking, talking, doors, tall grass and trainers.
import { MAPS, TILES, TILE_ORDER } from '../data/maps.js';
import { T, drawTiles, drawChar, LOOK_KEYS, DIRS } from './art.js';
import { S, save, flag, healAll, makeMon, lead } from '../engine/state.js';
import { rivalStarter, formAt } from '../data/creatures.js';
import { focusFor } from '../data/words.js';
import { G } from '../game.js';
import { isBusy, say, toast, mainMenu, lesson, lock, unlock, showMenuBar } from '../ui/ui.js';
import { battle } from '../ui/battle.js';
import { SCRIPTS } from './scripts.js';
import { blip } from '../engine/speech.js';

const DV = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const OPP = { up: 'down', down: 'up', left: 'right', right: 'left' };

export class World extends Phaser.Scene {
  constructor() { super('World'); }

  create() {
    // textures (once)
    if (!this.textures.exists('tiles')) {
      const tex = this.textures.createCanvas('tiles', T * TILE_ORDER.length, T); drawTiles(tex.getContext(), TILE_ORDER, TILES); tex.refresh();
      LOOK_KEYS.forEach(look => DIRS.forEach(d => { const t = this.textures.createCanvas(`${look}-${d}`, T, T); drawChar(t.getContext(), look, d, 0); t.refresh(); }));
    }
    const kb = this.input.keyboard;
    this.keys = kb.addKeys('UP,DOWN,LEFT,RIGHT,W,A,S,D,SPACE,ENTER,E,ESC,M', false);
    this.cameras.main.setRoundPixels(true);
    this.moving = false; this.steps = 0;
    this.loadMap(S.map, S.x, S.y, S.dir, true);
    window.__world = this;
  }

  // ---------- map building
  loadMap(name, x, y, dir, first) {
    const m = MAPS[name]; this.map = m; this.mapName = name;
    if (this.mapImg) { this.mapImg.destroy(); this.npcSprites.forEach(s => s.destroy()); this.player.destroy(); this.textures.remove('map'); }
    // Story flags can change a map (a boulder breaks, a road opens).
    this.grid = m.grid.map(r => [...r]);
    (m.variants || []).forEach(v => { if (flag(v.flag)) v.set.forEach(([x, y, c]) => { this.grid[y][x] = c; }); });
    const W = this.grid[0].length, H = this.grid.length;
    const tex = this.textures.createCanvas('map', W * T, H * T), ctx = tex.getContext(), src = this.textures.get('tiles').getSourceImage();
    this.grid.forEach((row, j) => [...row].forEach((ch, i) => ctx.drawImage(src, TILE_ORDER.indexOf(ch) * T, 0, T, T, i * T, j * T, T, T)));
    tex.refresh();
    this.mapImg = this.add.image(0, 0, 'map').setOrigin(0).setDepth(0);
    // Monsters show as their emoji; people use drawn sprites.
    this.npcSprites = m.npcs.map(n => { const s = n.emoji ? this.add.text(n.x * T + 16, n.y * T + 14, n.emoji, { fontSize: '26px' }).setOrigin(0.5).setDepth(n.y) : this.add.image(n.x * T + 16, n.y * T + 16, `${n.look}-${n.dir}`).setDepth(n.y); s.npc = n; return s; });
    this.refreshNpcs();
    S.map = name; S.x = x; S.y = y; S.dir = dir;
    if (m.shrine) S.lastShrine = { map: name, x: 4, y: 6 };
    this.hero = G.heroLook(S);
    this.player = this.add.image(x * T + 16, y * T + 16, `${this.hero}-${dir}`).setDepth(y + 0.5);
    const cam = this.cameras.main, vw = cam.width, vh = cam.height, mw = W * T, mh = H * T;
    cam.setBackgroundColor(m.indoor ? '#2a1d14' : '#3e6b35');
    cam.setBounds(mw < vw ? -(vw - mw) / 2 : 0, mh < vh ? -(vh - mh) / 2 : 0, Math.max(vw, mw), Math.max(vh, mh));
    cam.startFollow(this.player, true, 1, 1);
    if (!first) cam.fadeIn(200);
    toast(m.name); save();
    this.onEnter();
  }
  refreshNpcs() { this.npcSprites.forEach(s => s.setVisible(!(s.npc.hideIf && flag(s.npc.hideIf)))); }
  activeNpcAt(x, y) { const s = this.npcSprites.find(s => s.visible && s.npc.x === x && s.npc.y === y); return s ? s.npc : null; }
  tileAt(x, y) { const r = this.grid[y]; return r ? r[x] : undefined; }
  walkable(x, y) { const ch = this.tileAt(x, y); return ch !== undefined && TILES[ch].walk && !this.activeNpcAt(x, y); }

  async onEnter() {
    const l = focusFor(this.map.lesson);
    if (l && !S.flags['lesson_' + l]) { S.flags['lesson_' + l] = true; this.busy = true; await say(['A scroll hangs at the entrance. It explains the spelling rule this trial is built on.']); await lesson(l); this.busy = false; }
  }

  // ---------- frame loop
  update() {
    const k = this.keys, JD = Phaser.Input.Keyboard.JustDown;
    // Read every "just pressed" flag each frame, so a key pressed inside a menu is not replayed afterwards.
    const tap = {}; for (const name in k) tap[name] = JD(k[name]);
    const free = !isBusy() && !this.busy;
    if (free !== this.barShown) { this.barShown = free; showMenuBar(free); }
    if (this.moving || !free) return;
    if (tap.ESC || tap.M) { this.run(mainMenu()); return; }
    if (tap.SPACE || tap.ENTER || tap.E) { this.interact(); return; }
    const held = (a, b) => k[a].isDown || k[b].isDown || tap[a] || tap[b];   // taps catch very quick key presses
    const dir = held('UP', 'W') ? 'up' : held('DOWN', 'S') ? 'down' : held('LEFT', 'A') ? 'left' : held('RIGHT', 'D') ? 'right' : null;
    if (dir) this.step(dir);
  }
  async run(p) { this.busy = true; try { await p; } finally { this.busy = false; this.refreshNpcs(); } }

  face(dir) { S.dir = dir; this.player.setTexture(`${this.hero}-${dir}`); }
  step(dir) {
    this.face(dir);
    const [dx, dy] = DV[dir], nx = S.x + dx, ny = S.y + dy;
    const warp = this.map.warps.find(w => w.x === nx && w.y === ny);
    if (!this.walkable(nx, ny) && !(warp && this.tileAt(nx, ny) !== undefined && !this.activeNpcAt(nx, ny))) { return; }
    this.moving = true; S.x = nx; S.y = ny;
    this.tweens.add({ targets: this.player, x: nx * T + 16, y: ny * T + 16, duration: 140, onComplete: () => { this.moving = false; this.player.setDepth(ny + 0.5); this.afterStep(); } });
  }

  async afterStep() {
    const warp = this.map.warps.find(w => w.x === S.x && w.y === S.y);
    if (warp) { blip('step'); this.cameras.main.fadeOut(150); this.busy = true; await new Promise(r => setTimeout(r, 160)); this.busy = false; this.loadMap(warp.to, warp.tx, warp.ty, warp.dir); return; }
    if (++this.steps % 15 === 0) save();
    const trig = (this.map.triggers || []).find(t => S.x >= t.x && S.x < t.x + t.w && S.y >= t.y && S.y < t.y + t.h && (!t.if || flag(t.if)) && !(t.unless && flag(t.unless)));
    if (trig) { this.run(SCRIPTS[trig.script](this)); return; }
    if (await this.checkTrainers()) return;
    const ch = this.tileAt(S.x, S.y), wild = this.map.wild;
    if (S.repel > 0) { S.repel--; if (S.repel === 0) toast("Pan's Pipes stopped playing."); return; }
    if (TILES[ch].grass && wild && lead() && Math.random() < wild.rate) this.run(this.wildBattle());
  }

  // ---------- talking
  interact() {
    const [dx, dy] = DV[S.dir]; let fx = S.x + dx, fy = S.y + dy;
    let npc = this.activeNpcAt(fx, fy);
    if (!npc && this.tileAt(fx, fy) === 'c') npc = this.activeNpcAt(fx + dx, fy + dy);   // talk across a counter
    if (npc) { this.run(this.talk(npc)); return; }
    const sign = this.map.signs.find(s => s.x === fx && s.y === fy);
    if (sign) this.run(sign.scroll ? lesson(focusFor(sign.scroll)) : say(sign.alt && flag(sign.alt.flag) ? sign.alt.text : sign.text));
  }
  turnNpc(npc, dir) { const s = this.npcSprites.find(s => s.npc === npc); if (s && s.setTexture) s.setTexture(`${npc.look}-${dir}`); }
  async talk(npc) {
    this.turnNpc(npc, OPP[S.dir]);
    if (npc.trainer) { if (S.defeated[npc.id]) await say(npc.trainer.after, npc.trainer.name); else await this.trainerBattle(npc); }
    else if (npc.script) await SCRIPTS[npc.script](this, npc);
    else await say(npc.lines);
    this.turnNpc(npc, npc.dir);
  }

  // ---------- trainers spot you when you walk into their line of sight
  async checkTrainers() {
    for (const s of this.npcSprites) {
      const n = s.npc, t = n.trainer; if (!t || !s.visible || S.defeated[n.id]) continue;
      const [dx, dy] = DV[n.dir];
      for (let i = 1; i <= t.sight; i++) {
        const x = n.x + dx * i, y = n.y + dy * i;
        if (x === S.x && y === S.y) { this.run(this.spotted(n, s)); return true; }
        if (!TILES[this.tileAt(x, y)]?.walk) break;
      }
    }
    return false;
  }
  async spotted(n, s) {
    const mark = this.add.text(s.x, s.y - 26, '!', { fontFamily: 'Fredoka, sans-serif', fontSize: '22px', color: '#fff', stroke: '#c0392b', strokeThickness: 5 }).setOrigin(0.5).setDepth(99);
    blip('foe'); await new Promise(r => setTimeout(r, 600)); mark.destroy();
    this.face(OPP[n.dir]);
    await this.trainerBattle(n);
  }
  async trainerBattle(n) {
    const t = n.trainer;
    await say(t.before, t.name);
    // '$rival' = Deimos's starter, which beats yours, in the form it has at that level.
    const foes = t.team.map(([sp, l]) => makeMon(formAt(sp === '$rival' ? rivalStarter(S.starter) : sp, l), l));
    const res = await battle({ wild: false, foes, trainer: t, bg: this.map.bg, region: this.map.region, focus: this.map.focus });
    if (res === 'win') {
      S.defeated[n.id] = true; S.dr += t.reward; if (t.flag) S.flags[t.flag] = true; if (t.laurel && !S.laurels.includes(t.laurel)) S.laurels.push(t.laurel); save();
      await say([`You beat ${t.name}! You got ${t.reward} ${G.money}.`]); await say(t.after, t.name);
      this.refreshNpcs();
    } else await this.whiteout();
  }

  async wildBattle() {
    const tbl = this.map.wild.table, tot = tbl.reduce((a, r) => a + r[3], 0); let k = Math.random() * tot, row = tbl[0];
    for (const r of tbl) { k -= r[3]; if (k <= 0) { row = r; break; } }
    const lvl = row[1] + Math.floor(Math.random() * (row[2] - row[1] + 1));
    const res = await battle({ wild: true, foes: [makeMon(row[0], lvl)], bg: this.map.bg, region: this.map.region });
    if (res === 'lose') await this.whiteout();
  }
  async whiteout() {
    healAll(); save();
    const sh = S.lastShrine || { map: 'shrine', x: 4, y: 6 };
    this.loadMap(sh.map, sh.x, sh.y, 'up');
    await say(['The priests of Asclepius healed your team. Rest up, then try again!']);
  }
}
