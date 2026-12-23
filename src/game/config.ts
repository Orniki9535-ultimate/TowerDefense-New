import type { Element, Role } from './types.ts';

export const W = 360, H = 440, CELL = 40, COLS = W / CELL, ROWS = H / CELL, N = COLS * ROWS;
export const TAU = Math.PI * 2;
export const SHOT_SPEED = 520;
export const GEMS_PER_WAVE = 2, GEMS_PER_BOSS = 5;

// Permanent upgrades bought with gems. Cost of the next level = base * (level + 1).
export const UPGRADES = {
  gold: { name: 'Starting gold', max: 10, base: 5 },
  lives: { name: 'Extra lives', max: 5, base: 8 },
  dmg: { name: 'Hero damage', max: 10, base: 6 },
  // Endless only:
  eAtk: { name: 'Endless ATK', max: 20, base: 10 },
  eLv: { name: 'Max Level', max: 6, base: 20 },
  eXp: { name: 'XP Boost', max: 10, base: 8 },
  eLuck: { name: 'Lucky Draw', max: 10, base: 15 },
  eStart: { name: 'Head Start', max: 3, base: 50 },
  eReroll: { name: 'Reroll', max: 3, base: 40 },
  eChoice: { name: 'More Choices', max: 1, base: 300 },
};
export type UpgradeId = keyof typeof UPGRADES;

// w: pull rate in percent (totals 100). max: copies of one unit on the board. per: damage added per star.
// copies: cards per pull. pity: a unit of this tier or better within that many pulls.
// refund: gems per card past max stars. steps[k]: cards needed for star k+1.
export const RARITY = [
  { name: 'Common', w: 61.5, max: 8, per: 0.05, color: '#64748b', copies: [8, 16], pity: 0, refund: 0.25, steps: [1, 10, 20, 35, 55, 80, 120, 170, 230, 300] },
  { name: 'Rare', w: 20, max: 6, per: 0.10, color: '#0284c7', copies: [1, 3], pity: 10, refund: 2, steps: [1, 2, 3, 5, 7, 9, 12, 16, 20, 25] },
  { name: 'Epic', w: 12, max: 5, per: 0.15, color: '#7c3aed', copies: [1, 2], pity: 40, refund: 5, steps: [1, 1, 2, 3, 4, 5, 6, 8, 10, 13] },
  { name: 'Legendary', w: 5, max: 4, per: 0.20, color: '#ea580c', copies: [1, 1], pity: 100, refund: 10, steps: [1, 1, 2, 2, 2, 3, 3, 4, 4, 5] },
  { name: 'Mythic', w: 1, max: 3, per: 0.25, color: '#c026d3', copies: [1, 1], pity: 200, refund: 25, steps: [1, 1, 1, 1, 1, 2, 2, 2, 2, 2] },
  { name: 'Secret', w: 0.5, max: 2, per: 0.30, color: '#1e293b', copies: [1, 1], pity: 400, refund: 50, steps: [1, 1, 1, 1, 1, 1, 2, 2, 2, 2] },
];
export const SECRET = 5;

// Gacha. Rate Up features rotate by the clock, so every player sees the same ones.
export const PULL_COST = 10, MOON_PULL_COST = 250;
export const RATE_UP_MINUTES = 30, RATE_UP_TIERS = [2, 3, 4], RATE_UP_SHARE = 0.5;
// Secret Surprise: some rotations multiply the Secret rate (taken from Common) and feature a Secret unit.
export const SURPRISE_CHANCE = 0.15, SURPRISE_SECRET_K = 2.25, SURPRISE_SHARE = 1 / 3;

export const TEAM_SIZE = 5, MAX_LV = 5, ENDLESS_EXTRA_LV = 5, DMG_GROWTH = 2.3, SLOW_TIME = 1.5;
export const DIFFICULTIES = [1, 2, 3, 4, 5];

// Endless XP: a kill gives XP_ROLE * 25 * wave^1.2; each level earns a card, up to the level cap.
export const XP_ROLE: Record<Role, number> = { slime: 1, runner: 1, tank: 3, boss: 20 };
export const LV_CAP = 30, LV_CAP_STEP = 20, BOSS_CARD_EVERY = 10;
export const xpOf = (role: Role, wave: number) => Math.round(XP_ROLE[role] * 25 * wave ** 1.2);
export const xpNeed = (level: number) => 100 * level * level;

