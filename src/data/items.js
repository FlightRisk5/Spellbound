// Items and souvenirs, one set per game (swapped by useItems). `town` is the first market that sells it;
// later towns sell everything earlier towns do. use: 'field', 'battle' or 'both'.
// act says what it does: heal30, healfull, revive, healteam, hint, retry, swift, bind, bind2, repel.
// Rule: items can help with spelling (a hint, a second try) but never skip a word.
const OLY_TOWNS = ['athens', 'marathon', 'delphi'];

const OLY_ITEMS = {
  ambrosia:   { name: 'Ambrosia', e: '🍯', price: 25, town: 'athens', use: 'both', act: 'heal30', desc: 'Food of the gods. Heals 30 HP.' },
  nectar:     { name: 'Nectar', e: '🏺', price: 60, town: 'athens', use: 'both', act: 'healfull', desc: 'Drink of the gods. Fully heals one creature.' },
  scroll:     { name: 'Binding Scroll', e: '📜', price: 20, town: 'athens', use: 'battle', act: 'bind', desc: 'Use on a wild creature, then spell a word to catch it.' },
  owleye:     { name: "Owl's Eye", e: '🦉', price: 30, town: 'athens', use: 'battle', act: 'hint', desc: 'Shows the first letter of your next word. Words spelled with a hint do not count toward mastery.' },
  feather:    { name: 'Phoenix Feather', e: '🪶', price: 80, town: 'marathon', use: 'both', act: 'revive', desc: 'Brings a fainted creature back with half its HP.' },
  sandals:    { name: "Runner's Sandals", e: '👡', price: 40, town: 'marathon', use: 'battle', act: 'swift', desc: 'For one battle, correct words typed close to your usual speed count as swift hits.' },
  pipes:      { name: "Pan's Pipes", e: '🎶', price: 35, town: 'marathon', use: 'field', act: 'repel', desc: 'Wild creatures stay away for 100 steps.' },
  goldscroll: { name: 'Golden Scroll', e: '✨', price: 50, town: 'delphi', use: 'battle', act: 'bind2', desc: 'A binding scroll that is much more likely to work.' },
  quill:      { name: "Muse's Quill", e: '🖋️', price: 45, town: 'delphi', use: 'battle', act: 'retry', desc: 'If you miss your next word, you get one more try before the foe attacks.' },
  honeycake:  { name: 'Honey Cake', e: '🍰', price: 70, town: 'delphi', use: 'both', act: 'healteam', desc: 'Heals every creature on your team by 25 HP.' },
};

const OLY_SOUVENIRS = {
  owlcoin:   { name: 'Owl Coin Replica', e: '🪙', price: 50, town: 'athens', fact: 'Athens made silver coins called tetradrachms, with Athena on one side and her owl on the other. People nicknamed them "owls."' },
  olive:     { name: 'Olive Branch', e: '🫒', price: 30, town: 'athens', fact: 'Olive oil was one of the most important goods in ancient Athens. It was used for food, for lamps, and by athletes to clean their skin.' },
  fennel:    { name: 'Sprig of Fennel', e: '🌾', price: 30, town: 'marathon', fact: '"Marathon" is the Greek word for fennel. The plain where the famous battle happened was covered in it.' },
  helmet:    { name: 'Hoplite Helmet Replica', e: '⛑️', price: 90, town: 'marathon', fact: 'Greek foot soldiers called hoplites wore bronze helmets and carried big round shields. They fought in tight rows called a phalanx.' },
  omphalos:  { name: 'Little Omphalos', e: '🪨', price: 60, town: 'delphi', fact: 'The omphalos was a carved stone at Delphi. Greeks called Delphi the "navel of the world," and omphalos means navel.' },
  laurelwreath: { name: 'Pythian Laurel Wreath', e: '🌿', price: 120, town: 'delphi', fact: 'Winners at the Pythian Games in Delphi were crowned with laurel leaves, the plant sacred to Apollo.' },
};

