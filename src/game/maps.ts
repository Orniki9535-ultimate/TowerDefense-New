import type { EnemyType, GameMap } from './types.ts';
import { meadow } from './maps/meadow/map.ts';
import { desert } from './maps/desert/map.ts';
import { volcano } from './maps/volcano/map.ts';
import { snow } from './maps/snow/map.ts';
import { sunken } from './maps/sunken/map.ts';
import { clockwork } from './maps/clockwork/map.ts';
import { sporewood } from './maps/sporewood/map.ts';
import { mooncrypt } from './maps/mooncrypt/map.ts';
import { skyhold } from './maps/skyhold/map.ts';
import { moonSanctuary } from './maps/moon-sanctuary/map.ts';
import { endlessFire } from './maps/endless-fire/map.ts';
import { endlessIce } from './maps/endless-ice/map.ts';
import { endlessThunder } from './maps/endless-thunder/map.ts';
import { endlessLight } from './maps/endless-light/map.ts';
import { endlessDark } from './maps/endless-dark/map.ts';

// Each map has its own folder in maps/: map.ts for the stage and enemies.ts for its monsters.
// Endless maps have no enemies.ts; they borrow the campaign's.

// Campaign stages, in unlock order.
export const STAGES: GameMap[] = [
  meadow, desert, volcano, snow, sunken, clockwork, sporewood, mooncrypt, skyhold, moonSanctuary,
];

// Endless enemies are keyed '<stage>.<role>'; the kids they split into or summon stay from the same stage.
const ENDLESS_ENEMIES: Record<string, EnemyType> = Object.fromEntries(STAGES.flatMap(m =>
  Object.entries(m.enemies).map(([key, e]) => [m.id + '.' + key, {
    ...e,
    ...(e.split && { split: { ...e.split, kind: m.id + '.' + e.split.kind } }),
    ...(e.summon && { summon: { ...e.summon, kind: m.id + '.' + e.summon.kind } }),
  }])));

// Every `rotate.every` waves the next stage's enemies take over; after the last stage it loops with hp x`rotate.hp`
// and speed +`rotate.speed`. Past wave `rotate.soft` the per-wave hp growth drops from x1.22 to x`rotate.growth`.
const ENDLESS_BASE = {
  label: 'Endless', waves: 0, hp: 1, speed: 1, lives: 10, goldK: 1, clear: 0, scrollsPerBoss: 1,
  rotate: { every: 10, hp: 2.2, speed: 0.15, soft: 30, growth: 1.15 }, enemies: ENDLESS_ENEMIES,
};

export const ENDLESS_MAPS: GameMap[] = [
  endlessFire, endlessIce, endlessThunder, endlessLight, endlessDark,
].map(m => ({ ...ENDLESS_BASE, ...m }));

export const MAPS: GameMap[] = [...STAGES, ...ENDLESS_MAPS];

export const mapById = (id: string): GameMap => {
  const map = MAPS.find(m => m.id === id);
  if (!map) throw new Error('Unknown map: ' + id);
  return map;
};
