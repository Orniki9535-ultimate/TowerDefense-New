import { sceneShape, sceneLine, scatter, glowDot, wiggle, type G, type Rnd } from './helpers.ts';

export function decor(g: G, rnd: Rnd) {
  scatter(rnd, 24, (x, y, r) => sceneShape(g, r() < .5 ? '#2b1410' : '#3f1d14', [[x, y], [x + 6 + r() * 6, y - 4], [x + 10, y + 5], [x + 2, y + 8]]));   // obsidian
  g.shadowColor = '#f97316'; g.shadowBlur = 10;
  scatter(rnd, 5, (x, y) => { const p = wiggle(rnd, x, y, 5, 18, 26); sceneLine(g, '#ea580c', 6, p); sceneLine(g, '#fde047', 2, p); });   // lava rivers
  scatter(rnd, 5, (x, y) => glowDot(g, x, y, 14, '#fde047', 'rgba(220,38,38,0)'));   // lava pools
  scatter(rnd, 9, (x, y) => {                                 // little flames
    for (const [c, s] of [['#f97316', 1], ['#fde047', .55]] as [string, number][]) {
      g.fillStyle = c; g.beginPath(); g.moveTo(x, y - 10 * s); g.quadraticCurveTo(x + 7 * s, y, x, y + 5 * s); g.quadraticCurveTo(x - 7 * s, y, x, y - 10 * s); g.fill();
    }
  });
  g.shadowBlur = 0;
}
