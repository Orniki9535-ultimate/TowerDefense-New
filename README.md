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
  - `units/`: one file per hero (stats, skill, look), listed in `units.ts`
  - `maps/`: one folder per map, `map.ts` for the stage and `enemies.ts` for its monsters, listed in `maps.ts`
  - `config.ts`: the shared numbers
- `src/draw/`: everything on the canvas, plus sound.
  - `board.ts`: one frame of a run; `effects.ts`: particles, skills, banners; `scenery/`: one backdrop per map
  - `figure.ts`: every enemy, and any hero without its own art, from the `look` in `units/` and `maps/`
  - `heroes/`: the heroes' own art. `wardrobe.ts` has one spec per hero (hair, hat, outfit, weapon, aura), `secret.ts` the four Secret heroes, `brush.ts` the drawing tools. Edit a hero's appearance here, not in its `look`; Abyss Knight is the exception and lives in `figure.ts`.
  - `cutscene/`: the ultimates. `scenes.ts` and `secret-scenes.ts` have one scene per Mythic and Secret hero, `rig.ts` their poses over time, `splash.ts` the splash art and skill name. Loaded only when a run starts.
- `src/app/`: the page. `play.tsx` picks a stage and team, `game-screen.tsx` plays it. For now this is a try-out mode: everything is unlocked and nothing is saved.
- `test/legacy/`: the old game's rule files (commit `7397ca3`), kept only to compare against. Don't edit them.

## Parity tests

The same scripted player plays the old and new rules with the same random seed, and the whole board is compared as they go: six runs on each of the 15 maps. Bugs fixed since are patched into the old rules in `test/legacy.ts`, so the comparison still holds. Once you start rebalancing on purpose, delete `test/legacy` and the parity tests.
