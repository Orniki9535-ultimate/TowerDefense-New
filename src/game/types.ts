export type Point = [number, number];
export type Element = 'light' | 'dark' | 'fire' | 'ice' | 'thunder';
export type Role = 'slime' | 'runner' | 'tank' | 'boss';
export type BuffStat = 'dmg' | 'spd' | 'rng';

// Auto-cast every `cd` seconds once an enemy qualifies: within `r` of the unit (0 = whole map), optionally only the
// `top` N with most hp. Each takes dmg * `mult` (0 = no hit).
export interface Skill {
  name: string; desc: string; cd: number; r: number; fx: string; mult?: number; col?: string; icon?: string;
  top?: number; slow?: number; gold?: number; walls?: boolean;
  haste?: number;                                   // seconds of faster attacks for allies in the aura
  rich?: { n: number; t: number };                  // extra gold per kill for allies in the aura
  wisps?: number; wispT?: number;
  expose?: number; duration?: number; sealBurst?: { radius: number; mult: number };
  stun?: number; afterSlow?: number; chain?: number; jump?: number; area?: number;
  poison?: number; pierce?: number; trap?: number; bounty?: number; fan?: number;
}

export interface Unit {
  id: string; name: string; rarity: number; element?: Element; desc: string;
  cost: number; dmg: number; cd: number; range: number;
  target?: 'strong';                                // most hp instead of furthest along
  slow?: number; splash?: number;
  farm?: number;                                    // gold per tick, no attack
  max?: number;                                     // placement limit, overrides the rarity's
  buff?: Partial<Record<BuffStat, number>>;         // support aura
  walls?: number; wallHp?: number; wisps?: number;  // summoners
  moonWeight?: number;                              // Moon Shadow banner only, in tenths of a percent
  skill?: Skill; inspiration?: string;
  // Look
  aura: string; body: string; belly: string; ear?: string; earCol?: string; earBody?: string; collar?: string;
  mane?: string; horns?: string; wings?: string; mark?: string; markCol?: string; patches?: string; crest?: string;
  tails?: string; halo?: string; crown?: string; coat?: string; trim?: string; shell?: string;
}

// hp/speed multiply the wave's base stats; leak = lives lost.
export interface EnemyType {
  name: string; hp: number; speed: number; gold: number; size: number; leak: number; body: string;
  split?: { kind: string; n: number; hp: number };
  summon?: { kind: string; n: number; every: number; hp: number };
  dash?: { every: number; time: number; k: number };   // x`k` speed for the first `time` seconds of every `every`
  blink?: { every: number; distance: number };
  enrage?: { below: number; speed: number };
  freeze?: { r: number; t: number };
  freezeAura?: { every: number; r: number; t: number };
  regen?: number; dodge?: number; armor?: number; shield?: number; noSlow?: boolean;
}

export interface GameMap {
  id: string; name: string; label: string; color: string; element?: Element;
  waves: number;                                    // 0 = endless
  hp: number; speed: number; lives: number; goldK: number;
  clear: number;                                    // gem bonus, doubled on first clear
  needs?: string;                                   // map id that must be cleared first
  finalBosses?: number; difficultyAfterClear?: boolean; scrollsPerBoss?: number;
  rotate?: { every: number; hp: number; speed: number; soft: number; growth: number };
  path: Point[]; alternatePaths?: Point[][]; alternateRoadAccent?: string;
  enemies: Record<string, EnemyType>; variants?: Partial<Record<Role, string>>;
  ground: string[]; spot: string; road: string[];
  air: { color: string; n: number; vx: number; vy: number; r: number };
}
