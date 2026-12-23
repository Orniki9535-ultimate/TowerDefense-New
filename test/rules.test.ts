import assert from 'node:assert/strict';
import test from 'node:test';
import { BOONS, RARITY, TRAITS, UPGRADES } from '../src/game/config.ts';
import { MAPS } from '../src/game/maps.ts';
import { buyUpgrade, newProfile, pull, pullMoon, resolveTrait, rollTrait } from '../src/game/progress.ts';
import { UNITS } from '../src/game/units.ts';
import { loadLegacy, seeded, toOldSave } from './legacy.ts';
import { NOW, json, outcomes, plain, playMap, seenCards, seenKinds, seenSkills } from './play.ts';

// Names and looks are new; every number must still be the old one.
const LOOK_KEYS = 'name desc aura look body belly ear earCol earBody collar mane horns wings mark markCol patches crest tails halo crown coat trim shell inspiration icon fx col'.split(' ');
const numbers = (v: any): any => Array.isArray(v) ? v.map(numbers) : v && typeof v === 'object'
  ? Object.fromEntries(Object.entries(v).filter(([k]) => !LOOK_KEYS.includes(k)).map(([k, x]) => [k, numbers(x)])) : v;

test('unit, map and tuning numbers match', () => {
  const old = loadLegacy(newProfile(), seeded(1), NOW);
  assert.deepEqual(numbers(plain(UNITS)), numbers(plain(old.TOWERS)));
  assert.deepEqual(numbers(plain(MAPS)), numbers(plain(old.MAPS)));
  assert.deepEqual(plain(RARITY), plain(old.RARITY));
  assert.deepEqual(TRAITS.map(t => [t.name, t.w, t.stat, t.v, t.all]), plain(old.TRAITS.map((t: any) => [t.name, t.w, t.stat, t.v, t.all])).map((r: any[]) => r.map(x => x ?? undefined)));
  assert.deepEqual(Object.entries(UPGRADES).map(([id, u]) => [id, u.max, u.base]), plain(old.UPGRADES.map((u: any) => [u.id, u.max, u.base])));
});

test('the parity runs exercise every skill, enemy and card', () => {
  for (const m of MAPS.keys()) playMap(m, false);
  const skills = UNITS.filter(u => u.skill && !seenSkills.has(u.skill.fx)).map(u => u.id);
  const kinds = MAPS.filter(m => m.waves).flatMap(m => Object.keys(m.enemies)).filter(k => !seenKinds.has(k));
  assert.deepEqual({ skills, kinds, cards: BOONS.filter(b => !seenCards.has(b.name)).map(b => b.name) }, { skills: [], kinds: [], cards: [] });
  assert.ok(outcomes.wins && outcomes.losses, json(outcomes));
});

test('gacha, traits and upgrades match', () => {
  for (let slot = 0; slot < 40; slot++) {           // covers normal and Secret Surprise rotations
    const now = NOW + slot * 30 * 60000, bot = seeded(slot + 1), p = newProfile();
    p.gems = 60000; p.scrolls = 100;
    const a = seeded(slot + 500), old = loadLegacy(p, seeded(slot + 500), now);
    for (let k = 0; k < 400; k++) {
      const r = bot(), i = bot() * UNITS.length | 0, id = UNITS[i].id, up = Object.keys(UPGRADES)[bot() * 10 | 0] as keyof typeof UPGRADES;
      const card = (x: any, unit: string) => x && [unit, x.got, x.refund, x.isNew, x.starUp];
      if (r < 0.7) { const rate = r < 0.35, x = pull(p, rate, now, a), y = old.pull(rate); assert.deepEqual(card(x, x?.unit.id!), card(y, UNITS[y?.lv]?.id)); }
      else if (r < 0.8) { const x = pullMoon(p, a), y = old.pullMoon(); assert.deepEqual(card(x, x?.unit.id!), card(y, UNITS[y?.lv]?.id)); }
      else if (r < 0.95) { const c = r < 0.85 ? 'gems' : 'scrolls', keep = bot() < 0.5; assert.equal(rollTrait(p, id, c, a), old.rollTrait(i, c)); assert.equal(resolveTrait(p, id, keep), old.resolveTraitRoll(i, keep)); }
      else assert.equal(buyUpgrade(p, up), old.buy(up));
    }
    const { bestWave: _a, ...mine } = toOldSave(p), { bestWave: _b, ...theirs } = old.save();
    assert.deepEqual(plain(mine), plain(theirs));
  }
});
