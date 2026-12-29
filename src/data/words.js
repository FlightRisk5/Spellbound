// Spelling word banks, one per grade level. Each entry: [word, tier, pattern, clue sentence].
// Grade 6 tiers: 1 easy, 2 medium, 3 hard (all 6th grade), 4 6th-grade challenge, 5 stretch (7th-8th grade).
// Grade 3 tiers: 1 2nd-grade review, 2 3rd-grade core, 3 harder 3rd grade, 4 3rd-grade challenge, 5 stretch (4th grade).
// A player's bank is chosen with setGrade(); WORDS, BY_WORD and LINES then point at that bank.
export const PAT = {
  short: 'Short vowels', silente: 'Silent e (magic e)', blend: 'Blends (st, fr, gr...)', dig: 'sh / ch / th / wh / ck',
  rctl: 'ar / or / er / ir / ur', vteam: 'Vowel teams (ai, ee, oa...)', plural: 'Plurals (-s / -es)', compound: 'Compound words',
  contr: 'Contractions', sight: 'Tricky sight words', igh: '-igh words',
  two: 'Two-letter words', a: 'Short a (cat)', e: 'Short e (bed)', i: 'Short i (pig)', o: 'Short o (dog)', u: 'Short u (sun)', long: 'Long vowels (tree, moon)',
  ie: 'ie / ei', silent: 'Silent letters', gh: 'gh and ph', dbl: 'Double letters', sfx: 'Adding -ed / -ing',
  schwa: 'Hidden vowels', homo: 'Sound-alikes', tion: '-tion / -sion', ous: '-ous endings', able: '-able / -ible',
  ance: '-ance / -ence / -ant / -ent', pre: 'Prefixes', ly: '-ly / -ful',
};

