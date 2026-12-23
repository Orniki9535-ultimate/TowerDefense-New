import type { GameMap } from '../../types.ts';
import { enemies } from './enemies.ts';

export const meadow: GameMap = {
  id: 'meadow',
  name: 'Flower Meadow',
  label: 'Easy',
  color: '#16a34a',
  waves: 10,
  hp: 0.7,
  speed: 0.9,
  lives: 15,
  goldK: 1.5,
  clear: 20,
  path: [[20, 60], [340, 60], [340, 180], [20, 180], [20, 300], [340, 300], [340, 400]],
  ground: ['#9ad46a', '#6fae4f'],
  spot: 'rgba(255,255,255,.14)',
  road: ['#9a6a3a', '#efd29c', '#d9b277'],
  air: { color: '#fbcfe8', n: 14, vx: 18, vy: 10, r: 2.2 },
  enemies,
};
