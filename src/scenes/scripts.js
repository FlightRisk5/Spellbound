// Story events for characters with a `script` instead of plain lines.
import { S, save, healAll, makeMon, addMon, monName, maxHp } from '../engine/state.js';
import { STARTERS } from '../data/creatures.js';
import { say, choose, pickStarter, shop, toast, LESSONS } from '../ui/ui.js';
import { focusFor } from '../data/words.js';
import { G } from '../game.js';
import { PRINCESS_STARTERS } from '../data/creatures.js';
import { battle } from '../ui/battle.js';
import { blip } from '../engine/speech.js';

// ---- Princess Spell Quest
const JEWELS = [['Ruby', 'the Grumble Goblin in Bluebell Meadow'], ['Emerald', 'Ogre Bogg in Mushroom Hollow'], ['Sapphire', 'Muddy Octo at Sparkle Lake'], ['Amethyst', 'the Gloom Dragon in Whispering Woods'], ['Diamond', 'the Shadow Knight in Thornwood Castle']];
const nextJewel = () => JEWELS.find(([j]) => !S.laurels.includes(j));
const PRINCESS_SCRIPTS = {
  async queen(w) {
    if (!S.flags.starter) return say([`Oh, ${S.name}! I am so glad you are here.`, 'The Shadow Knight stole our five Crown Jewels!', 'Now monsters are making everyone grumpy.', 'Please talk to Fairy Lumi. She will help you.'], 'Queen');
    if (S.laurels.includes('Diamond')) return say(['All five jewels are home! You saved the kingdom.', 'I am so proud of you, my brave princess.'], 'Queen');
    const nj = nextJewel();
    return say([`You have ${S.laurels.length} of the 5 jewels. Wonderful!`, `Next, find ${nj[1]}.`], 'Queen');
  },
  async lumi(w) {
    if (!S.flags.starter) {
      await say(['Hello, Princess! I am Fairy Lumi.', 'Words are magic. When you spell a word, your friends get stronger!', 'Choose a forest friend to go with you.'], 'Fairy Lumi');
      const id = await pickStarter(PRINCESS_STARTERS);
      S.starter = id; addMon(makeMon(id, 5)); S.flags.starter = true; S.bag.ribbon += 5; S.bag.berry += 2; save(); blip('lvl');
      await say([`${monName(S.party[0])} is your friend now!`]);
      await say(['Here are 5 friendship ribbons and 2 berry tarts.', 'Grumpy friends hide in the tall grass. Break the grumpy spell, then give them a ribbon to make friends.', 'The Grumble Goblin has the first jewel. Go east to Bluebell Meadow!'], 'Fairy Lumi');
      w.refreshNpcs(); return;
    }
    const nj = nextJewel();
    if (!nj) return say(['You did it! The kingdom is happy again.'], 'Fairy Lumi');
    return say([`Next, find ${nj[1]}.`, 'If your friends get sleepy, visit a fairy fountain.'], 'Fairy Lumi');
  },
  async fountain(w, npc) {
    const opts = ['Heal my friends', ...(S.box.length ? ['Swap friends'] : []), 'No, thank you'];
    const k = await choose('The fountain fairy smiles. What would you like?', opts);
    if (npc.spawn) S.lastShrine = { map: w.mapName, x: npc.spawn[0], y: npc.spawn[1] };
    if (opts[k] === 'Heal my friends') { healAll(); save(); blip('lvl'); return say(['Sparkle sparkle! Your friends feel all better.'], 'Fountain Fairy'); }
    if (opts[k] === 'Swap friends') {
      const b = await choose('Which friend should come with you?', S.box.map(m => `${monName(m)} Lv ${m.lvl}`)); if (b < 0) return;
      if (S.party.length < 6) S.party.push(S.box.splice(b, 1)[0]);
      else { const p = await choose('Who should wait here?', S.party.map(m => `${monName(m)} Lv ${m.lvl}`)); if (p < 0) return; const out = S.party[p]; S.party[p] = S.box[b]; S.box[b] = out; }
      save(); return toast('Friends updated.');
    }
    save();
  },
  async ribbonGift(w) {
    if (S.flags.gift) return say(['Make the grumpy friend tired first. Then the ribbon works better!'], 'Rosie');
    S.flags.gift = true; S.bag.ribbon += 3; save(); blip('catch');
    return say(['Hi, Princess! Here are 3 more friendship ribbons.', 'Walk in the tall grass to find grumpy friends.'], 'Rosie');
  },
  async shadowKnight(w) {
    if (!S.defeated.k1 || !S.defeated.k2 || !S.defeated.k3) return say(['Ha! First beat my three knights!'], 'Shadow Knight');
    await say(['So, a princess has come for my jewels.', 'My shadow magic is strong. But is your word magic stronger?'], 'Shadow Knight');
    const res = await battle({ wild: false, foes: [makeMon('p_knight3', 16), makeMon('p_gloom', 16), makeMon('p_shadow', 18)], trainer: { name: 'The Shadow Knight' }, bg: 'dark', region: 5 });
    if (res !== 'win') { await w.whiteout(); return; }
    S.laurels.push('Diamond'); S.flags.jewel5 = true; S.dr += 200; const u = makeMon('p_unicorn', 15); addMon(u); save(); blip('lvl');
    await say(['No! My shadows are melting away!', 'You win, Princess. Here is the Diamond. I am sorry I was so grumpy.'], 'Shadow Knight');
    await say(['You got the Diamond! That is all 5 Crown Jewels!', 'A unicorn steps out of the shadows. It is Opal! She wants to be your friend!']);
    w.refreshNpcs();
    await say(['Go home to Rosewood Castle and show the Queen!', 'You can keep exploring, making friends and spelling new words.']);
  },
};

