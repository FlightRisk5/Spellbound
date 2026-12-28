// Entry point: title screen, then the game world.
import { hasSave, load, setState, freshState, save, S, today } from './engine/state.js';
import { setGame, G, fmt } from './game.js';

// Count minutes played for the progress report: only minutes with a key press or click, while the tab is visible.
let lastInput = 0;
['keydown', 'pointerdown'].forEach(ev => document.addEventListener(ev, () => { lastInput = Date.now(); }, true));
setInterval(() => { if (S && document.visibilityState === 'visible' && Date.now() - lastInput < 60000) { today().min++; save(); } }, 60000);
import { titleScreen, say, pickTone } from './ui/ui.js';
import { World } from './scenes/World.js';

async function start() {
  const pick = await titleScreen();
  let intro = false;
  const pr = pick.profile, game = pr.game === 'princess' ? 'princess' : 'olympus';
  const grade = pr.grade ?? (game === 'princess' ? 0 : 6);
  setGame(game, grade, pr.mode);
  if (pick.mode === 'continue') load();
  else {
    setState(freshState(pr.name, grade, game));
    if (game === 'princess') { S.tone = await pickTone(pr.name); S.map = 'throne'; S.x = 6; S.y = 6; S.dir = 'up'; S.dr = 50; S.bag.berry = 1; }
    else { S.map = 'home'; S.x = 5; S.y = 4; S.dir = 'down'; }
    save(); intro = true;
  }
  S.game = game; S.grade = grade; S.mode = pr.mode || 'normal'; document.title = G.title;
  const phaser = new Phaser.Game({
    type: Phaser.AUTO, parent: 'game', width: 640, height: 480, pixelArt: true, backgroundColor: '#1d1430',
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }, scene: [World],
  });
  window.__game = phaser;
  if (intro) {
    await new Promise(r => setTimeout(r, 400));
    if (game === 'princess') await say([`Once upon a time, in Rosewood Castle, lived Princess ${S.name}.`, 'One morning, the Queen had very big news.', 'Use the arrow keys to walk. Press the space bar to talk.', 'Walk up to the Queen and press space!']);
    else await say(['Athens, long ago...', 'The city of the goddess Athena wakes up on a bright morning.', 'But something is wrong. Strange creatures have been seen on the roads...', 'Use the arrow keys or WASD to walk. Press Space to talk. Your team, bag and more are in the buttons at the bottom of the screen.']);
  }
}
start();
