import type { EndlessMap } from '../../types.ts';

export const endlessThunder: EndlessMap = {
  name: 'Storm Peaks',
  color: '#4f46e5',
  path: [[20, 20], [340, 20], [340, 100], [100, 100], [100, 180], [340, 180], [340, 340], [260, 340], [260, 260], [20, 260], [20, 420], [180, 420], [180, 380]],
  ground: ['#4c4f7a', '#151530'],
  spot: 'rgba(250,204,21,.1)',
  road: ['#0b0b1a', '#52525b', '#facc15'],
  air: { color: '#fde047', n: 18, vx: 34, vy: -6, r: 1.3 },
  id: 'endless-thunder',
  element: 'thunder',
};
