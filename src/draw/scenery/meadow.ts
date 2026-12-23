import { H, TAU, W } from '../../game/config.ts';
import { type G, type Rnd } from './helpers.ts';

export function decor(g: G, rnd: Rnd) {
  g.strokeStyle = 'rgba(40,90,30,.35)'; g.lineWidth = 1.4; g.lineCap = 'round';
  for (let i = 0; i < 140; i++) {                           // grass tufts
    const x = rnd() * W, y = rnd() * H;
    g.beginPath(); g.moveTo(x - 3, y); g.lineTo(x - 4, y - 5); g.moveTo(x, y); g.lineTo(x, y - 7); g.moveTo(x + 3, y); g.lineTo(x + 4, y - 5); g.stroke();
  }
  for (let i = 0; i < 26; i++) {                            // flowers
    const x = rnd() * W, y = rnd() * H;
    g.fillStyle = ['#fff', '#fde68a', '#f9a8d4'][i % 3];
    for (let a = 0; a < 5; a++) { g.beginPath(); g.arc(x + Math.cos(a * 1.26) * 2.4, y + Math.sin(a * 1.26) * 2.4, 1.7, 0, TAU); g.fill(); }
    g.fillStyle = '#f59e0b'; g.beginPath(); g.arc(x, y, 1.3, 0, TAU); g.fill();
  }
}
