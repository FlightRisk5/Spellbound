// Story events for characters with a `script` instead of plain lines.
import { S, save, healAll, makeMon, addMon, monName, maxHp } from '../engine/state.js';
import { STARTERS } from '../data/creatures.js';
import { say, choose, pickStarter, shop, toast, LESSONS } from '../ui/ui.js';
import { focusFor } from '../data/words.js';
import { battle } from '../ui/battle.js';
import { blip } from '../engine/speech.js';

export const SCRIPTS = {
  async mom(w) {
    if (!S.flags.starter) return say([`Good morning, ${S.name}!`, 'A messenger came from the Acropolis at sunrise.', 'Athena herself wants to see you in her temple! Go up the stairs north of the Agora.'], 'Mom');
    healAll(); save(); blip('lvl');
    return say([`Your team looks tired, ${S.name}. Rest a moment... there, all better!`, S.laurels.length ? 'The Owl Laurel! I am so proud of you.' : 'Remember, the Shrine of Asclepius heals your team too.'], 'Mom');
  },

  async athenaTemple(w) {
    if (!S.flags.starter) {
      await say([`Welcome, ${S.name}. I am Athena, goddess of wisdom.`, 'Last night the Titans broke out of Tartarus, the deep prison under the earth.',
        'They stole the Words of Power. Our magic is written in words, and without them the gods grow weak.',
        'Monsters now roam the roads of Greece. I need a young hero who is good with words.', 'Every word you spell correctly wins some of that power back.',
        'Choose a creature to travel with you.'], 'Athena');
      const id = await pickStarter(STARTERS);
      S.starter = id; addMon(makeMon(id, 5)); S.flags.starter = true; S.bag.scroll += 5; save(); blip('lvl');
      await say([`${monName(S.party[0])} joined your team!`]);
      await say(['A fine choice. My little owl, Noctua, will watch over you. Owls see everything.',
        'Take these 5 binding scrolls. Weaken a wild creature, then use a scroll and spell the word on it to catch the creature.',
        'When you have a team of two, come to the Stoa south of the Agora and face my trial for the Owl Laurel.',
        'One more thing. Deimos, son of Ares, also set out this morning. He is fast and proud. Be ready.'], 'Athena');
      w.refreshNpcs(); return;
    }
    if (S.laurels.includes('Sun Laurel')) return say(['Two laurels! Apollo is shining again. The road to Sparta is next, once the Titan storm clears.'], 'Athena');
    if (S.laurels.includes('Owl Laurel')) return say(['Walk east on Marathon Road. My laurel will break the Titans\' boulder.', 'Beyond it lies Marathon, and then the Parnassus Trail up to Delphi, where Apollo waits.'], 'Athena');
    return say(['Catch a second creature on Marathon Road, then face my trial at the Stoa.', 'Tip: Sea beats Forge, Forge beats Wild, and Wild beats Sea.'], 'Athena');
  },

  async scrollGift(w) {
    if (S.flags.gift) return say(['Weaken a creature first. The lower its health, the easier it is to bind!'], 'Cleo');
    S.flags.gift = true; S.bag.scroll += 3; save(); blip('catch');
    return say(['You are one of Athena\'s heroes? Then take these! (You got 3 binding scrolls.)', 'Creatures hide in the tall grass. Walk through it to find them.'], 'Cleo');
  },

  async boulder(w) {
    await say(['Your Owl Laurel starts to glow...', 'A beam of silver light shoots out and strikes the boulder!']);
    w.cameras.main.shake(500, 0.01); blip('lvl'); await new Promise(r => setTimeout(r, 600));
    S.flags.boulder = true; save(); w.loadMap(w.mapName, S.x, S.y, S.dir);
    await say(['The boulder crumbled to pieces! The road to Marathon is open.']);
  },

  async apolloTrial(w) {
    if (S.laurels.includes('Sun Laurel')) return say(['The Sun Laurel suits you. Go well, wordsmith.'], 'Apollo');
    if (!S.defeated.lykos || !S.defeated.phoebe) return say(['My priests guard this hall. Get past them first.'], 'Apollo');
    await say(['I am Apollo, god of light, music and prophecy.', 'In my temple, words that sound the same must be spelled exactly right. Ready?'], 'Apollo');
    const res = await battle({ wild: false, foes: [makeMon('korax', 15), makeMon('castalia', 16), makeMon('python', 18)], trainer: { name: 'Apollo' }, bg: 'temple', region: 3, focus: 'homo' });
    if (res !== 'win') { await w.whiteout(); return; }
    S.laurels.push('Sun Laurel'); S.dr += 400; S.flags.laurel2 = true; save(); blip('lvl');
    await say(['Brilliant! Your words ring true. Take the Sun Laurel.', '(You got the Sun Laurel and 400 drachmas.)', 'My light is shining again. The Titans will not like that.',
      'A Titan storm still blocks the road west to Sparta. When it clears, Queen Gorgo will test you there.'], 'Apollo');
    await say(['Chapter 2 complete! Keep training your team. The road to Sparta opens in the next update.']);
  },

  async shop(w) { await say([`Welcome to the ${w.map.name}! What can I get you?`], 'Merchant'); await shop(w.map.town, w.map.name); },

  async heal(w) {
    const opts = ['Heal my team', ...(S.box.length ? ['Swap creatures'] : []), 'Never mind'];
    const k = await choose('Welcome to the Shrine of Asclepius.', opts);
    if (opts[k] === 'Heal my team') { healAll(); save(); blip('lvl'); return say(['Your team is fully healed. Asclepius protects you!'], 'Priest'); }
    if (opts[k] === 'Swap creatures') {
      const b = await choose('Which resting creature should join you?', S.box.map(m => `${monName(m)} Lv ${m.lvl}`)); if (b < 0) return;
      if (S.party.length < 6) { S.party.push(S.box.splice(b, 1)[0]); }
      else { const p = await choose('Who should rest here instead?', S.party.map(m => `${monName(m)} Lv ${m.lvl}`)); if (p < 0) return; const out = S.party[p]; S.party[p] = S.box[b]; S.box[b] = out; }
      save(); return toast('Team updated.');
    }
  },

  async athenaTrial(w, npc) {
    if (S.laurels.includes('Owl Laurel')) return say(['You have already earned my laurel. Go well, hero.'], 'Athena');
    if (!S.defeated.iris || !S.defeated.nikos) return say(['First, get past my two apprentices.'], 'Athena');
    await say(['You made it through the Stoa. Now face me!', `My words are all about ${LESSONS[focusFor('ie')].title.toLowerCase()}. Remember the scroll by the door!`], 'Athena');
    const res = await battle({ wild: false, foes: [makeMon('glaux', 8), makeMon('myrmidon', 9), makeMon('dryad', 10)], trainer: { name: 'Athena' }, bg: 'temple', region: 1, focus: 'ie' });
    if (res !== 'win') { await w.whiteout(); return; }
    S.laurels.push('Owl Laurel'); S.dr += 300; S.flags.laurel1 = true; save(); blip('lvl');
    await say(['Wise and swift. You have earned the Owl Laurel!', '(You got the Owl Laurel and 300 drachmas.)', 'Part of my power has returned. I can feel it.',
      'The Titans blocked the road east with a boulder. Walk up to it on Marathon Road. My laurel\'s power will break it.',
      'Beyond it, go through Marathon and climb the Parnassus Trail to Delphi. Apollo guards the next laurel there.'], 'Athena');
    await say(['Chapter 1 complete! Your next stop: the boulder at the east end of Marathon Road.']);
  },
};
