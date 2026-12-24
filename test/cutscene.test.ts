import assert from 'node:assert/strict';
import test from 'node:test';
import { claimCutscene, writeMode } from '../src/app/cutscene-rule.ts';

test('each hero gets one cutscene per run, per day, or never', () => {
  const data = new Map<string, string>();
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => data.set(k, v) } });
  const day1 = new Date(2026, 0, 1, 12), day2 = new Date(2026, 0, 2, 12), a = new Set<string>();
  assert.equal(claimCutscene('x', a, day1), true);  // default: every run
  assert.equal(claimCutscene('x', a, day1), false); // the second copy
  assert.equal(claimCutscene('y', a, day1), true);  // another hero
  assert.equal(claimCutscene('x', new Set(), day1), true);
  writeMode('day');
  assert.equal(claimCutscene('x', new Set(), day1), false);
  assert.equal(claimCutscene('x', new Set(), day2), true);
  writeMode('off');
  assert.equal(claimCutscene('z', new Set(), day2), false);
  data.set('cutscenes', 'junk'); data.set('cutscenesSeen', 'junk');
  assert.equal(claimCutscene('z', new Set(), day2), true);
});
