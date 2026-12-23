import type { GameMap } from '../../types.ts';
import { enemies } from './enemies.ts';

export const snow: GameMap = {
  id: 'snow',
  element: 'ice',
  name: 'Snowfield',
  label: 'Nightmare',
  color: '#7c3aed',
  needs: 'volcano',
  waves: 25,
  hp: 1.8,
  speed: 1.25,
  lives: 3,
  goldK: 1,
  clear: 250,
  finalBosses: 3,
  path: [[20, 420], [20, 20], [340, 20], [340, 380], [100, 380], [100, 100], [260, 100], [260, 300]],
  ground: ['#cbdaef', '#7890b8'],
  spot: 'rgba(255,255,255,.3)',
  road: ['#4f6f99', '#d6ecff', '#a9c9ea'],
  air: { color: '#fff', n: 30, vx: 8, vy: 26, r: 1.8 },
  variants: { runner: 'reinforced-runner' },
  enemies,
};
