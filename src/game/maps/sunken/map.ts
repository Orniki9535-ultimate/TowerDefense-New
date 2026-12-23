import type { GameMap } from '../../types.ts';
import { enemies } from './enemies.ts';

export const sunken: GameMap = {
  id: 'sunken',
  name: 'Sunken Temple',
  needs: 'snow',
  waves: 25,
  hp: 2.05,
  speed: 1.27,
  lives: 3,
  clear: 330,
  finalBosses: 3,
  path: [[20, 100], [260, 100], [260, 220], [100, 220], [100, 380], [340, 380]],
  label: 'Abyssal',
  color: '#0e7490',
  difficultyAfterClear: true,
  goldK: 1,
  ground: ['#205f72', '#0b263b'],
  spot: 'rgba(165,243,252,.2)',
  road: ['#164e63', '#4e9ea3', '#a5f3fc'],
  air: { color: '#a5f3fc', n: 22, vx: 8, vy: -20, r: 1.6 },
  variants: { runner: 'reinforced-runner', tank: 'reinforced-tank' },
  enemies,
};
