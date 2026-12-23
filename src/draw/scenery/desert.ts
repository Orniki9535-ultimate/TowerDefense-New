import { H, TAU, W } from '../../game/config.ts';
import { type G, type Rnd } from './helpers.ts';

export function decor(g: G, rnd: Rnd) {
  g.strokeStyle = 'rgba(160,100,40,.28)'; g.lineWidth = 1.5;
  for (let i = 0; i < 45; i++) {                            // dune ripples
    const x = rnd() * W, y = rnd() * H;
    g.beginPath(); g.arc(x, y + 12, 10 + rnd() * 8, Math.PI * 1.2, Math.PI * 1.8); g.stroke();
  }
  g.fillStyle = '#b77d42';
  for (let i = 0; i < 20; i++) { g.beginPath(); g.ellipse(rnd() * W, rnd() * H, 2 + rnd() * 2.5, 1.6 + rnd() * 1.5, 0, 0, TAU); g.fill(); }
  g.strokeStyle = '#2f6b30'; g.lineWidth = 1.4;
  for (let i = 0; i < 8; i++) {                             // little cacti
    const x = rnd() * W, y = rnd() * H;
    g.fillStyle = '#5aa354';
    for (const [rx, ry, rw, rh] of [[-3, -14, 6, 17], [-8, -9, 4, 7], [4, -11, 4, 7]]) { g.beginPath(); g.roundRect(x + rx, y + ry, rw, rh, 2); g.fill(); g.stroke(); }
  }
}
