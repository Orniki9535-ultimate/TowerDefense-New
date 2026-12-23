import type { GameMap } from '../../types.ts';
import { enemies } from './enemies.ts';

export const sporewood: GameMap = {
  id: 'sporewood',
  name: 'Giant Sporewood',
  needs: 'clockwork',
  waves: 25,
  hp: 2.48,
  speed: 1.33,
  lives: 3,
  clear: 520,
  finalBosses: 4,
  path: [[20, 60], [180, 60], [180, 180], [60, 180], [60, 300], [220, 300], [220, 380], [340, 380]],
  label: 'Overgrown',
  color: '#a21caf',
  difficultyAfterClear: true,
  goldK: 1,
  ground: ['#425b3d', '#1f2824'],
  spot: 'rgba(217,249,157,.20)',
  road: ['#3b214e', '#736058', '#f9a8d4'],
  air: { color: '#f9a8d4', n: 22, vx: 8, vy: -12, r: 1.6 },
  variants: { runner: 'reinforced-runner', tank: 'reinforced-tank' },
  enemies,
};
