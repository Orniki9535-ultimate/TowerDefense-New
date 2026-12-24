import assert from 'node:assert/strict';
import test from 'node:test';
import { N } from '../src/game/config.ts';
import { Game, type Effects } from '../src/game/game.ts';
import { MAPS } from '../src/game/maps.ts';
import { applyRunResult, newProfile } from '../src/game/progress.ts';
import type { GameMap } from '../src/game/types.ts';
import { UNITS } from '../src/game/units.ts';
import { loadLegacy, randomProfile, seeded, toOldSave } from './legacy.ts';

export const NOW = Date.UTC(2026, 11, 23, 12), json = JSON.stringify;
export const plain = (v: unknown) => JSON.parse(json(v, (_, x) => x ?? undefined));   // drops functions and nulls

const snapshot = (g: Game) => ({
  gold: g.gold, lives: g.lives, wave: g.wave, bossKills: g.bossKills, picking: g.picking, xp: g.xp, lvl: g.level, cardsDue: g.cardsDue,
  rerolls: g.rerolls, over: Boolean(g.result), spawnQ: g.spawnQueue, cd: g.cd, frost: g.frost, pop: g.pop, kick: g.kick,
  boon: [g.boon.dmg, g.boon.spd, g.boon.rng, g.boon.crit, g.boon.boss, g.boon.gold, g.boon.farm, g.boon.cap],
  offer: g.offer.map(o => [o.card.name, o.tier, o.unit]),
  grid: g.grid.map(t => t && [t.unit.id, t.lv, t.haste, t.richT, t.sk, t.bf, t.wisps.map(w => [w.x, w.y, w.cd, w.life])]),
  enemies: g.enemies.map(e => [e.kind, e.d, e.route, e.hp, e.max, e.v, e.slowT, e.slowK, e.t, e.mini, e.mad, e.shield, e.blinkCd, e.el, e.expose?.remaining, e.stun?.remaining, e.poison?.remaining, e.bounty?.remaining]),
  shots: g.shots.map(s => [s.x, s.y, s.dmg, s.gold, s.crit]),
  walls: g.walls.map(w => [w.d, w.route, w.hp]), traps: g.traps.map(t => [t.d, t.route, t.remaining, t.strike.dmg]),
});

export const seenSkills = new Set<string>(), seenKinds = new Set<string>(), seenCards = new Set<string>();
export const outcomes = { wins: 0, losses: 0 };

// A scripted player builds, upgrades, sells and picks cards at random. With `compare`, the old game plays along.
function play(seed: number, map: GameMap, seconds: number, rich: boolean, compare: boolean) {
  const bot = seeded(seed * 7 + 1), int = (n: number) => bot() * n | 0;
  const team = Array.from({ length: 5 }, (_, k) => UNITS[(seed * 5 + k) % UNITS.length].id);   // rotates through every unit
  const profile = randomProfile(newProfile(), seeded(seed), team);
  if (bot() < 0.5) profile.stars[map.id] = 1 + int(3);
  const difficulty = 1 + int(3), dt = [1 / 60, 0.05, 0.1][seed % 3];
  const old = compare ? loadLegacy(profile, seeded(seed + 1000), NOW) : null;
  old?.start(map.id, difficulty, rich ? 60000 : 0);
  const quiet = () => {};
  const fx: Effects = { burst: quiet, floatText: quiet, ring: quiet, cast: quiet, shake: quiet, hurt: quiet, banner: quiet, sound: quiet,
    skill: kind => seenSkills.add(kind) };
  const game: Game = new Game({ map, profile, difficulty, rng: seeded(seed + 1000), now: NOW, fx });
  if (rich) game.gold = 60000;
  const same = (when: string) => {
    if (!old) return;
    const a = json(snapshot(game)), b = json(old.snapshot());
    if (a !== b) { const at = [...a].findIndex((c, i) => c !== b[i]); assert.fail(`${map.id} seed ${seed} ${when}: new …${a.slice(Math.max(0, at - 80), at + 80)}\nold …${b.slice(Math.max(0, at - 80), at + 80)}`); }
  };
  same('start');
  for (let frame = 0, next = 0; frame * dt < seconds && !game.result; frame++) {
    if (game.picking) {
      if (bot() < 0.2) { game.reroll(); old?.reroll(); }
      const j = int(game.offer.length); seenCards.add(game.offer[j].card.name);
      game.takeCard(j); old?.take(j);
    }
    if (frame * dt >= next) {
      next += 0.4;
      for (let k = 0; k < (rich ? 3 : 1); k++) {
        const i = int(N), r = bot();
        if (!game.grid[i]) { const id = team[int(5)]; game.place(i, id); old?.place(i, id); }
        else if (r < 0.9) { game.upgrade(i); old?.upgrade(i); } else { game.sell(i); old?.sell(i); }
      }
    }
    game.update(dt); old?.update(dt);
    for (const e of game.enemies) seenKinds.add(e.kind);
    if (frame % 5 === 0 || game.result) same('frame ' + frame);
  }
  if (!game.result) { game.quit(); old?.quit(); }
  same('end');
  const r = game.result!;
  if (r.won) outcomes.wins++; else outcomes.losses++;
  if (!old) return;
  const o = old.run();
  assert.deepEqual([r.won, r.cleared, r.stars, r.bonus, r.daily, r.gems, r.scrolls], [o.won, o.cleared, o.stars, o.bonus, o.daily || 0, o.gems, o.scrolls]);
  applyRunResult(profile, map, r);
  const { bestWave: _a, ...mine } = toOldSave(profile), { bestWave: _b, ...theirs } = old.save();
  assert.deepEqual(plain(mine), plain(theirs));
}

export const playMap = (m: number, compare: boolean) => {
  for (let k = 0; k < 6; k++) play(m * 6 + k + 1, MAPS[m], MAPS[m].waves ? 700 : 500, k % 3 !== 0, compare);
};
// Test files run in parallel, so the maps are split over four of them.
export const parityShard = (shard: number) => {
  for (const [m, map] of MAPS.entries()) if (m % 4 === shard) test('plays like the old game: ' + map.id, () => playMap(m, true));
};