const RAW6 = [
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

// ---------------------------------------------------------------- grade 3
const RAW3 = [
  // ---- tier 1: 2nd-grade review
  ['jump',1,'blend','The goat can jump over the wall.'],['stop',1,'blend','Stop at the edge of the cliff.'],['frog',1,'blend','A frog sat by the pond.'],['nest',1,'blend','The owl has a nest in the tree.'],['sand',1,'blend','The beach is full of sand.'],['drum',1,'blend','Bang the drum to start the race.'],
  ['fish',1,'dig','A fish swam in the sea.'],['duck',1,'dig','The duck swam across the lake.'],['shop',1,'dig','We went to the shop for bread.'],['bath',1,'dig','The dog needs a bath.'],
  ['bell',1,'short','Ring the bell at the temple.'],['milk',1,'short','The goat gives milk.'],['sun',1,'short','The sun is hot today.'],['hill',1,'short','We climbed up the hill.'],['bed',1,'short','I sleep in my bed.'],
  ['said',1,'sight','"Hello," said the owl.'],['was',1,'sight','The boat was very fast.'],['they',1,'sight','They walked to the market.'],['have',1,'sight','I have two sandals.'],['what',1,'sight','What is in the box?'],['some',1,'sight','Can I have some grapes?'],['come',1,'sight','Come and see the statue!'],['from',1,'sight','The ship came from far away.'],
  // ---- tier 2: 3rd-grade core
  ['cake',2,'silente','We ate honey cake at the party.'],['bike',2,'silente','I ride my bike to school.'],['home',2,'silente','It is time to go home.'],['cute',2,'silente','The baby goat is so cute.'],['stone',2,'silente','The temple is made of stone.'],['smile',2,'silente','Her smile was very big.'],['snake',2,'silente','A snake hid under a rock.'],['brave',2,'silente','The brave hero faced the monster.'],
  ['rain',2,'vteam','The rain fell all night.'],['play',2,'vteam','Let us play a game.'],['tree',2,'vteam','An olive tree grew by the road.'],['boat',2,'vteam','The boat sailed to the island.'],['snow',2,'vteam','Snow covered the mountain.'],['moon',2,'vteam','The moon is full tonight.'],['seed',2,'vteam','Plant the seed in the dirt.'],['road',2,'vteam','The road goes to Athens.'],
  ['ship',2,'dig','The ship has a big sail.'],['chin',2,'dig','He rubbed his chin and thought.'],['thank',2,'dig','Thank you for the gift.'],['whale',2,'dig','A whale swam past the boat.'],['shell',2,'dig','I found a shell on the beach.'],['lunch',2,'dig','We ate lunch under a tree.'],
  ['farm',2,'rctl','The farm has goats and sheep.'],['horse',2,'rctl','The horse ran across the field.'],['bird',2,'rctl','A bird sang in the tree.'],['turn',2,'rctl','Turn left at the fountain.'],['star',2,'rctl','I saw a bright star.'],['corn',2,'rctl','The farmer grew corn.'],['shirt',2,'rctl','My shirt is blue.'],
  ['boxes',2,'plural','We packed two boxes.'],['foxes',2,'plural','Three foxes ran into the woods.'],['dishes',2,'plural','Please wash the dishes.'],['wishes',2,'plural','She made three wishes.'],
  ['to',2,'homo','We walked to the temple.'],['two',2,'homo','I have two goats.'],['too',2,'homo','The soup is too hot.'],['see',2,'homo','Can you see the ship?'],['sea',2,'homo','The sea is blue and deep.'],['eight',2,'homo','A spider has eight legs.'],['four',2,'homo','A horse has four legs.'],['one',2,'homo','I ate one fig.'],
  // ---- tier 3: harder 3rd grade
  ['train',3,'vteam','The train goes very fast.'],['beach',3,'vteam','We played on the beach.'],['dream',3,'vteam','I had a dream about a dragon.'],['coach',3,'vteam','The coach blew the whistle.'],['book',3,'vteam','I read a book about owls.'],['pay',3,'vteam','How much do I pay for the bread?'],
  ['stopped',3,'sfx','The cart stopped at the gate.'],['hopping',3,'sfx','The frog was hopping on the rocks.'],['smiling',3,'sfx','The goddess was smiling at us.'],['jumped',3,'sfx','The cat jumped onto the wall.'],['playing',3,'sfx','We are playing in the park.'],['baked',3,'sfx','Mom baked bread today.'],
  ['sunset',3,'compound','The sunset was orange and pink.'],['rainbow',3,'compound','A rainbow came out after the rain.'],['starfish',3,'compound','A starfish lay on the sand.'],['sailboat',3,'compound','The sailboat crossed the bay.'],['bedroom',3,'compound','My bedroom is upstairs.'],['football',3,'compound','We played football after school.'],
  ["can't",3,'contr',"I can't find my sandal."],["don't",3,'contr',"Don't touch the hot pot!"],["didn't",3,'contr',"The owl didn't make a sound."],["I'm",3,'contr',"I'm ready for the trial."],["it's",3,'homo',"It's a sunny day."],['its',3,'homo','The bird flapped its wings.'],
  ['their',3,'homo','The kids grabbed their bags.'],['there',3,'homo','Put the map over there.'],['hear',3,'homo','Can you hear the waves?'],['here',3,'homo','Come over here!'],['by',3,'homo','The cat sat by the door.'],['buy',3,'homo','I want to buy a scroll.'],['ate',3,'homo','We ate grapes at lunch.'],['won',3,'homo','Our team won the race.'],
  ['night',3,'igh','Owls hunt at night.'],['light',3,'igh','The lamp gave off a soft light.'],['right',3,'igh','Turn right at the tree.'],['bright',3,'igh','The sun is very bright.'],['high',3,'igh','The eagle flew high in the sky.'],
  ['friend',3,'sight','My friend came to play.'],['because',3,'sight','I stayed in because it was raining.'],['people',3,'sight','Many people came to the games.'],['would',3,'sight','I would like a pegasus.'],['could',3,'sight','The owl could see in the dark.'],['again',3,'sight','Can we play again?'],['every',3,'sight','I feed the goat every day.'],['many',3,'sight','How many shells did you find?'],
  // ---- tier 4: 3rd-grade challenge
  ['enough',4,'gh','Do we have enough food?'],['laugh',4,'gh','The joke made me laugh.'],['caught',4,'gh','I caught a fish!'],['thought',4,'gh','I thought it would rain.'],['through',4,'gh','We walked through the forest.'],
  ['knight',4,'silent','The knight had a shiny helmet.'],['write',4,'silent','Write your name on the paper.'],['wrong',4,'silent','That is the wrong way.'],['knee',4,'silent','I scraped my knee.'],['island',4,'silent','We sailed to an island.'],
  ['beautiful',4,'sight','The temple was beautiful.'],['different',4,'sight','Each shell is different.'],['favorite',4,'sight','Figs are my favorite fruit.'],['surprise',4,'sight','The party was a surprise.'],['question',4,'sight','Raise your hand to ask a question.'],['answer',4,'silent','I know the answer!'],
  ['puppies',4,'plural','The puppies played in the grass.'],['berries',4,'plural','We picked berries in the woods.'],['leaves',4,'plural','The leaves fell from the tree.'],
  // ---- tier 5: stretch (4th grade)
  ['ocean',5,'sight','The ocean is very deep.'],['minute',5,'sight','Wait one minute, please.'],['special',5,'sight','Today is a special day.'],['built',5,'sight','The Greeks built many temples.'],['guess',5,'silent','Can you guess my secret?'],['touch',5,'sight','Please do not touch the statue.'],
  ['straight',5,'igh','Walk straight down the road.'],['group',5,'sight','Our group went on a trip.'],['heard',5,'rctl','I heard a strange noise.'],['early',5,'rctl','We woke up early.'],['weather',5,'homo','The weather was sunny.'],['library',5,'sight','I got a book at the library.'],
];
const LINES6 = [
  ['the owl of Athens', 1], ['a field of olive trees', 1], ['their shields were bright', 1], ['we caught a satyr', 1],
  ['I believe you will receive a prize.', 2], ['The weather was different on Wednesday.', 2], ['Our neighbor found an ancient map.', 2],
  ['It is necessary to pay attention.', 3], ['A fierce wind blew through the ancient temple.', 3], ['The mischievous satyr caused an explosion.', 3],
  ['a ship in the gulf', 1], ['the queen of Sparta', 1], ['we walked through the field', 1], ['their friend was famous', 1], ['I thought I heard a raven', 1],
  ['The beginning of the trail was dangerous.', 2], ['Our neighbor is traveling to Corinth tomorrow.', 2], ['They\'re probably at the library.', 2],
  ['A mysterious light appeared on the island.', 2], ['Whose shield is different from the others?', 2], ['The weather on the mountain was terrible.', 2],
  ['A courageous runner carried the message immediately.', 3], ['The government of Sparta was separate from that of Athens.', 3],
  ['Spartan soldiers marched to the rhythm of flute music, especially before a battle.', 3], ['Sparta was unusual because it had two kings at the same time.', 3], ['Gorgo noticed the difference in the wax tablet.', 3], ['The committee met on a special occasion.', 3],
];
const LINES3 = [
  ['the owl can see', 1], ['a boat on the sea', 1], ['we ate cake', 1], ['the brave knight', 2], ['I can see two stars.', 2], ['The rain fell on the road.', 2],
  ['Their ship sailed at night.', 3], ['We caught a fish at the beach.', 3],
  ['a fish in the sea', 1], ['the goat ran up the hill', 1], ['my friend can swim', 1], ['the queen had a shield', 1],
  ['The ship sailed to the island.', 2], ['We saw a horse with wings.', 2], ['The boat came back to the shore.', 2], ['A wild boar ran past the tree.', 2],
  ['Their boat was by the beach.', 3], ['We heard the whistle at night.', 3], ['I knew the answer to the riddle.', 3], ['The brave girl won the race.', 3],
];

// ---------------------------------------------------------------- kindergarten (Princess Spell Quest)
// The 5th field is a picture hint.
const RAW0 = [
  ['up',1,'two','The bird flew up.'],['go',1,'two','Let us go to the park.'],['me',1,'two','Can you see me?'],['is',1,'two','The sky is blue.'],['it',1,'two','Pick it up.'],['in',1,'two','The cat is in the box.'],['at',1,'two','Look at the moon.'],['an',1,'two','I ate an apple.'],['my',1,'two','This is my hat.'],['we',1,'two','We like to play.'],['no',1,'two','No, thank you.'],['on',1,'two','The hat is on my head.'],['to',1,'two','We walk to the castle.'],['he',1,'two','He can run fast.'],['am',1,'two','I am happy.'],['so',1,'two','You are so kind.'],
  ['cat',2,'a','The cat is soft.','🐱'],['hat',2,'a','I wear a hat.','👒'],['bat',2,'a','The bat can fly.','🦇'],['map',2,'a','We read the map.','🗺️'],['van',2,'a','The van is big.','🚐'],['jam',2,'a','I like jam on toast.'],['ran',2,'a','The dog ran home.'],['dad',2,'a','My dad is tall.'],
  ['bed',2,'e','I sleep in my bed.','🛏️'],['hen',2,'e','The hen has eggs.','🐔'],['web',2,'e','The spider made a web.','🕸️'],['red',2,'e','The apple is red.','🍎'],['pen',2,'e','I write with a pen.','🖊️'],['ten',2,'e','I have ten toes.','🔟'],['wet',2,'e','The grass is wet.'],
  ['pig',2,'i','The pig rolls in mud.','🐷'],['big',2,'i','The bear is big.'],['six',2,'i','I am six years old.'],['sit',2,'i','Sit on the rug.'],['zip',2,'i','Zip up your coat.'],['lip',2,'i','I bit my lip.','👄'],
  ['dog',2,'o','The dog wags its tail.','🐶'],['fox',2,'o','The fox is orange.','🦊'],['box',2,'o','The toy is in the box.','📦'],['hop',2,'o','Bunnies hop.','🐇'],['hot',2,'o','The sun is hot.','🔥'],['mom',2,'o','I love my mom.'],['top',2,'o','Spin the top.'],
  ['sun',2,'u','The sun is bright.','☀️'],['bug',2,'u','A bug is on the leaf.','🐛'],['cup',2,'u','Drink from the cup.','🥤'],['bus',2,'u','We ride the bus.','🚌'],['mud',2,'u','The boots have mud on them.'],['run',2,'u','I can run fast.','🏃'],['fun',2,'u','The party is fun.'],
  ['the',2,'sight','The frog jumps.'],['and',2,'sight','I like cats and dogs.'],['see',2,'sight','I see a bird.','👀'],['can',2,'sight','I can swim.'],['you',2,'sight','I like you.'],['yes',2,'sight','Yes, please.'],['not',2,'sight','It is not cold.'],['get',2,'sight','Go get the ball.'],['did',2,'sight','I did it!'],
  ['frog',3,'blend','The frog can jump.','🐸'],['crab',3,'blend','The crab walks sideways.','🦀'],['star',3,'blend','I see a star.','⭐'],['flag',3,'blend','The flag waves.','🚩'],['drum',3,'blend','Bang the drum.','🥁'],['sled',3,'blend','We ride the sled.','🛷'],['jump',3,'blend','Jump up high!'],['swim',3,'blend','Fish swim in the pond.','🏊'],['hand',3,'blend','Raise your hand.','✋'],['nest',3,'blend','The bird sits in the nest.'],['milk',3,'blend','I drink milk.','🥛'],
  ['fish',3,'dig','The fish is gold.','🐟'],['ship',3,'dig','The ship sails away.','🚢'],['duck',3,'dig','The duck says quack.','🦆'],['shop',3,'dig','We go to the shop.'],['chin',3,'dig','I rub my chin.'],['moth',3,'dig','A moth flies to the light.'],['sock',3,'dig','I lost my sock.','🧦'],['bath',3,'dig','I take a bath.','🛁'],
  ['tree',3,'long','The tree is tall.','🌳'],['moon',3,'long','The moon is round.','🌙'],['bee',3,'long','The bee makes honey.','🐝'],['feet',3,'long','I have two feet.','🦶'],['boat',3,'long','The boat floats.','⛵'],['rain',3,'long','Rain makes puddles.','🌧️'],
  ['like',3,'sight','I like to read.'],['look',3,'sight','Look at the bird!'],['play',3,'sight','Let us play.'],['said',3,'sight','She said hello.'],['here',3,'sight','Come here, please.'],['come',3,'sight','Come and see.'],['with',3,'sight','Play with me.'],['what',3,'sight','What is that?'],
  ['queen',4,'long','The queen wears a crown.','👑'],['green',4,'long','The grass is green.'],['sheep',4,'long','The sheep says baa.','🐑'],['sleep',4,'long','Owls sleep in the day.','😴'],['train',4,'long','The train goes choo choo.','🚂'],['snail',4,'long','The snail is slow.','🐌'],
  ['crown',4,'blend','The princess has a crown.','👑'],['plant',4,'blend','We plant a seed.','🌱'],['stamp',4,'blend','Put a stamp on it.'],['skunk',4,'blend','The skunk has a white stripe.','🦨'],['brush',4,'dig','I brush my hair.','🪥'],['chick',4,'dig','The chick says peep.','🐥'],['shell',4,'dig','I found a shell.','🐚'],['three',4,'dig','I see three ducks.'],
  ['happy',4,'sight','I am so happy!','😊'],['funny',4,'sight','The clown is funny.','🤡'],['little',4,'sight','The mouse is little.','🐭'],['where',4,'sight','Where is my shoe?'],
];

// ---------------------------------------------------------------- new words for grades 1, 2, 4, 5, 7 and 8
// [word, 'easy' or 'hard' within its grade, pattern, clue sentence]
const NEW1 = [
  ['make','easy','silente','Let us make a cake.'],['bike','easy','silente','I ride my bike.'],['home','easy','silente','We walked home.'],['ride','easy','silente','I can ride a pony.'],['cute','easy','silente','The puppy is cute.'],['game','easy','silente','We played a game.'],['nose','easy','silente','The dog has a wet nose.'],['kite','easy','silente','The kite flew high.'],
  ['thing','easy','dig','What is that thing?'],['when','easy','dig','When can we go?'],['much','easy','dig','Thank you very much.'],['wish','easy','dig','I wish I could fly.'],['path','easy','dig','Walk on the path.'],
  ['park','easy','rctl','We play at the park.'],['farm','easy','rctl','The farm has a cow.'],['corn','easy','rctl','We ate corn for lunch.'],['bird','easy','rctl','A bird sang a song.'],['fork','easy','rctl','Eat with a fork.'],
  ['they','hard','sight','They like to play.'],['have','hard','sight','I have a red ball.'],['was','hard','sight','The cat was asleep.'],['were','hard','sight','We were at the park.'],['some','hard','sight','Can I have some?'],['from','hard','sight','This gift is from me.'],['of','hard','sight','I want a cup of milk.'],['could','hard','sight','I could see the moon.'],['would','hard','sight','Would you like a snack?'],
  ['there','hard','homo','Put it over there.'],['your','hard','homo','Is this your hat?'],['which','hard','dig','Which one do you like?'],
  ['night','hard','igh','Good night!'],['light','hard','igh','Turn on the light.'],['jumped','hard','sfx','The frog jumped.'],['playing','hard','sfx','We are playing tag.'],
];
const NEW2 = [
  ['clean','easy','vteam','Please clean your room.'],['paint','easy','vteam','I paint a picture.'],['soap','easy','vteam','Wash your hands with soap.'],['grow','easy','vteam','Plants grow in the sun.'],['spoon','easy','vteam','Eat soup with a spoon.'],['pool','easy','vteam','We swim in the pool.'],['team','easy','vteam','Our team won the game.'],
  ['girl','easy','rctl','The girl ran fast.'],['first','easy','rctl','I was first in line.'],['hurt','easy','rctl','My knee is hurt.'],['story','easy','rctl','Read me a story.'],
  ['chair','easy','dig','Sit in the chair.'],['phone','easy','gh','The phone is ringing.'],['catch','easy','dig','Catch the ball!'],['match','easy','dig','Find the match.'],['to','easy','homo','We walk to school.'],['two','easy','homo','I have two cats.'],['too','easy','homo','Can I come too?'],
  ['bunnies','hard','plural','The bunnies hop.'],['babies','hard','plural','The babies are asleep.'],['benches','hard','plural','We sat on benches.'],
  ['cupcake','hard','compound','I ate a cupcake.'],['inside','hard','compound','Come inside.'],['sometimes','hard','compound','Sometimes it snows.'],['outside','hard','compound','We play outside.'],
  ["can't",'hard','contr',"I can't reach it."],["don't",'hard','contr',"Don't run in the hall!"],["it's",'hard','homo',"It's hot today."],["I'll",'hard','contr',"I'll help you."],
  ['know','hard','silent','I know the answer.'],['write','hard','silent','Write your name.'],['lamb','hard','silent','The lamb is soft.'],
  ['because','hard','sight','I smiled because I was happy.'],['friend','hard','sight','You are my friend.'],['again','hard','sight','Read it again.'],['people','hard','sight','Many people came.'],
];
const NEW4 = [
  ['chief','easy','ie','The chief led the village.'],['thief','easy','ie','The thief ran away.'],['brief','easy','ie','We had a brief talk.'],
  ['castle','easy','silent','The castle has tall towers.'],['whistle','easy','silent','Blow the whistle to start.'],['climb','easy','silent','We climb the hill.'],['thumb','easy','silent','I hurt my thumb.'],
  ['balloon','easy','dbl','The balloon floated away.'],['butter','easy','dbl','Spread butter on the bread.'],['hammer','easy','dbl','Hit the nail with a hammer.'],['puzzle','easy','dbl','I finished the puzzle.'],
  ['quickly','easy','ly','The rabbit ran quickly.'],['careless','easy','ly','Do not be careless with glass.'],['vacation','easy','tion','We went on vacation.'],['motion','easy','tion','The boat rocked with the motion of the waves.'],
  ['hour','easy','homo','The trip took one hour.'],['our','easy','homo','This is our house.'],['animal','easy','schwa','A fox is a wild animal.'],
  ['brought','hard','gh','She brought a snack to share.'],['daughter','hard','gh','The queen has one daughter.'],['fought','hard','gh','The knights fought bravely.'],['although','hard','gh','I went outside, although it was cold.'],['tough','hard','gh','The meat was tough to chew.'],['rough','hard','gh','The rock felt rough.'],
  ['autumn','hard','silent','Leaves fall in autumn.'],['wrinkle','hard','silent','My shirt has a wrinkle.'],['journey','hard','vteam','It was a long journey.'],['several','hard','schwa','I have several books.'],['surface','hard','schwa','The surface of the lake was calm.'],
  ['carried','hard','sfx','He carried the heavy box.'],['hurried','hard','sfx','We hurried to the bus.'],['happiness','hard','sfx','Her face showed happiness.'],
  ['rewrite','hard','pre','Please rewrite your answer.'],['preview','hard','pre','We watched a preview of the movie.'],['disagree','hard','pre','I disagree with that idea.'],
  ['scent','hard','homo','The flower had a sweet scent.'],['cent','hard','homo','A penny is worth one cent.'],['mention','hard','tion','Did she mention the party?'],
];
const NEW5 = [
  ['relief','easy','ie','It was a relief to get home.'],['either','easy','ie','You can have either one.'],['neither','easy','ie','Neither of us was tired.'],
  ['captain','easy','schwa','The captain steered the ship.'],['mountain','easy','schwa','We hiked up the mountain.'],['certain','easy','schwa','Are you certain?'],['bargain','easy','schwa','The toy was a bargain.'],
  ['accident','easy','dbl','It was an accident.'],['success','easy','dbl','The play was a big success.'],['suggest','easy','dbl','I suggest we leave early.'],['collect','easy','dbl','I collect shells.'],
  ['honest','easy','silent','Always be honest.'],['design','easy','silent','She will design a poster.'],['nervous','easy','ous','I felt nervous before the test.'],['generous','easy','ous','Thank you for being so generous.'],
  ['distance','easy','ance','The mountain was far in the distance.'],['silence','easy','ance','The room was full of silence.'],['permission','easy','tion','Ask for permission first.'],
  ['achieve','hard','ie','Work hard to achieve your goal.'],['awkward','hard','schwa','It was an awkward moment.'],['occur','hard','dbl','When did the storm occur?'],
  ['exhausted','hard','silent','After the race I was exhausted.'],['wreck','hard','silent','Divers explored the ship wreck.'],['jealous','hard','ous','He was jealous of his brother.'],
  ['adorable','hard','able','The puppy is adorable.'],['horrible','hard','able','What a horrible smell!'],['reasonable','hard','able','That is a reasonable price.'],
  ['patience','hard','ance','Fishing takes patience.'],['instance','hard','ance','For instance, a whale is a mammal.'],
  ['description','hard','tion','Write a description of your pet.'],['division','hard','tion','We learned long division.'],['prediction','hard','tion','Make a prediction about the story.'],
  ['misbehave','hard','pre','The puppy likes to misbehave.'],['impossible','hard','pre','Nothing is impossible.'],
];
// grade 7 or 8
const NEW78 = [
  ['abundance',7,'ance','The garden grew an abundance of tomatoes.'],['apparent',7,'dbl','The answer became apparent.'],['category',7,'schwa','Sort the words by category.'],['committed',7,'dbl','The team is committed to winning.'],
  ['desperate',7,'schwa','The sailors were desperate for water.'],['dilemma',7,'dbl','She faced a tough dilemma.'],['eligible',7,'able','You are eligible to vote at 18.'],['fascinate',7,'silent','Stars fascinate me.'],
  ['harass',7,'dbl','Do not harass the animals.'],['interrupt',7,'dbl','Please do not interrupt.'],['nuisance',7,'ance','The mosquitoes were a nuisance.'],['persistent',7,'ance','The persistent rain lasted all week.'],
  ['possession',7,'dbl','The map was his prized possession.'],['precede',7,'pre','Thunder may precede the rain.'],['proceed',7,'pre','Please proceed to the exit.'],['recede',7,'pre','The flood waters began to recede.'],
  ['rhyme',7,'silent','Cat and hat rhyme.'],['schedule',7,'silent','Check the train schedule.'],['siege',7,'ie','The city survived a long siege.'],['tendency',7,'ance','He has a tendency to forget.'],
  ['tragedy',7,'schwa','The play was a tragedy.'],['courteous',7,'ous','Be courteous to guests.'],['anonymous',7,'ous','The donor wanted to stay anonymous.'],['hygiene',7,'ie','Brushing your teeth is good hygiene.'],
  ['beneficial',7,'schwa','Exercise is beneficial to your health.'],['controversy',7,'schwa','The decision caused controversy.'],
  ['acknowledge',8,'silent','Please acknowledge that you got the message.'],['adolescent',8,'silent','An adolescent is a teenager.'],['colleague',8,'silent','She asked a colleague for help.'],['exhilarating',8,'silent','The roller coaster was exhilarating.'],
  ['knowledgeable',8,'able','She is knowledgeable about birds.'],['leisure',8,'ie','Reading is my favorite leisure activity.'],['parliament',8,'silent','The parliament passed a new law.'],['sergeant',8,'silent','The sergeant gave an order.'],
  ['sophomore',8,'schwa','My cousin is a high school sophomore.'],['vengeance',8,'ance','The villain wanted vengeance.'],['yacht',8,'silent','A white yacht sailed into the harbor.'],['ambiguous',8,'ous','The ending of the story was ambiguous.'],
  ['spontaneous',8,'ous','We took a spontaneous trip to the beach.'],['phenomenon',8,'gh','A rainbow is a natural phenomenon.'],['pharaoh',8,'gh','The pharaoh ruled ancient Egypt.'],['psychology',8,'silent','Psychology is the study of the mind.'],
  ['pneumonia',8,'silent','He was sick with pneumonia.'],['entrepreneur',8,'schwa','An entrepreneur starts a new business.'],['conscientious',8,'silent','A conscientious student checks her work twice.'],
];

const mk = raw => raw.map(([w, t, p, s, e]) => ({ w, t, p, s, e: e || '' }));
const K = mk(RAW0), G3 = mk(RAW3), G6 = mk(RAW6);
const fresh = (list, keep) => list.filter(x => keep(x[1])).map(([w, , p, s]) => ({ w, p, s, e: '' }));
const N1e = fresh(NEW1, d => d === 'easy'), N1h = fresh(NEW1, d => d === 'hard'), N2e = fresh(NEW2, d => d === 'easy'), N2h = fresh(NEW2, d => d === 'hard');
const N4e = fresh(NEW4, d => d === 'easy'), N4h = fresh(NEW4, d => d === 'hard'), N5e = fresh(NEW5, d => d === 'easy'), N5h = fresh(NEW5, d => d === 'hard');
const N7 = fresh(NEW78, g => g === 7), N8 = fresh(NEW78, g => g === 8);
const tier = (list, t) => list.filter(x => x.t === t);
// Build a bank from five lists of words, one per level. A word keeps the first (easiest) level it appears in.
function bank(levels) {
  const seen = new Set(), out = [];
  levels.forEach((list, i) => list.forEach(x => { const k = x.w.toLowerCase(); if (seen.has(k)) return; seen.add(k); out.push({ ...x, t: i + 1 }); }));
  return out;
}
const ord = n => ['Kindergarten', '1st grade', '2nd grade', '3rd grade', '4th grade', '5th grade', '6th grade', '7th grade', '8th grade', '9th grade'][n];
const names = g => ['Review (' + ord(g - 1) + ')', ord(g) + ', easier', ord(g), ord(g) + ', harder', 'Stretch (' + ord(g + 1) + ')'];
export const gradeLabel = g => ord(g);

// Each grade: level 1 reviews the grade below, levels 2-4 are the grade itself, level 5 stretches into the next grade.
// Trials swap in a pattern that fits the grade: Athena's ie/ei hall teaches long vowels or vowel teams in the early grades.
export const BANKS = {
  0: { words: K, lines: [], focus: { ie: 'long', dbl: 'blend' }, tierNames: ['Two-letter words', 'Three-letter and sight words', 'Blends, sh/ch/th, long vowels', 'Longer words', ''] },
  1: { words: bank([tier(K, 2), tier(K, 3), [...tier(K, 4), ...N1e], N1h, [...tier(G3, 1), ...N2e]]), lines: [], focus: { ie: 'long', dbl: 'dig' } },
  2: { words: bank([[...N1e, ...N1h], tier(G3, 1), N2e, N2h, tier(G3, 2)]), lines: [], focus: { ie: 'vteam', dbl: 'dig' } },
  3: { words: G3, lines: LINES3.map(([s, t]) => ({ s, t })), focus: { ie: 'vteam', dbl: 'dig' } },
  4: { words: bank([tier(G3, 3), [...tier(G3, 4), ...tier(G3, 5)], N4e, N4h, tier(G6, 1)]), lines: LINES3.map(([s, t]) => ({ s, t })), focus: { dbl: 'sfx' } },
  5: { words: bank([[...N4e, ...N4h], tier(G6, 1), [...tier(G6, 2), ...N5e], N5h, tier(G6, 3)]), lines: LINES6.map(([s, t]) => ({ s, t })), focus: {} },
  6: { words: G6, lines: LINES6.map(([s, t]) => ({ s, t })), focus: {} },
  7: { words: bank([tier(G6, 2), tier(G6, 3), [...tier(G6, 4), ...N7.slice(0, 13)], N7.slice(13), [...tier(G6, 5), ...N8.slice(0, 8)]]), lines: LINES6.map(([s, t]) => ({ s, t })), focus: {} },
  8: { words: bank([tier(G6, 3), tier(G6, 4), [...tier(G6, 5), ...N7.slice(0, 13)], [...N7.slice(13), ...N8.slice(0, 10)], N8.slice(10)]), lines: LINES6.map(([s, t]) => ({ s, t })), focus: {} },
};
for (const g in BANKS) { BANKS[g].label = ord(+g); if (!BANKS[g].tierNames) BANKS[g].tierNames = names(+g); BANKS[g].maxTier = Math.max(...BANKS[g].words.map(w => w.t)); }
export const GRADES = [0, 1, 2, 3, 4, 5, 6, 7, 8];
export let GRADE = 6, WORDS = BANKS[6].words, LINES = BANKS[6].lines, BY_WORD = {};
export function setGrade(g) {
  GRADE = BANKS[g] ? +g : 6; WORDS = BANKS[GRADE].words; LINES = BANKS[GRADE].lines;
  BY_WORD = Object.fromEntries(WORDS.map(x => [x.w.toLowerCase(), x]));
}
// The spelling pattern a trial hall uses for this grade (e.g. Athena's 'ie' becomes 'vteam' in 3rd grade).
export const focusFor = f => (f && BANKS[GRADE].focus[f]) || f;
setGrade(6);
