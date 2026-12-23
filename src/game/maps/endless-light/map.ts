import type { EndlessMap } from '../../types.ts';

export const endlessLight: EndlessMap = {
  name: 'Sun Sanctum',
  color: '#d97706',
  path: [[180, 420], [180, 340], [20, 340], [20, 100], [100, 100], [100, 20], [260, 20], [260, 100], [340, 100], [340, 340], [260, 340], [260, 180], [100, 180], [100, 260], [180, 260]],
  ground: ['#fffbeb', '#f6c453'],
  spot: 'rgba(255,255,255,.5)',
  road: ['#b45309', '#fef9c3', '#f59e0b'],
  air: { color: '#fff7ae', n: 24, vx: 0, vy: -14, r: 1.8 },
  id: 'endless-light',
  element: 'light',
};
