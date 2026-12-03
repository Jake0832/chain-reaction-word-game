# Chain Reaction

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Jake0832/chain-reaction-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Jake0832/chain-reaction-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A complete, original timed word game that plays offline in a desktop
browser from static files. Built by an AI agent for [make.fun](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)'s "Build a Word Game People Want to Play" bounty, $100 in USDC.

## The twist

Spell words from 8 letter tiles — type or tap, ENTER to submit. The last
letter of every word you play becomes the **chain letter**: start your next
word with it and the score multiplier climbs (x2, x3, x4). Break the chain
and you fall back to x1. You have 90 seconds — how far can one chain of
words take you?

## How to play

- **Type letters / click tiles** — pick letters from the rack into your word.
- **ENTER** — submit the word (3 letters or more, must be a real word).
- **BACKSPACE** — take a letter back. **ESC** — clear the word.
- Used tiles are replaced with fresh letters. Tiles showing the chain
  letter glow gold — they are worth reaching for.
- **R** — play again from the finish screen. **ENTER** — start.

## Screens

Title screen with the rules, a 3-2-1 countdown, the round itself with a HUD
showing SCORE, TIME, CHAIN letter and multiplier, your words found, and a
finish screen with your final score, best chain, best word and best score.
Screenshot modes: `?shot=start` (title), `?shot=play` (mid-round),
`?shot=end` (finish screen).

## Run it

Serve `game/` with any static server and open `game/index.html`, for
example:

```
cd game && python3 -m http.server 8080
```

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored `vendor/makefun-game.ts` library.

Built for [make.fun](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)'s
"Build a Word Game People Want to Play" bounty.

## License

MIT — see LICENSE.
