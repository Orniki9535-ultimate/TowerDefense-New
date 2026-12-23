# Critter Defense (new version)

A rebuild of [Critter Defense](https://github.com/Orniki9535-ultimate/Game) on Next.js and TypeScript. It plays the same, with fantasy heroes in place of the animals; everything around the gameplay is new.

## Commands

Needs Node 22.18 or newer.

| Command | What it does |
|---|---|
| `npm install` | Install packages |
| `npm run dev` | Start the site at http://localhost:3000 |
| `npm test` | Check the rules against the old game |
| `npm run typecheck` | Check types |
| `npm run build` | Production build |

## Layout

- `src/game/`: the rules. No drawing, DOM, or saving, so they run in the browser and on a server.
  - `game.ts`: one run (`new Game({ map, profile })`, then `update(dt)`)
  - `progress.ts`: profile, stars, gacha, traits, upgrades
  - `units.ts`, `maps.ts`, `config.ts`: the numbers
- `src/draw/figure.ts`: draws every hero and enemy from the `look` in `units.ts` and `maps.ts`.
- `src/app/`: pages. For now, one page showing every hero and enemy.
- `test/legacy/`: the old game's rule files (commit `7397ca3`), kept only to compare against. Don't edit them.

## Parity tests

The same scripted player plays the old and new rules with the same random seed, and the whole board is compared as they go: six runs on each of the 15 maps. Bugs fixed since are patched into the old rules in `test/legacy.ts`, so the comparison still holds. Once you start rebalancing on purpose, delete `test/legacy` and the parity tests.
