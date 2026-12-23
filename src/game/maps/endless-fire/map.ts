import type { EndlessMap } from '../../types.ts';

export const endlessFire: EndlessMap = {
  name: 'Ember Caldera',
  color: '#ea580c',
  path: [[20, 420], [20, 260], [100, 260], [100, 340], [260, 340], [260, 260], [340, 260], [340, 20], [20, 20], [20, 180], [260, 180], [260, 100], [100, 100]],
  ground: ['#7c2d12', '#1c0a05'],
  spot: 'rgba(254,215,170,.12)',
  road: ['#1c0f0a', '#57534e', '#fb923c'],
  air: { color: '#fb923c', n: 22, vx: 4, vy: -30, r: 1.8 },
  id: 'endless-fire',
  element: 'fire',
};
