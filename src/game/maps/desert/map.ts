import type { GameMap } from '../../types.ts';
import { enemies } from './enemies.ts';

export const desert: GameMap = {
  id: 'desert',
  name: 'Golden Desert',
  label: 'Normal',
  color: '#d97706',
  needs: 'meadow',
  waves: 15,
  hp: 1,
  speed: 1,
  lives: 10,
  goldK: 1,
  clear: 50,
  path: [[20, 420], [20, 140], [180, 140], [180, 340], [340, 340], [340, 60]],
  ground: ['#f6dc98', '#d9a85a'],
  spot: 'rgba(255,255,255,.18)',
  road: ['#7c5a3a', '#c9a77a', '#a8865a'],
  air: { color: 'rgba(255,240,200,.7)', n: 22, vx: 45, vy: 4, r: 1.4 },
  variants: { runner: 'reinforced-runner' },
  enemies,
};
