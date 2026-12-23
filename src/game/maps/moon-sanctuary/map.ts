import type { GameMap } from '../../types.ts';
import { enemies } from './enemies.ts';

export const moonSanctuary: GameMap = {
  id: 'moon-sanctuary',
  element: 'light',
  name: 'Moonveil Sanctuary',
  label: 'Dual Routes',
  color: '#a855f7',
  needs: 'skyhold',
  waves: 30,
  hp: 3.2,
  speed: 1.43,
  lives: 3,
  goldK: 1,
  clear: 1000,
  finalBosses: 4,
  difficultyAfterClear: true,
  path: [[20, 20], [20, 140], [100, 140], [100, 300], [60, 300], [60, 380], [180, 380]],
  alternatePaths: [[[340, 20], [340, 140], [260, 140], [260, 300], [300, 300], [300, 380], [180, 380]]],
  alternateRoadAccent: '#c4b5fd',
  ground: ['#403b62', '#171729'],
  spot: 'rgba(196,181,253,.18)',
  road: ['#27213c', '#655375', '#f9a8d4'],
  air: { color: '#fbcfe8', n: 18, vx: 10, vy: 8, r: 1.4 },
  enemies,
};
