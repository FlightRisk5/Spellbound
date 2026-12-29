# Spellbound: Legends of Olympus

A top-down exploring adventure set in ancient Greece, in the style of the early Pokémon games. Every battle is won by spelling and typing.

## Play

Open `index.html` through any web server, or the GitHub Pages link once Pages is turned on (Settings → Pages → Deploy from branch → `main`, folder `/ (root)`).

Controls: arrow keys or WASD to walk, Space or Enter to talk, Esc for the menu. Sound on: every word is read aloud.

## Players

The start screen asks "Who's playing?". Each player has their own save, a game (Spellbound or Princess Spell Quest), a grade from kindergarten to 8th, and Normal or Advanced mode. Grades K-2 tap letter tiles with everything read aloud; 3rd grade and up type. Saves from before profiles existed become the first player automatically. `report.html` has a player switcher.

## Princess Spell Quest

Princess players now get a full adventure on the same engine: Rosewood Castle, Bluebell Meadow, Mushroom Hollow, Sparkle Lake, Whispering Woods and Thornwood Castle. They spell by tapping letter tiles (kindergarten words, with picture hints), every line is read aloud, grumpy forest friends can be befriended with friendship ribbons, and five bosses each hold a Crown Jewel. The older one-page version is still at `princess/index.html`.

## What's in this version

**Shops and progress report (new):** every town's market sells more (Nectar, Owl's Eye hints, Phoenix Feathers, Runner's Sandals, Pan's Pipes, Golden Scrolls, Muse's Quill, Honey Cakes) plus collectible souvenirs with history facts. Drachmas come from spelling correctly, with a bonus for perfect battles. `report.html` is a printable progress report for parents: accuracy and typing speed by day, week-over-week changes, weakest spelling patterns, trouble words and mastered words.

**Chapter 3:** the Sun Laurel clears the Titan storm west of Delphi. The Gulf Road leads to Corinth, then the Arcadian Pass climbs to Sparta, where Queen Gorgo's trial focuses on double letters (or the matching pattern for younger grades). Six new creature lines, five trainers, a third rival battle, Corinth and Sparta markets and shrines, two new items and five souvenirs. From here on, the Ultimate move is a whole dictated sentence for typing grades, graded word by word, and a correct answer typed far slower than the player's own average hits a little softer.

**Chapter 2:** the Owl Laurel breaks the Titans' boulder on Marathon Road, opening the village of Marathon, the Parnassus Trail and Delphi. Apollo's trial at the Temple of Apollo focuses on sound-alike words (their/there/they're, its/it's and more). Six new creatures, three trainers, a second rival battle, and shrines and markets in each town.

**Chapter 1:**

- Athens: home, the Temple of Athena, the Agora market, the Shrine of Asclepius and the Stoa (Athena's trial)
- Marathon Road: tall grass with 5 wild creatures, 2 trainers and the first rival battle
- Battles: Quick and Power attacks are spelled words; misses show the fix and must be retyped
- Catching with binding scrolls, a team of up to 6, evolutions, type matchups
- Athena's trial uses mostly ie/ei words, with a lesson scroll at the entrance
- Grown-ups' corner: accuracy by spelling pattern, trouble words, typing speed by day, save code backup

## Project layout

- `index.html` – page and styles
- `lib/phaser.min.js` – Phaser 3.90 game engine (MIT license)
- `src/main.js` – start screen and game start
- `src/game.js` – the two games' settings (maps, items, words, text, spelling input)
- `src/data/princessMaps.js` – the princess world
- `princess/index.html` – the original one-page Princess Spell Quest
- `src/data/` – words, creatures and maps (edit these to add content)
- `src/engine/` – save state, spelling engine, speech
- `src/ui/` – dialog, menus and the battle screen (HTML over the game canvas)
- `src/scenes/` – the overworld scene, placeholder art and story scripts

No build step: the files are served as they are.
