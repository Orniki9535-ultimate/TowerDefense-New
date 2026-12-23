import { TAU } from '../../game/config.ts';
import { sceneOval, scatter, type G, type Rnd } from './helpers.ts';

export function decor(g: G, rnd: Rnd) {
  g.fillStyle = 'rgba(255,255,255,.22)';                    // sun rays from the sanctum
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; g.beginPath(); g.moveTo(180, 220); g.arc(180, 220, 320, a, a + .14); g.fill(); }
  scatter(rnd, 6, (x, y) => {                                 // golden rune circles
    g.strokeStyle = 'rgba(217,119,6,.55)'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 12, 0, TAU); g.stroke();
    g.beginPath(); for (let k = 0; k < 5; k++) { const a = k * 4 / 5 * Math.PI - Math.PI / 2; g.lineTo(x + Math.cos(a) * 12, y + Math.sin(a) * 12); } g.closePath(); g.stroke();
  });
  scatter(rnd, 6, (x, y) => {                                 // marble pillars
    sceneOval(g, 'rgba(146,64,14,.2)', x, y + 2, 9, 3);
    g.fillStyle = '#fff'; g.fillRect(x - 5, y - 20, 10, 20); g.fillStyle = '#e7e5e4'; g.fillRect(x + 1, y - 20, 4, 20);
    g.fillStyle = '#fde68a'; g.fillRect(x - 7, y - 23, 14, 4);
  });
  scatter(rnd, 5, (x, y) => { for (let k = 0; k < 3; k++) sceneOval(g, 'rgba(255,255,255,.8)', x + k * 10, y - (k % 2) * 5, 10, 7); });   // clouds
  scatter(rnd, 18, (x, y) => { for (let k = 0; k < 4; k++) sceneOval(g, '#fff', x + Math.cos(k * 1.57) * 2.5, y + Math.sin(k * 1.57) * 2.5, 2, 2); sceneOval(g, '#f59e0b', x, y, 1.4, 1.4); });   // flowers
}
