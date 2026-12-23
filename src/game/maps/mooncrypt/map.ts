import type { GameMap } from '../../types.ts';
import { enemies } from './enemies.ts';

export const mooncrypt: GameMap = {
  id: 'mooncrypt',
  element: 'dark',
  name: 'Moonlit Necropolis',
  needs: 'sporewood',
  waves: 30,
  hp: 2.65,
  speed: 1.36,
  lives: 3,
  clear: 680,
  finalBosses: 4,
  path: [[20, 380], [140, 380], [140, 260], [300, 260], [300, 140], [100, 140], [100, 60], [220, 60]],
  label: 'Haunted',
  color: '#6d28d9',
  difficultyAfterClear: true,
  goldK: 1,
  ground: ['#4c405f', '#151628'],
  spot: 'rgba(221,214,254,.17)',
  road: ['#27243d', '#635d7e', '#c4b5fd'],
  air: { color: '#c4b5fd', n: 22, vx: 8, vy: -8, r: 1.6 },
  variants: { runner: 'reinforced-runner', tank: 'reinforced-tank' },
  enemies,
};
