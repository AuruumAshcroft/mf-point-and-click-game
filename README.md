[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/AuruumAshcroft/mf-point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/AuruumAshcroft/mf-point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# The Last Light of Gull Rock

A complete point-and-click adventure, made for the [make.fun "best point and click game" bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000). All art is painted in code on a canvas, all sounds are made with the Web Audio API — no image, audio or font files, and no network requests at all.

## The story

Storm night on Gull Rock. The lighthouse lamp has gone dark, and the supply ship *Gull* comes at dawn — straight for the rocks, unless the light comes back. Mara, the keeper's apprentice, has one night to relight it: oil, flame, and a lens aimed true at the sea.

## How to play

- **Click a hotspot** — Mara walks over and uses it. The cursor tells you what will answer back: Open, Take, Talk, Read, Look, Use, Turn.
- **Click an inventory object, then a hotspot** — to use the object there (oil on the lamp, a match on the wick, the crank on the lens).
- **Click empty floor** — Mara walks there.
- **Number keys 1–5** select inventory objects; **Esc** puts an object back and closes dialogue.

Three rooms, five puzzles chained from the story, and one NPC who remembers you: Old Tomas the fisherman lost his pipe in Mara's cottage — bring it back and he trusts you with the crank handle the lens needs. Oil before flame, pipe before crank, key before door.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or open `game/index.html` through any static server. Desktop Chrome recommended.

## Layout

- `game/index.html` — the page; `game/src/main.js` — the frame loop
- `game/src/config.js` — constants and item definitions
- `game/src/state.js` — game state, inventory, dialogue helpers
- `game/src/scenes.js` — the three rooms and their hotspots
- `game/src/render.js` — all canvas painting (rooms, people, UI)
- `game/src/dialogue.js` — every line, and Tomas's memory
- `game/src/puzzles.js` — hotspot actions and the win rule
- `game/src/input.js` — mouse/keyboard, walk-to, use-item
- `game/src/audio.js` — Web Audio sounds (no audio files)
- `game/src/shots.js` — the `?shot=` scenes behind the screenshots

MIT licensed. An original story, original characters and original art — nothing borrowed from any existing game.
