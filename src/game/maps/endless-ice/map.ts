import type { EndlessMap } from '../../types.ts';

export const endlessIce: EndlessMap = {
  name: 'Frost Glacier',
  color: '#0284c7',
  path: [[20, 20], [20, 340], [100, 340], [100, 20], [180, 20], [180, 340], [260, 340], [260, 20], [340, 20], [340, 260]],
  ground: ['#f0f9ff', '#7cb7ea'],
  spot: 'rgba(255,255,255,.4)',
  road: ['#1e3a8a', '#e0f2fe', '#7dd3fc'],
  air: { color: '#fff', n: 28, vx: -10, vy: 22, r: 1.6 },
  id: 'endless-ice',
  element: 'ice',
};
