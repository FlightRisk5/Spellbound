// Spelling word bank. Each entry: [word, tier, pattern, clue sentence].
// Tiers: 1 easy, 2 medium, 3 hard (all 6th grade), 4 6th-grade challenge, 5 stretch (7th-8th grade).
export const PAT = {
  ie: 'ie / ei', silent: 'Silent letters', gh: 'gh and ph', dbl: 'Double letters', sfx: 'Adding -ed / -ing',
  schwa: 'Hidden vowels', homo: 'Sound-alikes', tion: '-tion / -sion', ous: '-ous endings', able: '-able / -ible',
  ance: '-ance / -ence / -ant / -ent', pre: 'Prefixes', ly: '-ly / -ful',
};

const RAW = [
  // ---- tier 1
  ['friend',1,'ie','My best friend lives across the river.'],['piece',1,'ie','She saved the last piece of pie for me.'],['believe',1,'ie','I believe the storm will pass by morning.'],['field',1,'ie','Sheep grazed in the olive field.'],['eight',1,'ie','A spider has eight legs.'],
  ['answer',1,'silent','Raise your hand if you know the answer.'],['island',1,'silent','The ship sailed toward a small island.'],['would',1,'silent','I would love to ride a pegasus.'],['could',1,'silent','The owl could see in the dark.'],['should',1,'silent','You should bring a cloak.'],['listen',1,'silent','Listen to the waves on the beach.'],
  ['thought',1,'gh','I thought the cave would be darker.'],['through',1,'gh','We hiked through the misty forest.'],['enough',1,'gh','Do we have enough water for the trip?'],['caught',1,'gh','The fisherman caught a huge fish.'],['laugh',1,'gh','The joke made everyone laugh.'],['night',1,'gh','The owl hunts at night.'],
  ['swimming',1,'sfx','We went swimming at the lake.'],['stopped',1,'sfx','The cart stopped at the edge of the cliff.'],['running',1,'sfx','The runner was running all the way to Athens.'],['hoping',1,'sfx','I am hoping for a sunny day.'],
  ['because',1,'schwa','We stayed inside because it was raining.'],['people',1,'schwa','Many people came to the festival.'],['again',1,'schwa','Can you play that song again?'],['every',1,'schwa','I feed my cat every morning.'],
  ['their',1,'homo','The soldiers polished their shields.'],['there',1,'homo','Put the map over there on the table.'],['whose',1,'homo','Whose sandal is this?'],['too',1,'homo','The soup was too hot to eat.'],['your',1,'homo','Is this your shield?'],['hear',1,'homo','Can you hear the waves?'],['here',1,'homo','Come here and look at this map.'],['knew',1,'homo','She knew the answer right away.'],['write',1,'homo','Write your name on the scroll.'],['right',1,'homo','Turn right at the fountain.'],['whole',1,'homo','He ate the whole fig.'],['hole',1,'homo','The snake hid in a hole.'],['two',1,'homo','Two owls sat on the column.'],['its',1,'homo','The owl flapped its wings.'],["it's",1,'homo',"It's a sunny day in Delphi."],['bare',1,'homo','The hilltop was bare and rocky.'],['peace',1,'homo','The two cities finally made peace.'],['threw',1,'homo','The Titan threw a huge boulder.'],
  ['action',1,'tion','The story was full of action.'],['nation',1,'tion','The whole nation celebrated the victory.'],['question',1,'tion','The sphinx asked a tricky question.'],
  ['famous',1,'ous','The famous hero sailed across the sea.'],['careful',1,'ly','Be careful on the rocky trail.'],['really',1,'ly','That was a really close battle.'],['finally',1,'ly','We finally reached the top of the hill.'],['helpful',1,'ly','The shopkeeper was very helpful.'],['unhappy',1,'pre','The lost goat looked unhappy.'],['redo',1,'pre','I had to redo my homework.'],
  // ---- tier 2
  ['receive',2,'ie','You will receive a reward for your bravery.'],['neighbor',2,'ie','Our neighbor has a friendly dog.'],['height',2,'ie','The temple stood at a great height.'],['chief',2,'ie','The chief of the village gave a speech.'],['shield',2,'ie','The warrior raised her shield.'],['weigh',2,'ie','How much does the bronze helmet weigh?'],
  ['science',2,'silent','Our science class studied volcanoes.'],['knowledge',2,'silent','Reading scrolls builds your knowledge.'],['Wednesday',2,'silent','We have art class every Wednesday.'],['knight',2,'silent','The knight rode a silver horse.'],['guard',2,'silent','A stone guard stood at the gate.'],['guess',2,'silent','Can you guess the secret word?'],
  ['photograph',2,'gh','I took a photograph of the waterfall.'],['paragraph',2,'gh','Write one paragraph about your adventure.'],
  ['beginning',2,'sfx','The beginning of the story was exciting.'],['happened',2,'sfx','Nobody knew what happened to the treasure.'],['traveling',2,'sfx','We are traveling to the mountains.'],
  ['different',2,'schwa','Each creature has a different power.'],['favorite',2,'schwa','Figs are my favorite fruit.'],['probably',2,'schwa','It will probably rain tomorrow.'],['library',2,'schwa','I borrowed three scrolls from the library.'],['February',2,'schwa','My birthday is in February.'],['surprise',2,'schwa','The party was a big surprise.'],['vegetable',2,'schwa','A carrot is my favorite vegetable.'],['interesting',2,'schwa','The museum had an interesting statue.'],
  ["they're",2,'homo',"They're going to the temple tonight."],["you're",2,'homo',"You're going to love this game."],['weather',2,'homo','The weather on the mountain changed quickly.'],['whether',2,'homo',"I can't decide whether to go left or right."],
  ["who's",2,'homo',"Who's ready for the trial?"],['allowed',2,'homo','No one is allowed inside after dark.'],['aloud',2,'homo','Read the poem aloud.'],['desert',2,'homo','A camel can cross the desert.'],['dessert',2,'homo','Honey cakes were served for dessert.'],['passed',2,'homo','We passed the old theater on the way.'],['past',2,'homo','In the past, people asked the Oracle for advice.'],['break',2,'homo',"Don't break the clay jar."],['sight',2,'homo','The temple was a beautiful sight.'],['site',2,'homo','This is the site of an ancient temple.'],['plain',2,'homo','Marathon is a wide, flat plain.'],['guessed',2,'homo','She guessed the answer to the riddle.'],
  ['tomorrow',2,'dbl','We will leave for the coast tomorrow.'],['address',2,'dbl','Write your address on the envelope.'],
  ['disappear',2,'pre','The fog will disappear by noon.'],['misspell',2,'pre','Try not to misspell your own name!'],
  ['decision',2,'tion','Choosing a partner is a big decision.'],['explosion',2,'tion','The volcano erupted with a loud explosion.'],['invitation',2,'tion','We got an invitation to the feast.'],['attention',2,'tion',"Pay attention to the guardian's moves."],
  ['possible',2,'able','Anything is possible with practice.'],['terrible',2,'able','A terrible storm hit the town.'],['valuable',2,'able','The gem was very valuable.'],
  ['dangerous',2,'ous','Crossing the canyon at night is dangerous.'],['enormous',2,'ous','An enormous wave crashed on the shore.'],['mysterious',2,'ous','A mysterious light glowed in the cave.'],
  ['usually',2,'ly','I usually walk to school.'],['important',2,'ance','This is an important mission.'],['excellent',2,'ance','You did an excellent job!'],
  // ---- tier 3
  ['principal',3,'homo','The principal visited our class.'],['principle',3,'homo','Honesty is an important principle.'],['capital',3,'homo','Athens is the capital of Greece.'],['affect',3,'homo','The weather can affect the olive harvest.'],['effect',3,'homo','The storm had a big effect on the town.'],
  ['ancient',3,'ie','We found an ancient map in the attic.'],['weird',3,'ie','The creature made a weird humming sound.'],['foreign',3,'ie','She can speak a foreign language.'],['ceiling',3,'ie','Paintings covered the ceiling of the temple.'],['receipt',3,'ie','Keep the receipt from the market.'],['deceive',3,'ie','The tricky fox tried to deceive the crow.'],['yield',3,'ie','The farmers hope the olive trees yield a big harvest.'],['fierce',3,'ie','A fierce wind blew across the sea.'],
  ['rhythm',3,'silent','The drums kept a steady rhythm.'],['muscle',3,'silent','Lifting stones builds muscle.'],['scissors',3,'silent','Cut the paper with scissors.'],['geography',3,'gh','Geography is the study of the earth.'],
  ['necessary',3,'dbl','Is it necessary to bring a torch?'],['committee',3,'dbl','The committee chose a new mascot.'],['occasion',3,'dbl','Her birthday was a special occasion.'],['unnecessary',3,'pre','Shouting is unnecessary in the library.'],
  ['separate',3,'schwa','Please separate the red stones from the blue ones.'],['environment',3,'schwa','We must protect the environment.'],['government',3,'schwa','Athens had a government run by its citizens.'],['temperature',3,'schwa','The temperature dropped below freezing.'],['calendar',3,'schwa','Mark the date on the calendar.'],
  ['comfortable',3,'able','The inn had a comfortable bed.'],['visible',3,'able','The lighthouse was visible from miles away.'],['courageous',3,'ous','The courageous hero faced the monster.'],
  ['especially',3,'ly','I love the beach, especially in July.'],['immediately',3,'ly','The guard opened the gate immediately.'],['sincerely',3,'ly','She ended her letter with the word sincerely.'],
  ['appearance',3,'ance','The phoenix made a sudden appearance.'],['difference',3,'ance','Can you tell the difference between the twins?'],['confidence',3,'ance','Practice gives you confidence.'],
  // ---- tier 4
  ['stationary',4,'homo','The statue stayed stationary while everyone moved around it.'],['stationery',4,'homo','She wrote the letter on fancy stationery.'],['compliment',4,'homo','He gave her a kind compliment.'],['complement',4,'homo','Honey is a good complement to yogurt.'],
  ['conscience',4,'silent','His conscience told him to return the coin.'],['conscious',4,'ous','The hero was still conscious after the fall.'],['silhouette',4,'silent',"We saw the dragon's silhouette against the moon."],['guarantee',4,'silent','I guarantee you will enjoy the show.'],['restaurant',4,'silent','We ate dinner at a seaside restaurant.'],
  ['embarrass',4,'dbl',"Please don't embarrass me in front of my friends."],['accommodate',4,'dbl','The inn can accommodate twenty travelers.'],['occurrence',4,'dbl','Rain in the desert is a rare occurrence.'],['recommend',4,'dbl','I recommend the mountain trail.'],['exaggerate',4,'dbl',"Don't exaggerate the size of the fish!"],['parallel',4,'dbl','The two roads run parallel to each other.'],['opportunity',4,'dbl','This is your opportunity to win.'],
  ['privilege',4,'schwa','It is a privilege to meet the queen.'],['definitely',4,'schwa','I will definitely come to your game.'],['boundary',4,'schwa','The river marks the boundary of the kingdom.'],['curiosity',4,'schwa','Curiosity led the fox into the cave.'],
  ['independent',4,'ance','The cat is very independent.'],['maintenance',4,'ance','The old bridge needs maintenance.'],['perseverance',4,'ance','Perseverance helped her climb the cliff.'],
  ['mischievous',4,'ie','The mischievous satyr hid my sandals.'],['achievement',4,'ie','Reaching the summit was a huge achievement.'],['seize',4,'ie','Seize the moment and take your shot.'],
  ['noticeable',4,'able','The scratch on the shield was noticeable.'],['irresistible',4,'able','The smell of fresh bread was irresistible.'],['responsible',4,'able','You are responsible for feeding the griffin.'],
  ['lightning',4,'sfx','Lightning flashed over the mountain.'],['pronunciation',4,'pre','Check the pronunciation of the spell.'],
  // ---- tier 5 (stretch)
  ['conscientious',5,'silent','A conscientious student checks her work twice.'],['rhythmic',5,'silent','The rhythmic oars pushed the ship forward.'],['millennium',5,'dbl','A millennium is a thousand years.'],['questionnaire',5,'dbl','Please fill out the short questionnaire.'],['occasionally',5,'dbl','We occasionally see dolphins in the bay.'],
  ['bureaucracy',5,'schwa','The city had a slow bureaucracy.'],['camouflage',5,'schwa','The lizard uses camouflage to hide.'],['vacuum',5,'dbl','Space is almost a perfect vacuum.'],['onomatopoeia',5,'schwa','Buzz and hiss are examples of onomatopoeia.'],
  ['surveillance',5,'ance','The guards kept the gate under surveillance.'],['convenience',5,'ance','The market was built for the convenience of travelers.'],['inevitable',5,'able','After so much rain, the flood was inevitable.'],['indispensable',5,'able','A good map is indispensable on a long journey.'],
  ['unnecessarily',5,'pre','He spoke unnecessarily loudly.'],['acquaintance',5,'ance','She is an old acquaintance of my father.'],['miscellaneous',5,'ous','The box held miscellaneous tools.'],['hypocrisy',5,'schwa','Saying one thing and doing another is hypocrisy.'],
];

export const WORDS = RAW.map(([w, t, p, s]) => ({ w, t, p, s }));
export const BY_WORD = Object.fromEntries(WORDS.map(x => [x.w.toLowerCase(), x]));

// Short phrases and sentences for Ultimate moves (used from Sparta onward).
export const LINES = [
  ['the owl of Athens', 1], ['a field of olive trees', 1], ['their shields were bright', 1], ['we caught a satyr', 1],
  ['I believe you will receive a prize.', 2], ['The weather was different on Wednesday.', 2], ['Our neighbor found an ancient map.', 2],
  ['It is necessary to pay attention.', 3], ['A fierce wind blew through the ancient temple.', 3], ['The mischievous satyr caused an explosion.', 3],
].map(([s, t]) => ({ s, t }));
