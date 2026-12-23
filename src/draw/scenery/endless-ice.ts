import { TAU } from '../../game/config.ts';
import { sceneShape, sceneOval, sceneLine, scatter, wiggle, type G, type Rnd } from './helpers.ts';

export function decor(g: G, rnd: Rnd) {
  scatter(rnd, 5, (x, y) => {                                 // frozen ponds
    const gr = g.createLinearGradient(x - 20, y - 10, x + 20, y + 10); gr.addColorStop(0, '#a5f3fc'); gr.addColorStop(1, '#38bdf8');
    g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, 22, 11, 0, 0, TAU); g.fill();
    sceneLine(g, 'rgba(255,255,255,.8)', 2, [[x - 12, y - 3], [x - 2, y - 6]]);
  });
  scatter(rnd, 12, (x, y) => sceneLine(g, 'rgba(255,255,255,.7)', 1.2, wiggle(rnd, x, y, 4, 12)));   // cracks
  scatter(rnd, 7, (x, y) => {                                 // crystal clusters
    for (const [dx, h] of [[-7, 14], [0, 22], [7, 12]]) {
      sceneShape(g, '#67e8f9', [[x + dx, y - h], [x + dx + 4, y - h / 2], [x + dx, y], [x + dx - 4, y - h / 2]]);
      sceneShape(g, '#ecfeff', [[x + dx, y - h], [x + dx + 4, y - h / 2], [x + dx, y - h / 2]]);
    }
  });
  scatter(rnd, 50, (x, y) => sceneOval(g, '#fff', x, y, 1, 1));
}
