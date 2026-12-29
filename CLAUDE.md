# Notes for Claude

Educational spelling and typing game for a 6th grader. Design doc: https://claude.ai/artifact/WLcmSvD9wYb58SaS8iKZ8j

- Plain ES modules, no build step, served by GitHub Pages from `main` at the repo root. Keep it that way.
- Phaser 3 is loaded globally from `lib/phaser.min.js`; game modules use the global `Phaser`.
- The overworld is a Phaser scene (`src/scenes/World.js`). Dialogs, menus and battles are HTML overlays in `#ui` (`src/ui/`). While an overlay is open, `ui.lock()` keeps the world from moving.
- Maps are built in code in `src/data/maps.js` from tile letters (see `TILES`). Doors and exits are `warps`; characters are `npcs` with `lines`, a `script` (see `src/scenes/scripts.js`) or a `trainer`.
- Story gating: maps can have `variants` (tile changes once a flag is set, e.g. the boulder) and `triggers` (step on an area to run a script). Trainers with `flag` set that story flag when beaten; team entries of `'$rival'` become Deimos's starter in its evolved form.
- Two games share the engine. `src/game.js` holds what differs (maps, item set, word bank, text, `input: 'type' | 'tiles'`, read-aloud, types/speed on or off) and `setGame()` swaps `MAPS`, `ITEMS`, `SOUVENIRS` in place. Princess species ids start with `p_`; items carry an `act` (heal30, bind, hint...) so battle code doesn't depend on item ids. Bosses are trainers with `flag`, `hideIf` and `laurel` (a Crown Jewel) standing on the only path onward.
- Players: profiles live in localStorage `spellbound-profiles`; each Spellbound save is `spellbound-olympus-v1:<id>`, princess players use the same engine and save key (`S.game = 'princess'`, kindergarten bank = grade 0). `S.grade` (0 = K through 8) picks the word bank via `setGrade()`; each bank's level 1 reviews the grade below and level 5 stretches into the next (built in `BANKS` in words.js). Grades K-2 use letter tiles and read-aloud in either game; 3+ type. `S.mode` 'advanced' moves attack words up a level (`levels()` in game.js), adds decoy tiles, hides pictures and gives no credit for near misses. Trial halls map their focus per grade with `focusFor()`.
- From region 4 on, typing players' Ultimate is a sentence from `LINES` (`sentenceAttack()` in battle.js): bank words inside it are recorded like normal words, sentence results go in `S.lines`. Correct answers under 40% of the player's own speed average hit at 0.85x from region 4.
- Word tiers 1-5 live in `src/data/words.js`. Tiers by region are in `TIERS` in `src/ui/battle.js`. Trial halls set `focus` to a spelling pattern.
- Saves are per player (see above); keep old saves loading when adding fields (`Object.assign(freshState(), saved)` pattern).
- Keep content kid-friendly and historically accurate; label legends as legends.
- Test headless with Playwright against `python3 -m http.server`; `window.__world` and `window.__item` exist for tests.
