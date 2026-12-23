// Runs the old game's own rule files (test/legacy, copied from Orniki9535-ultimate/Game at 7397ca3) without a browser.
import fs from 'node:fs';
import { ENDLESS_ELS, RARITY, TRAITS, UPGRADES, type Rng } from '../src/game/config.ts';
import { UNITS } from '../src/game/units.ts';
import type { OwnedTrait, Profile } from '../src/game/progress.ts';

const dir = new URL('./legacy/', import.meta.url);
const STUBS = `
  let ENEMY_SPR, lastRun = null;
  const fx = {}, resetFx = () => {}, updateFx = () => {}, burst = () => {}, ring = () => {}, skillFx = () => {},
    RENAMED = { 'Sharp Claws': 'Sharp Blades', 'Quick Paws': 'Quick Hands' },
    floatText = () => {}, sfx = () => {}, showCards = () => {}, onRunEnd = r => { lastRun = r; };`;
const BRIDGE = `({
  TOWERS, MAPS, UPGRADES, RARITY, TRAITS, save: () => save,
  start(id, difficulty, g) { setMap(mapById(id), difficulty); start(); if (g) gold = g; },
  update, reroll, quit: () => endRun(),
  place(i, id) { sel = -1; pick = TOWERS.findIndex(t => t.id === id); if (!grid[i]) tap(i); },
  upgrade(i) { sel = i; upgrade(); sel = -1; },
  sell(i) { sel = i; sell(); },
  take(j) { takeCard(offer[j]); },
  run: () => lastRun,
  snapshot: () => ({
    gold, lives, wave, bossKills, picking, xp, lvl, cardsDue, rerolls, over, spawnQ, cd, frost, pop, kick,
    boon: [boon.dmg, boon.spd, boon.rng, boon.crit, boon.boss, boon.gold, boon.farm, boon.cap],
    offer: picking ? offer.map(o => [RENAMED[o.b.name] ?? o.b.name, CARD_TIERS.findIndex(t => t.m === o.tier.m), TOWERS[o.k].id]) : [],
    grid: grid.map(t => t && [TOWERS[t.t].id, t.lv, t.haste || 0, t.richT || 0, t.sk || 0, t.bf || { dmg: 0, spd: 0, rng: 0 }, (t.wisps || []).map(w => [w.x, w.y, w.cd, w.life])]),
    enemies: enemies.map(e => [e.kind, e.d, e.route, e.hp, e.max, e.v, e.slowT, e.slowK, e.t, e.mini, e.mad, e.shield, e.blinkCd, e.el, e.expose?.remaining, e.stun?.remaining, e.poison?.remaining, e.bounty?.remaining]),
    shots: shots.map(s => [s.x, s.y, s.dmg, s.gold, s.crit]),
    walls: walls.map(w => [w.d, w.route, w.hp]), traps: roadTraps.map(t => [t.d, t.route, t.remaining, t.shot.dmg]),
  }),
  pull, pullMoon, rollTrait, resolveTraitRoll, buy: id => buy(UPGRADES.find(u => u.id === id)),
})`;

const swap = (code: string, from: string, to: string) => {
  if (!code.includes(from)) throw new Error('legacy code changed, missing: ' + from);
  return code.replaceAll(from, to);
};
let rules = fs.readFileSync(new URL('order.txt', dir), 'utf8').trim().split('\n')
  // Units were renamed since: give the old roster the new ids, by position, before the save loads.
  .map(f => (f === 'js/meta.js' ? 'TOWERS.forEach((t, i) => { t.id = __ids[i]; });\n' : '') + fs.readFileSync(new URL(f, dir), 'utf8')).join('\n;\n');
// Damage numbers jitter sideways: a cosmetic roll the new rules don't make.
rules = swap(rules, 'x + (Math.random() * 16 - 8)', 'x');
rules = swap(swap(rules, 'Math.random()', '__rng()'), 'Date.now()', '__now');
// Fixed since: Riptide Ray and Gale Diver had no dash `time`, so they never dashed.
rules = swap(rules, 'dash: { every: 4, k: 1.45 }', 'dash: { every: 4, time: 1, k: 1.45 }');
rules = swap(rules, 'dash: { every: 3.5, k: 1.55 }', 'dash: { every: 3.5, time: 1, k: 1.55 }');
// One function scope for everything: the old files share their top-level names, as <script> tags do.
const boot = new Function('__rng', '__now', '__ids', 'localStorage', `${STUBS}\n${rules}\nreturn ${BRIDGE};`);

const oldTrait = (t?: OwnedTrait) => t ? [TRAITS.findIndex(T => T.name === t.name), t.tier] : null;
export const toOldSave = (p: Profile) => ({
  gems: p.gems, scrolls: p.scrolls, up: p.upgrades, team: p.team, pity: p.pity, stars: p.stars,
  cards: UNITS.map(u => p.cards[u.id] || 0),
  traits: UNITS.map(u => oldTrait(p.traits[u.id])), pendingTraits: UNITS.map(u => oldTrait(p.pendingTraits[u.id])),
  bestWave: Math.max(...Object.values(p.bestWave)), bestEl: p.bestWave,
});

export function loadLegacy(profile: Profile, rng: Rng, now: number) {
  const saved = JSON.stringify(toOldSave(profile));
  return boot(rng, now, UNITS.map(u => u.id), { getItem: (k: string) => k === 'critSave' ? saved : null, setItem() {} });
}

export function seeded(seed: number): Rng {         // mulberry32
  return () => {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// A profile with random stars, traits and upgrades, fielding `team`.
export function randomProfile(p: Profile, rng: Rng, team: string[]) {
  const int = (n: number) => rng() * n | 0;
  for (const id in p.upgrades) p.upgrades[id as keyof typeof UPGRADES] = int(UPGRADES[id as keyof typeof UPGRADES].max + 1);
  for (const u of UNITS) {
    p.cards[u.id] = 1 + int(RARITY[u.rarity].steps.reduce((a, b) => a + b));
    const T = TRAITS[int(TRAITS.length)];
    if (rng() < 0.7) p.traits[u.id] = { name: T.name, tier: T.all ? 0 : int(3) };
  }
  for (const el of ENDLESS_ELS) p.bestWave[el] = 1 + int(20);
  p.team = team;
  return p;
}