// ---- Princess Spell Quest
const PRN_TOWNS = ['rosewood', 'hollow'];
const PRN_ITEMS = {
  berry:     { name: 'Berry Tart', e: '🥧', price: 20, town: 'rosewood', use: 'both', act: 'heal30', desc: 'A yummy snack. Heals 30.' },
  ribbon:    { name: 'Friendship Ribbon', e: '🎀', price: 15, town: 'rosewood', use: 'battle', act: 'bind', desc: 'Give it to a grumpy friend, then spell a word to make friends.' },
  fairydust: { name: 'Fairy Dust', e: '✨', price: 25, town: 'rosewood', use: 'battle', act: 'hint', desc: 'Makes the first letter of your next word sparkle.' },
  nectar:    { name: 'Rainbow Juice', e: '🧃', price: 45, town: 'rosewood', use: 'both', act: 'healfull', desc: 'Makes one friend feel all better.' },
  wakeup:    { name: 'Wake-up Flower', e: '🌼', price: 50, town: 'hollow', use: 'both', act: 'revive', desc: 'Wakes up a friend who fell asleep.' },
  goldribbon:{ name: 'Golden Ribbon', e: '🏅', price: 40, town: 'hollow', use: 'battle', act: 'bind2', desc: 'A special ribbon. Making friends is much easier.' },
  wand:      { name: 'Try-Again Wand', e: '🪄', price: 35, town: 'hollow', use: 'battle', act: 'retry', desc: 'If you miss your next word, you get one more try.' },
  picnic:    { name: 'Picnic Basket', e: '🧺', price: 60, town: 'hollow', use: 'both', act: 'healteam', desc: 'Everyone shares a picnic. Heals all friends by 25.' },
  bell:      { name: 'Quiet Bell', e: '🔔', price: 30, town: 'hollow', use: 'field', act: 'repel', desc: 'Grumpy creatures stay away for 100 steps.' },
};
const PRN_SOUVENIRS = {
  butterfly: { name: 'Butterfly Sticker', e: '🦋', price: 20, town: 'rosewood', fact: 'Butterflies taste things with their feet!' },
  hedgehog:  { name: 'Hedgehog Sticker', e: '🦔', price: 20, town: 'rosewood', fact: 'A hedgehog rolls into a spiky ball to stay safe.' },
  crown:     { name: 'Crown Sticker', e: '👑', price: 40, town: 'rosewood', fact: 'Some real crowns are covered in jewels and are hundreds of years old.' },
  owl:       { name: 'Owl Sticker', e: '🦉', price: 25, town: 'hollow', fact: 'Owls can turn their heads very far around to look behind them.' },
  frog:      { name: 'Frog Sticker', e: '🐸', price: 25, town: 'hollow', fact: 'Frogs drink water through their skin.' },
  snail:     { name: 'Snail Sticker', e: '🐌', price: 30, town: 'hollow', fact: 'A snail carries its house on its back.' },
};

const SETS = { olympus: [OLY_ITEMS, OLY_SOUVENIRS, OLY_TOWNS], princess: [PRN_ITEMS, PRN_SOUVENIRS, PRN_TOWNS] };
export const ITEMS = {}, SOUVENIRS = {}, TOWNS = [];
export function useItems(game) {
  const [it, sv, tw] = SETS[game] || SETS.olympus;
  for (const k in ITEMS) delete ITEMS[k]; for (const k in SOUVENIRS) delete SOUVENIRS[k];
  Object.assign(ITEMS, it); Object.assign(SOUVENIRS, sv); TOWNS.length = 0; TOWNS.push(...tw);
}
useItems('olympus');
// Every item id from both games, so a save has a slot for each.
export const ALL_ITEM_IDS = [...new Set([...Object.keys(OLY_ITEMS), ...Object.keys(PRN_ITEMS)])];
export const sellsHere = (item, town) => TOWNS.indexOf(item.town) <= TOWNS.indexOf(town);
