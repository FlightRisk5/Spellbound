// Story events for characters with a `script` instead of plain lines.
import { S, save, healAll, makeMon, addMon, monName, maxHp } from '../engine/state.js';
import { STARTERS } from '../data/creatures.js';
import { say, choose, pickStarter, shop, toast } from '../ui/ui.js';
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
    if (S.laurels.includes('Owl Laurel')) return say(['You carry my laurel well. The road east will open soon. The Titans cannot block it forever.'], 'Athena');
    return say(['Catch a second creature on Marathon Road, then face my trial at the Stoa.', 'Tip: Sea beats Forge, Forge beats Wild, and Wild beats Sea.'], 'Athena');
  },

  async scrollGift(w) {
    if (S.flags.gift) return say(['Weaken a creature first. The lower its health, the easier it is to bind!'], 'Cleo');
    S.flags.gift = true; S.bag.scroll += 3; save(); blip('catch');
    return say(['You are one of Athena\'s heroes? Then take these! (You got 3 binding scrolls.)', 'Creatures hide in the tall grass. Walk through it to find them.'], 'Cleo');
  },

  async shop(w) { await say(['Welcome to the Agora! What can I get you?'], 'Merchant'); await shop(); },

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
    await say(['You made it through the Stoa. Now face me!', 'I will use words that follow the ie and ei rule, and words that break it.'], 'Athena');
    const res = await battle({ wild: false, foes: [makeMon('glaux', 8), makeMon('myrmidon', 9), makeMon('dryad', 10)], trainer: { name: 'Athena' }, bg: 'temple', region: 1, focus: 'ie' });
    if (res !== 'win') { await w.whiteout(); return; }
    S.laurels.push('Owl Laurel'); S.dr += 300; S.flags.laurel1 = true; save(); blip('lvl');
    await say(['Wise and swift. You have earned the Owl Laurel!', '(You got the Owl Laurel and 300 drachmas.)', 'Part of my power has returned. I can feel it.',
      'The Titans have blocked the road east with a boulder. When the next part of your journey is ready, it will lead you to Marathon and on to Delphi.'], 'Athena');
    await say(['🎉 You finished the first chapter of Spellbound: Legends of Olympus!', 'Keep exploring, catch more creatures and level up your team. More of Greece is coming soon.']);
  },
};
