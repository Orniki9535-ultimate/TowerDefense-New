import type { GameMap } from '../../types.ts';
import { enemies } from './enemies.ts';

export const clockwork: GameMap = {
  id: 'clockwork',
  element: 'fire',
  name: 'Clockwork Foundry',
  needs: 'sunken',
  waves: 25,
  hp: 2.25,
  speed: 1.29,
  lives: 3,
  clear: 420,
  finalBosses: 3,
  path: [[20, 340], [260, 340], [260, 260], [180, 260], [180, 100], [340, 100]],
  label: 'Industrial',
  color: '#b45309',
  difficultyAfterClear: true,
  goldK: 1,
  ground: ['#746052', '#292728'],
  spot: 'rgba(253,230,138,.19)',
  road: ['#422e23', '#9e7653', '#fde68a'],
  air: { color: '#fde68a', n: 22, vx: 8, vy: -26, r: 1.6 },
  variants: { runner: 'reinforced-runner', tank: 'reinforced-tank' },
  enemies,
};
