# Shadow Escape

A scary first-person escape-room quiz game for Angels Bud students.
One student is the hidden killer. The others answer questions to open doors, finish tasks and escape.

- **Students** open `index.html` and enter the 4-letter room code.
- **Teacher** opens `teacher.html`, picks the map, subject and killer, then starts the game.
- Questions come from the teacher's published Google Sheet (CSV link pasted on the teacher page).

Modes: Classic (vote out the killer), Survival (run and escape), Detective (find clues, then one final vote). 13 maps.

## Handover notes (how the project is arranged)

The files at the top of this repo are the finished game. **Do not edit them by hand.** Edit the files in `source/`, then build.

| File in `source/src/` | What it does |
|---|---|
| `teacher.js` | The boss of the game. Keeps the score, checks answers, decides who is caught |
| `hostfun.js` | Surprise events, power-ups, ghost powers, coins, mannequins, lasers. **Settings are at the top** |
| `hostintense.js` | Hiding spots, chases and the final 2 minutes. **Settings are at the top** |
| `student.js` | What each student sees: 3D world, walking, questions |
| `fun.js` | Shop, hats, emotes, mini-games, ghost box, event banners |
| `intense.js` | Hiding view, chase effects, sprint bar, red light |
| `shared.js` | Jobs, hats, emotes and all 13 maps |
| `questions.js`, `audio.js`, `tex.js` | Questions, sounds, wall and floor pictures |

To build: put the sounds in `source/sounds/` and the pictures in `source/images/` (they are the `.mp3` and `.jpg` files at the top of this repo), then run `npm install` and `bash build.sh`. Copy everything from `dist/` to the top of the repo.
To test: `node tests/fun_survival.cjs` (also `intense`, `modes`, `newmaps`, `minis`, `hideview`, `allmaps`).
To undo an update: on GitHub open **Commits**, find the version you want, and ask for a revert to it.

## Change log

- **28 Dec 2026** - Hiding spots in every room, chases with a sprint (Space), and the final 2 minutes (red light, all doors open, faster killer). Can be switched off on the teacher page.
- **22 Dec 2026** - 4 new maps (Ghost Ship, Abandoned Mall, Cursed Museum, Night Train). Surprise events with teacher buttons, streak power-ups, ghost powers, mini-games in tasks, coins, hats and emotes. Readable source code kept in `source/`.
- **19 Nov 2026** - Detective mode, own ghost photos, Stormy Graveyard map, lobby song.
- **5 Nov 2026** - 4 maps, 6 jobs, Survival exit codes.
