// Entry point: title screen, then the game world.
import { hasSave, load, setState, freshState, save, S } from './engine/state.js';
import { titleScreen, say } from './ui/ui.js';
import { World } from './scenes/World.js';

async function start() {
  const pick = await titleScreen(hasSave());
  let intro = false;
  if (pick === 'continue') load();
  else { setState(freshState(pick.name)); S.map = 'home'; S.x = 5; S.y = 4; S.dir = 'down'; save(); intro = true; }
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
