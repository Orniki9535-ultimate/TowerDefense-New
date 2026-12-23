import assert from 'node:assert/strict';
import test from 'node:test';
import { Game } from '../src/game/game.ts';
import { mapById } from '../src/game/maps.ts';
import { newProfile } from '../src/game/progress.ts';

for (const id of ['desert', 'sunken', 'skyhold']) test('runners dash in bursts: ' + id, () => {
  const game = new Game({ map: mapById(id), profile: newProfile() });
  game.spawnQueue = ['runner'];
  game.update(0.05);
  const [e] = game.enemies, { k, time } = e.type.dash!, speeds: number[] = [];
  for (let t = 0; t < time + 0.5; t += 0.05) { const d = e.d; game.update(0.05); speeds.push((e.d - d) / 0.05); }
  assert.ok(Math.abs(speeds[0] - e.v * k) < 1e-6, 'starts dashing');
  assert.ok(Math.abs(speeds.at(-1)! - e.v) < 1e-6, 'then slows to its normal speed');
});
