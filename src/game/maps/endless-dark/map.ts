import type { EndlessMap } from '../../types.ts';

export const endlessDark: EndlessMap = {
  name: 'Shadow Abyss',
  color: '#7c3aed',
  path: [[180, 420], [180, 340], [20, 340], [20, 20], [180, 20], [180, 180], [340, 180], [340, 20], [260, 20], [260, 260], [100, 260], [100, 100]],
  ground: ['#3b0764', '#07010f'],
  spot: 'rgba(196,181,253,.1)',
  road: ['#05010a', '#3b2a5c', '#c084fc'],
  air: { color: '#c084fc', n: 22, vx: -8, vy: -10, r: 1.7 },
  id: 'endless-dark',
  element: 'dark',
};