// Endless cards. A dealt card rolls a tier by `w`; `m` multiplies its effect.
// `add` raises a boon by value * m, `mul` multiplies it by value^m, `hero` raises one team unit's placement limit.
export const CARD_TIERS = [{ w: 60, m: 1 }, { w: 28, m: 2 }, { w: 10, m: 3 }, { w: 2, m: 5 }];   // index = rarity color
export type BoonStat = 'dmg' | 'spd' | 'rng' | 'crit' | 'boss' | 'gold' | 'farm' | 'cap';
export interface BoonCard { name: string; mul?: [BoonStat, number]; add?: [BoonStat, number]; hero?: number; lives?: number }
export const BOONS: BoonCard[] = [
  { name: 'Sharp Blades', mul: ['dmg', 1.04] },
  { name: 'Quick Hands', mul: ['spd', 1.03] },
  { name: 'Eagle Eyes', add: ['rng', 0.05] },
  { name: 'Lucky Strike', add: ['crit', 0.04] },
  { name: 'Boss Slayer', add: ['boss', 0.2] },
  { name: 'Bounty Hunter', add: ['gold', 1] },
  { name: 'Golden Harvest', add: ['farm', 0.15] },
  { name: 'Bigger Team', add: ['cap', 1] },
  { name: 'Specialist', hero: 2 },
  { name: 'Second Wind', lives: 2 },
];

// Traits: one permanent bonus per unit. dmg/cd/range/farm multiply the stat (lower cd = faster), crit = chance of a
// x2 hit, gold = extra per kill. Traits with `all` have a single tier and only roll with a Scroll.
export interface TraitStats { dmg?: number; cd?: number; range?: number; crit?: number; gold?: number; farm?: number; outgoingBuff?: number }
export interface Trait { name: string; w: number; stat?: keyof TraitStats; v?: number[]; all?: TraitStats }
export const GEM_TRAIT_COST = 1000;
export const TRAIT_TIERS = [{ name: 'I', w: 70 }, { name: 'II', w: 25 }, { name: 'III', w: 5 }];
export const GEM_TRAIT_TIERS = [{ w: 85 }, { w: 12.5 }, { w: 2.5 }];
export const TRAITS: Trait[] = [
  { name: 'Sharp', w: 30, stat: 'dmg', v: [1.05, 1.1, 1.15] },
  { name: 'Swift', w: 25, stat: 'cd', v: [0.95, 0.9, 0.85] },
  { name: 'Eagle Eye', w: 20, stat: 'range', v: [1.1, 1.15, 1.2] },
  { name: 'Lucky', w: 10, stat: 'crit', v: [0.1, 0.15, 0.2] },
  { name: 'Greedy', w: 5, stat: 'gold', v: [1, 2, 3] },
  { name: 'Rich', w: 10, stat: 'farm', v: [1.2, 1.4, 1.6] },
  { name: 'Mighty', w: 2, all: { dmg: 1.1, cd: 0.9, range: 1.1, crit: 0.1, gold: 1, farm: 1.2 } },
  { name: 'Resonance', w: 1, all: { range: 2, outgoingBuff: 1.25 } },
];

// Each element beats the next: x1.5 on the one it beats, x0.75 on the one that beats it.
export const BEATS: Record<Element, Element> = { light: 'dark', dark: 'fire', fire: 'ice', ice: 'thunder', thunder: 'light' };
export const elementMultiplier = (atk?: Element, def?: Element) =>
  !atk || !def ? 1 : BEATS[atk] === def ? 1.5 : BEATS[def] === atk ? 0.75 : 1;

// The Endless element of the day (by UTC date) pays extra gems.
export const ENDLESS_ELS: Element[] = ['fire', 'ice', 'thunder', 'light', 'dark'], DAILY_GEMS = 1.5;
export const dailyElement = (now: number) => ENDLESS_ELS[Math.floor(now / 864e5) % ENDLESS_ELS.length];

export const BITE: Record<Role, number> = { slime: 0.5, runner: 0.3, tank: 1.2, boss: 4 };   // wall damage/s, x the wave's base hp
export const roleOf = (kind: string) => kind.split(/[.-]/).pop() as Role;                    // 'desert.reinforced-tank' -> 'tank'

// Runners from wave 3, tanks from wave 5, a boss closes every 5th wave.
export function waveList(w: number): Role[] {
  const q: Role[] = [];
  for (let i = 0; i < 5 + w; i++) q.push(w >= 5 && i % 4 === 3 ? 'tank' : w >= 3 && i % 3 === 1 ? 'runner' : 'slime');
  if (w % 5 === 0) q.push('boss');
  return q;
}

export type Rng = () => number;
export const pickWeighted = (list: { w: number }[], rng: Rng) => {
  let x = rng() * list.reduce((a, t) => a + t.w, 0);
  return Math.max(0, list.findIndex(t => (x -= t.w) < 0));
};