export const SCRIPTS = {
  ...PRINCESS_SCRIPTS,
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
    if (S.laurels.includes('Shield Laurel')) return say(['Three laurels! Sparta stands with us now. Keep training, hero. The Titans are not finished yet.'], 'Athena');
    if (S.laurels.includes('Sun Laurel')) return say(['Two laurels! Walk up to the Titan storm on the west road out of Delphi. The Sun Laurel will clear it.', 'Then follow the Gulf Road to Corinth and climb the Arcadian Pass to Sparta. Queen Gorgo waits there.'], 'Athena');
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
      'A Titan storm blocks the road out of Delphi toward Corinth. Walk up to it, and my laurel will clear it.', 'Beyond Corinth lies Sparta. Queen Gorgo will test you there.'], 'Apollo');
    await say(['Chapter 2 complete! Your next stop: the Titan storm on the west side of Delphi.']);
  },

  async storm(w) {
    await say(['Your Sun Laurel blazes like the sun...', 'Golden light pours into the storm clouds!']);
    w.cameras.main.flash(500, 255, 230, 120); blip('lvl'); await new Promise(r => setTimeout(r, 600));
    S.flags.storm = true; save(); w.loadMap(w.mapName, S.x, S.y, S.dir);
    await say(['The Titan storm melted away! The Gulf Road to Corinth is open.', 'Up ahead, wild creatures get tougher. From here on, your Ultimate move can be used. In typing levels it is a whole sentence!']);
  },

  async gorgoTrial(w) {
    if (S.laurels.includes('Shield Laurel')) return say(['Come back with your shield, or on it. That is what Spartan mothers told their sons. You came back with a laurel!'], 'Gorgo');
    if (!S.defeated.thera || !S.defeated.leon) return say(['A Spartan does not skip the line. Beat my two warriors first.'], 'Gorgo');
    await say(['I am Gorgo, Queen of Sparta.', 'Before the Persians invaded, a blank wax tablet arrived in Sparta. Everyone was puzzled. I said to scrape off the wax, and there was a secret warning written on the wood underneath.',
      'Small details matter. In my hall, so does every letter.', `My words are all about ${LESSONS[focusFor('dbl')].title.toLowerCase()}. Show me!`], 'Gorgo');
    const res = await battle({ wild: false, foes: [makeMon('laconhound', 24), makeMon('stymphalian', 25), makeMon('erymanthian', 26)], trainer: { name: 'Gorgo' }, bg: 'temple', region: 5, focus: 'dbl' });
    if (res !== 'win') { await w.whiteout(); return; }
    S.laurels.push('Shield Laurel'); S.dr += 500; S.flags.laurel3 = true; save(); blip('lvl');
    await say(['Well fought. Few words, all of them right. That is the Spartan way.', '(You got the Shield Laurel and 500 drachmas.)', 'The story of Gorgo and the wax tablet was written down by Herodotus, the first great Greek historian.',
      'With three laurels, the gods are getting their strength back. But the Titans still have most of the Words of Power.'], 'Gorgo');
    await say(['Chapter 3 complete! Keep training your team, filling your journal and practicing your sentences. More of Greece opens in the next update.']);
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
