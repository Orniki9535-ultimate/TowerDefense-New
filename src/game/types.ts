export type Point = [number, number];
export type Element = 'light' | 'dark' | 'fire' | 'ice' | 'thunder';
// 'slime' is the ordinary enemy of every stage, whatever it looks like.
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

// What a character is drawn from; see src/draw/figure.ts. Heroes with their own art in src/draw/heroes/ use that instead.
export type Hat = 'wizard' | 'hood' | 'helm' | 'plume' | 'horned' | 'horns' | 'crown' | 'band' | 'feather' | 'goggles' | 'tophat' | 'turban'
  | 'nemes' | 'fin' | 'mushroom' | 'leaves';
export type Weapon = 'sword' | 'rapier' | 'greatsword' | 'daggers' | 'knives' | 'spear' | 'axe' | 'hammer' | 'club' | 'pick' | 'scythe' | 'bow'
  | 'crossbow' | 'sling' | 'staff' | 'orb' | 'flask' | 'bag' | 'fan' | 'drum' | 'lute' | 'harp' | 'lantern' | 'shield' | 'voidblade';
export interface Look {
  shape?: 'ghost' | 'golem' | 'knight';             // default: a chibi person; knight = full plate and horned helm, skin is its metal
  face?: 'evil' | 'skull' | 'visor' | 'bandage' | 'beak';
  skin: string; outfit: string; trim: string; eyes?: string;
  hair?: string; style?: 'short' | 'spiky' | 'bob' | 'long' | 'buns';
  hat?: Hat; hatCol?: string; weapon?: Weapon; weaponCol?: string;
  beard?: string; cape?: string; wings?: string; halo?: string; ears?: boolean; fangs?: boolean;
  flame?: string;                                   // burning aura; its shots and swings burn too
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
  skill?: Skill;
  aura: string;                                     // color of its shots and effects
  look: Look;
}

// hp/speed multiply the wave's base stats; leak = lives lost.
export interface EnemyType {
  name: string; hp: number; speed: number; gold: number; size: number; leak: number;
  body: string;                                     // main color, for effects
  look: Look;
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
// What an Endless map sets itself; the rest is shared (ENDLESS_BASE).
export type EndlessMap = Pick<GameMap, 'id' | 'name' | 'color' | 'element' | 'path' | 'ground' | 'spot' | 'road' | 'air'>;
