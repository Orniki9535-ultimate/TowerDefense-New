import { sceneShape, sceneOval, sceneLine, scatter, type G, type Rnd } from './helpers.ts';

export function decor(g: G, rnd: Rnd) {
  scatter(rnd, 8, (x, y) => { for (let k = 0; k < 4; k++) sceneOval(g, 'rgba(30,27,75,.45)', x + k * 9, y + (k % 2) * 4, 12, 9); });   // storm shadows
  scatter(rnd, 16, (x, y, r) => { const s = 8 + r() * 10; sceneShape(g, '#2e2e48', [[x - s, y], [x, y - s * 1.6], [x + s, y]]); sceneShape(g, '#45456a', [[x, y - s * 1.6], [x + s, y], [x + s * .3, y]]); });   // crags
  g.shadowColor = '#fde047'; g.shadowBlur = 8;
  scatter(rnd, 6, (x, y) => sceneLine(g, '#facc15', 2, [[x, y], [x + 6, y + 10], [x - 2, y + 12], [x + 5, y + 24]]));   // lightning scars
  scatter(rnd, 6, (x, y) => sceneShape(g, '#fef08a', [[x, y - 9], [x + 5, y], [x, y + 9], [x - 5, y]]));   // tesla crystals
  g.shadowBlur = 0;
}
