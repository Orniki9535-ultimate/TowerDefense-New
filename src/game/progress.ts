// Progress kept between runs. Functions that spend or grant change `profile` in place; the caller saves it.
import {
  ENDLESS_ELS, GEM_TRAIT_COST, GEM_TRAIT_TIERS, MOON_PULL_COST, PULL_COST, RARITY, RATE_UP_MINUTES, RATE_UP_SHARE,
  RATE_UP_TIERS, SECRET, SURPRISE_CHANCE, SURPRISE_SECRET_K, SURPRISE_SHARE, TEAM_SIZE, TRAITS, TRAIT_TIERS, UPGRADES,
  pickWeighted, type Rng, type TraitStats, type UpgradeId,
} from './config.ts';
import type { RunResult } from './game.ts';
import type { Element, GameMap, Unit } from './types.ts';
import { UNITS, unitById } from './units.ts';

export interface OwnedTrait { name: string; tier: number }
export interface Profile {
  gems: number; scrolls: number;
  upgrades: Record<UpgradeId, number>;
  team: string[];
  cards: Record<string, number>;                    // unit id -> cards; missing = 0
  pity: number[];                                   // pulls since each rarity
  stars: Record<string, number>;                    // map id -> best 1-3
  traits: Record<string, OwnedTrait>;
  pendingTraits: Record<string, OwnedTrait>;        // rolled, waiting for keep or discard
  bestWave: Record<Element, number>;                // Endless
}

export const newProfile = (): Profile => ({
  gems: 0, scrolls: 0,
  upgrades: Object.fromEntries(Object.keys(UPGRADES).map(id => [id, 0])) as Record<UpgradeId, number>,
  team: UNITS.slice(0, TEAM_SIZE).map(u => u.id),
  cards: {}, pity: RARITY.map(() => 0), stars: {}, traits: {}, pendingTraits: {},
  bestWave: Object.fromEntries(ENDLESS_ELS.map(el => [el, 1])) as Record<Element, number>,
});

// Common and Rare units of the standard banner are free from the start.
export const owned = (p: Profile, u: Unit) => (p.cards[u.id] || 0) > 0 || (!u.moonWeight && u.rarity < 2);

// Total cards needed for each star, e.g. Common [1, 11, 31, ...].
const STAR_AT = RARITY.map(r => r.steps.reduce<number[]>((a, s) => [...a, (a.at(-1) || 0) + s], []));
export const starsOf = (p: Profile, u: Unit) => STAR_AT[u.rarity].filter(n => (p.cards[u.id] || 0) >= n).length;
export const nextStarAt = (p: Profile, u: Unit): number | undefined => STAR_AT[u.rarity][starsOf(p, u)];
export const cardBonus = (p: Profile, u: Unit) => starsOf(p, u) * RARITY[u.rarity].per;

export function toggleTeam(p: Profile, id: string) {
  const k = p.team.indexOf(id);
  if (k >= 0) p.team.splice(k, 1);
  else if (p.team.length < TEAM_SIZE && owned(p, unitById(id))) p.team.push(id);
  else return false;
  return true;
}

export const upgradeCost = (p: Profile, id: UpgradeId) => UPGRADES[id].base * (p.upgrades[id] + 1);
export function buyUpgrade(p: Profile, id: UpgradeId) {
  const cost = upgradeCost(p, id);
  if (p.upgrades[id] >= UPGRADES[id].max || p.gems < cost) return false;
  p.gems -= cost; p.upgrades[id]++;
  return true;
}

export const unlocked = (p: Profile, m: GameMap) => !m.needs || p.stars[m.needs] > 0;
export const canChooseDifficulty = (p: Profile, m: GameMap) => Boolean(m.waves && (!m.difficultyAfterClear || p.stars[m.id] > 0));

export function applyRunResult(p: Profile, map: GameMap, r: RunResult) {
  p.gems += r.gems; p.scrolls += r.scrolls;
  if (r.won) p.stars[map.id] = Math.max(p.stars[map.id] || 0, r.stars);
  if (!map.waves && map.element) p.bestWave[map.element] = Math.max(p.bestWave[map.element], r.wave);
}

// ---- Traits

