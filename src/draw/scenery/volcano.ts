import { H, TAU, W } from '../../game/config.ts';
import { type G, type Rnd } from './helpers.ts';

export function decor(g: G, rnd: Rnd) {
  g.fillStyle = '#3b2e2c';
  for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(rnd() * W, rnd() * H, 3 + rnd() * 5, 2 + rnd() * 3, rnd() * 3, 0, TAU); g.fill(); }
  g.strokeStyle = '#f97316'; g.lineWidth = 2; g.shadowColor = '#fbbf24'; g.shadowBlur = 8;
  for (let i = 0; i < 14; i++) {                            // lava cracks
    let x = rnd() * W, y = rnd() * H; g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 4; k++) g.lineTo(x += rnd() * 22 - 11, y += rnd() * 22 - 11);
    g.stroke();
  }
  for (let i = 0; i < 4; i++) {                             // lava pools
    const x = rnd() * W, y = rnd() * H, gr = g.createRadialGradient(x, y, 1, x, y, 12);
    gr.addColorStop(0, '#fde047'); gr.addColorStop(0.6, '#f97316'); gr.addColorStop(1, 'rgba(220,38,38,0)');
    g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, 12, 8, 0, 0, TAU); g.fill();
  }
  g.shadowBlur = 0;
}
