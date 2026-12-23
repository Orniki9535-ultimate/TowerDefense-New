import { H, TAU, W } from '../../game/config.ts';
import { type G, type Rnd } from './helpers.ts';

export function decor(g: G, rnd: Rnd) {
  g.fillStyle = 'rgba(255,255,255,.65)';
  for (let i = 0; i < 16; i++) { g.beginPath(); g.ellipse(rnd() * W, rnd() * H, 10 + rnd() * 10, 4 + rnd() * 3, 0, 0, TAU); g.fill(); }
  g.fillStyle = '#fff';
  for (let i = 0; i < 60; i++) { g.beginPath(); g.arc(rnd() * W, rnd() * H, 0.6 + rnd(), 0, TAU); g.fill(); }
  g.strokeStyle = '#173d33'; g.lineWidth = 1.2;
  for (let i = 0; i < 9; i++) {                             // pines with snowy tips
    const x = rnd() * W, y = rnd() * H;
    g.fillStyle = '#7c4a2a'; g.fillRect(x - 1.5, y - 2, 3, 5);
    for (let k = 0; k < 3; k++) {
      const ty = y - 4 - k * 6, w = 9 - k * 2.5;
      g.fillStyle = '#2f7a5f'; g.beginPath(); g.moveTo(x - w, ty); g.lineTo(x, ty - 9); g.lineTo(x + w, ty); g.closePath(); g.fill(); g.stroke();
    }
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x - 2.5, y - 20); g.lineTo(x, y - 25); g.lineTo(x + 2.5, y - 20); g.fill();
  }
}