export function traitStats(p: Profile, u: Unit): TraitStats {
  const own = p.traits[u.id], T = own && TRAITS.find(t => t.name === own.name);
  return !T ? {} : T.all || { [T.stat!]: T.v![own.tier] };
}
export function rollTrait(p: Profile, id: string, currency: 'gems' | 'scrolls', rng: Rng = Math.random) {
  const gems = currency === 'gems', cost = gems ? GEM_TRAIT_COST : 1;
  if (!owned(p, unitById(id)) || p[currency] < cost) return false;
  const pool = gems ? TRAITS.filter(t => !t.all) : TRAITS, T = pool[pickWeighted(pool, rng)];
  p.pendingTraits[id] = { name: T.name, tier: T.all ? 0 : pickWeighted(gems ? GEM_TRAIT_TIERS : TRAIT_TIERS, rng) };
  p[currency] -= cost;
  return true;
}
export function resolveTrait(p: Profile, id: string, keep: boolean) {
  const pending = p.pendingTraits[id];
  if (!pending) return false;
  if (keep) p.traits[id] = pending;
  delete p.pendingTraits[id];
  return true;
}

// ---- Gacha

const POOLS = RARITY.map((_, r) => UNITS.filter(u => !u.moonWeight && u.rarity === r));
const MOON_POOL = UNITS.filter(u => u.moonWeight).map(unit => ({ unit, w: unit.moonWeight! }));

// Each tier walks through a fixed shuffle, so every unit gets a turn before any repeats.
const RATE_UP_ORDER = RATE_UP_TIERS.map(r => {
  const a = POOLS[r].slice(); let s = 7919 * (r + 1);
  for (let i = a.length - 1; i > 0; i--) { s = s * 16807 % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
});
export const rateUpSlot = (now: number) => Math.floor(now / (RATE_UP_MINUTES * 60000));
export function isSurprise(slot: number) {          // a fixed 0..1 roll per slot (integer hash)
  let h = Math.imul(slot ^ 0x9e3779b9, 0x85ebca6b); h = Math.imul(h ^ h >>> 13, 0xc2b2ae35); h ^= h >>> 16;
  return (h >>> 0) / 4294967296 < SURPRISE_CHANCE;
}
export const rateUpUnits = (slot: number) => [
  ...RATE_UP_ORDER.map(order => order[slot % order.length]),
  ...(isSurprise(slot) ? [POOLS[SECRET][slot % POOLS[SECRET].length]] : []),
];
export function rarityWeights(surprise: boolean) {
  const w = RARITY.map(t => t.w);
  if (surprise) { const extra = w[SECRET] * (SURPRISE_SECRET_K - 1); w[SECRET] += extra; w[0] -= extra; }
  return w;
}

export interface PullResult { unit: Unit; got: number; refund: number; isNew: boolean; starUp: number }

// 1) Roll the rarity (a due pity can only raise it), 2) pick a unit of that rarity.
export function pull(p: Profile, rateUp: boolean, now: number, rng: Rng = Math.random): PullResult | null {
  if (p.gems < PULL_COST) return null;
  p.gems -= PULL_COST;
  const slot = rateUpSlot(now);
  let x = rng() * 100, r = rarityWeights(rateUp && isSurprise(slot)).findIndex(w => (x -= w) < 0);
  if (r < 0) r = 0;                                 // float edge at exactly 100
  p.pity = p.pity.map(n => n + 1);
  for (let q = RARITY.length - 1; q > r; q--) if (RARITY[q].pity && p.pity[q] >= RARITY[q].pity) { r = q; break; }
  for (let q = 0; q <= r; q++) p.pity[q] = 0;
  const featured = rateUp ? rateUpUnits(slot).find(u => u.rarity === r) : undefined;
  const pool = featured && rng() < (r === SECRET ? SURPRISE_SHARE : RATE_UP_SHARE) ? [featured] : POOLS[r];
  return award(p, pool[rng() * pool.length | 0], rng);
}
export function pullMoon(p: Profile, rng: Rng = Math.random): PullResult | null {
  if (p.gems < MOON_PULL_COST) return null;
  p.gems -= MOON_PULL_COST;
  return award(p, MOON_POOL[pickWeighted(MOON_POOL, rng)].unit, rng);
}
function award(p: Profile, unit: Unit, rng: Rng): PullResult {
  const R = RARITY[unit.rarity], [a, b] = R.copies, got = a + (rng() * (b - a + 1) | 0);
  const before = starsOf(p, unit), have = p.cards[unit.id] || 0;
  const extra = Math.max(0, got - Math.max(0, STAR_AT[unit.rarity].at(-1)! - have));   // cards past max stars
  const refund = Math.ceil(extra * R.refund);
  p.cards[unit.id] = have + got - extra; p.gems += refund;
  return { unit, got, refund, isNew: before === 0, starUp: starsOf(p, unit) - before };
}
