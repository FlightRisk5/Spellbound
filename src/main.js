// Entry point: title screen, then the game world.
import { hasSave, load, setState, freshState, save, S, today } from './engine/state.js';
import { setGrade } from './data/words.js';

// Count minutes played for the progress report: only minutes with a key press or click, while the tab is visible.
let lastInput = 0;
['keydown', 'pointerdown'].forEach(ev => document.addEventListener(ev, () => { lastInput = Date.now(); }, true));
setInterval(() => { if (S && document.visibilityState === 'visible' && Date.now() - lastInput < 60000) { today().min++; save(); } }, 60000);
import { titleScreen, say } from './ui/ui.js';
import { World } from './scenes/World.js';

async function start() {
  const pick = await titleScreen();
  let intro = false;
  if (pick.mode === 'continue') load();
  else { setState(freshState(pick.profile.name, pick.profile.grade)); S.map = 'home'; S.x = 5; S.y = 4; S.dir = 'down'; save(); intro = true; }
  S.grade = pick.profile.grade; setGrade(S.grade);
  const game = new Phaser.Game({
    type: Phaser.AUTO, parent: 'game', width: 640, height: 480, pixelArt: true, backgroundColor: '#1d1430',
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }, scene: [World],
  });
  window.__game = game;
  if (intro) {
    await new Promise(r => setTimeout(r, 400));
    await say(['Athens, long ago...', 'The city of the goddess Athena wakes up on a bright morning.', 'But something is wrong. Strange creatures have been seen on the roads...', 'Use the arrow keys or WASD to walk. Press Space to talk. Your team, bag and more are in the buttons at the bottom of the screen.']);
  }
}
start();
