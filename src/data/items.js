// Items and souvenirs. `town` is the first market that sells it; later towns sell everything earlier towns do.
// use: 'field' = from the bag on the map, 'battle' = only in battle, 'both'.
// Rule: items can help with spelling (a hint, a second try) but never skip a word.
export const TOWNS = ['athens', 'marathon', 'delphi'];

export const ITEMS = {
  ambrosia:   { name: 'Ambrosia', e: '🍯', price: 25, town: 'athens', use: 'both', desc: 'Food of the gods. Heals 30 HP.' },
  nectar:     { name: 'Nectar', e: '🏺', price: 60, town: 'athens', use: 'both', desc: 'Drink of the gods. Fully heals one creature.' },
  scroll:     { name: 'Binding Scroll', e: '📜', price: 20, town: 'athens', use: 'battle', desc: 'Use on a wild creature, then spell a word to catch it.' },
  owleye:     { name: "Owl's Eye", e: '🦉', price: 30, town: 'athens', use: 'battle', desc: 'Shows the first letter of your next word. Words spelled with a hint do not count toward mastery.' },
  feather:    { name: 'Phoenix Feather', e: '🪶', price: 80, town: 'marathon', use: 'both', desc: 'Brings a fainted creature back with half its HP.' },
  sandals:    { name: "Runner's Sandals", e: '👡', price: 40, town: 'marathon', use: 'battle', desc: 'For one battle, correct words typed close to your usual speed count as swift hits.' },
  pipes:      { name: "Pan's Pipes", e: '🎶', price: 35, town: 'marathon', use: 'field', desc: 'Wild creatures stay away for 100 steps.' },
  goldscroll: { name: 'Golden Scroll', e: '✨', price: 50, town: 'delphi', use: 'battle', desc: 'A binding scroll that is much more likely to work.' },
  quill:      { name: "Muse's Quill", e: '🖋️', price: 45, town: 'delphi', use: 'battle', desc: 'If you miss your next word, you get one more try before the foe attacks.' },
  honeycake:  { name: 'Honey Cake', e: '🍰', price: 70, town: 'delphi', use: 'both', desc: 'Heals every creature on your team by 25 HP.' },
};

export const SOUVENIRS = {
  owlcoin:   { name: 'Owl Coin Replica', e: '🪙', price: 50, town: 'athens', fact: 'Athens made silver coins called tetradrachms, with Athena on one side and her owl on the other. People nicknamed them "owls."' },
  olive:     { name: 'Olive Branch', e: '🫒', price: 30, town: 'athens', fact: 'Olive oil was one of the most important goods in ancient Athens. It was used for food, for lamps, and by athletes to clean their skin.' },
  fennel:    { name: 'Sprig of Fennel', e: '🌾', price: 30, town: 'marathon', fact: '"Marathon" is the Greek word for fennel. The plain where the famous battle happened was covered in it.' },
  helmet:    { name: 'Hoplite Helmet Replica', e: '⛑️', price: 90, town: 'marathon', fact: 'Greek foot soldiers called hoplites wore bronze helmets and carried big round shields. They fought in tight rows called a phalanx.' },
  omphalos:  { name: 'Little Omphalos', e: '🪨', price: 60, town: 'delphi', fact: 'The omphalos was a carved stone at Delphi. Greeks called Delphi the "navel of the world," and omphalos means navel.' },
  laurelwreath: { name: 'Pythian Laurel Wreath', e: '🌿', price: 120, town: 'delphi', fact: 'Winners at the Pythian Games in Delphi were crowned with laurel leaves, the plant sacred to Apollo.' },
};

export const sellsHere = (item, town) => TOWNS.indexOf(item.town) <= TOWNS.indexOf(town);
