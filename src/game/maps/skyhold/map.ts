import type { GameMap } from '../../types.ts';
import { enemies } from './enemies.ts';

export const skyhold: GameMap = {
  id: 'skyhold',
  element: 'thunder',
  name: 'Stormglass Citadel',
  needs: 'mooncrypt',
  waves: 30,
  hp: 2.95,
  speed: 1.42,
  lives: 3,
  clear: 850,
  finalBosses: 5,
  path: [[20, 220], [100, 220], [100, 100], [300, 100], [300, 300], [180, 300], [180, 380], [340, 380]],
  label: 'Ascendant',
  color: '#1d4ed8',
  difficultyAfterClear: true,
  goldK: 1,
  ground: ['#83b5d9', '#344671'],
  spot: 'rgba(239,246,255,.30)',
  road: ['#293b68', '#8fa7cf', '#e0f2fe'],
  air: { color: '#e0f2fe', n: 22, vx: 8, vy: 13, r: 1.6 },
  variants: { runner: 'reinforced-runner', tank: 'reinforced-tank' },
  enemies,
};
