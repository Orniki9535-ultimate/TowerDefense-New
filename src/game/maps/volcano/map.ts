import type { GameMap } from '../../types.ts';
import { enemies } from './enemies.ts';

export const volcano: GameMap = {
  id: 'volcano',
  element: 'fire',
  name: 'Fire Volcano',
  label: 'Hard',
  color: '#dc2626',
  needs: 'desert',
  waves: 20,
  hp: 1.4,
  speed: 1.15,
  lives: 5,
  goldK: 1,
  clear: 120,
  finalBosses: 2,
  path: [[20, 20], [20, 220], [340, 220], [340, 400]],
  ground: ['#5b4a48', '#2a2120'],
  spot: 'rgba(255,255,255,.09)',
  road: ['#1c1412', '#7a716e', '#57504d'],
  air: { color: '#fb923c', n: 18, vx: 6, vy: -28, r: 1.8 },
  variants: { tank: 'reinforced-tank' },
  enemies,
};
