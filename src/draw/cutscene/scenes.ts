// One scene per Mythic and Secret hero. draw(g, t, look, hero): t in seconds, DUR long. The skill name lands at HIT.
import type { Look, Point, Unit } from '../../game/types.ts';
import type { G } from './kit.ts';
import { tongue } from '../figure.ts';
import { H, TAU, W, actor, alpha, at, bars, bolt, clamp, disc, flash, focus, foe, foes, glow, inn, io, line, many, mix, out, path, poly, quake, rays, ring, rnd, seg, shade, sky, sparks, streaks, weapon } from './kit.ts';
import { unitById } from '../../game/units.ts';
import { perform } from './rig.ts';
import { splash } from './splash.ts';
export { preload } from './splash.ts';
import { SECRET_SCENES } from './secret-scenes.ts';
import { DUR, HIT, SPLASH } from './time.ts';

export type Scene = (g: G, t: number, look: Look, u: Unit) => void;
const hover = (t: number, a = 5) => Math.sin(t * 3) * a;
const stars = (g: G, n: number, t: number, c = '#ffffff', to = H) => many(n, (i, a, b, e) => alpha(g, 0.35 + 0.65 * Math.abs(Math.sin(t * 2 + i)), () => disc(g, a * W, b * to, 0.6 + e * 1.5, c)));
const ridge = (g: G, c: string, y: number, amp: number, seed: number, n = 7) => poly(g, c, [-60, H + 60], ...Array.from({ length: n + 1 }, (_, i): Point => [mix(-60, W + 60, i / n), y - rnd(i + seed) * amp]), [W + 60, H + 60]);
const feather = (g: G, x: number, y: number, s: number, r: number, c: string) => at(g, x, y, s, r, () => path(g, c, 'M0 -12C8 -6 7 6 0 14C-6 6 -6 -6 0 -12Z'));
const bat = (g: G, x: number, y: number, s: number, f: number, c: string) => at(g, x, y, s, 0, () => path(g, c, `M0 -3L3 -7L4 -3C9 ${-11 * f} 17 ${-12 * f} 23 ${-7 * f}C18 ${-4 * f} 17 ${1 * f} 15 5C12 2 9 3 7 7C5 4 2 5 0 9C-2 5 -5 4 -7 7C-9 3 -12 2 -15 5C-17 ${1 * f} -18 ${-4 * f} -23 ${-7 * f}C-17 ${-12 * f} -9 ${-11 * f} -4 -3L-3 -7Z`));
const raven = (g: G, x: number, y: number, s: number, f: number, c: string, r = 0) => at(g, x, y, s, r, () => path(g, c, `M-3 -2C4 -8 10 -7 15 -2L9 1C6 5 0 6 -14 9L-9 3ZM2 -2C-1 ${-16 * f} -9 ${-24 * f} -19 ${-26 * f}C-17 ${-15 * f} -12 -3 -5 2ZM4 -2C8 ${-14 * f} 15 ${-22 * f} 24 ${-22 * f}C20 ${-12 * f} 14 -2 8 2Z`));
const coin = (g: G, x: number, y: number, r: number, turn: number) => { const w = Math.max(0.15, Math.abs(Math.cos(turn))); g.save(); g.translate(x, y); g.scale(w, 1); disc(g, 0, 0, r, '#a65c00'); disc(g, 0, -r * 0.08, r * 0.92, '#ffc928'); disc(g, 0, 0, r * 0.62, '#ffe27a'); g.restore(); };
const flame = (g: G, x: number, y: number, h: number, t: number, i: number, c: string) => { const s = Math.sin(t * 9 + i * 1.7) * h * 0.14, w = h * 0.27; path(g, c, `M${x - w} ${y}C${x - w * 1.3} ${y - h * 0.45} ${x - s} ${y - h * 0.5} ${x + s} ${y - h}C${x + w * 0.4 + s} ${y - h * 0.55} ${x + w * 1.4} ${y - h * 0.4} ${x + w} ${y}Z`); };
const crystal = (g: G, x: number, y: number, h: number, w: number, lit = '#e0f7ff', mid = '#6cc7f2', dark = '#2275b8') => { poly(g, mid, [x - w, y], [x - w * 0.7, y - h * 0.7], [x, y - h], [x + w * 0.7, y - h * 0.7], [x + w, y]); poly(g, dark, [x + w * 0.1, y], [x, y - h], [x + w * 0.7, y - h * 0.7], [x + w, y]); poly(g, lit, [x - w * 0.6, y], [x - w * 0.45, y - h * 0.66], [x, y - h], [x - w * 0.12, y]); };
const pillar = (g: G, x: number, y: number, w: number, c: string, a = 1) => { alpha(g, a * 0.35, () => { g.fillStyle = c; g.fillRect(x - w, -60, w * 2, y + 60); }); alpha(g, a, () => { g.fillStyle = '#ffffff'; g.fillRect(x - w * 0.45, -60, w * 0.9, y + 60); }); alpha(g, a * 0.7, () => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, w * 1.6, w * 0.4, 0, 0, TAU); g.fill(); }); };
const swordDown = (g: G, x: number, y: number, s: number) => at(g, x, y, s, Math.PI, () => { poly(g, '#fff6c9', [-8, 0], [-8, -88], [0, -106], [0, 0]); poly(g, '#f2b417', [8, 0], [8, -88], [0, -106], [0, 0]); g.fillStyle = '#b36a00'; g.fillRect(-24, 0, 48, 8); g.fillStyle = '#7c1d1d'; g.fillRect(-5, 8, 10, 26); disc(g, 0, 38, 7, '#ffd84a'); });

const blaze = (g: G, x: number, y: number, h: number, t: number, i: number, on = 7) => { if (on & 1) flame(g, x, y, h, t, i, '#120a22'); if (on & 2) flame(g, x, y, h * 0.78, t, i + 0.4, '#a855f7'); if (on & 4) flame(g, x, y, h * 0.46, t, i + 0.8, '#e2b8ff'); };   // black fire
const hitOf = (t: number, h: number, d: number) => t > h ? 1 - seg(t, h, h + d) : 0;

export const SCENES: Record<string, Scene> = {
  // ---- Secret
  // ---- Mythic
  // He wakes over his planted sword, leaps, and cuts the moon in two; black fire pours out of the wound.
  'abyss-knight'(g, t, l) {
    const C = '#a855f7', mx = 180, my = 158, mr = 96, wake = out(seg(t, 0.55, 1)), jump = out(seg(t, 1.68, 1.95)), fall = inn(seg(t, HIT + 0.06, 2.45)), k = seg(t, HIT, DUR), land = seg(t, 2.45, DUR), cutA = 0.62;
    sky(g, '#0d0620', '#2c1259', '#6d35b0'); quake(g, t, Math.max(hitOf(t, HIT, 0.35), hitOf(t, 2.45, 0.5) * 1.2, wake * +(t < 1) * 0.25));
    many(40, (i, a, b, e) => alpha(g, 0.3 + 0.5 * Math.abs(Math.sin(t * 2 + i)), () => disc(g, a * W, b * 260, 0.6 + e, '#ead9ff')));
    // the moon, in one piece or two
    glow(g, mx, my, 210, '#c084fc', 0.8); const d = out(seg(t, HIT + 0.04, HIT + 0.9)) * 24;
    for (const e of k ? [-1, 1] : [0]) at(g, mx, my, 1, cutA, () => {
      if (e) { g.translate(e * d * 0.9, e * d * 0.55); g.beginPath(); g.rect(-220, e < 0 ? -220 : 0, 440, 220); g.clip(); }
      disc(g, 0, 0, mr, '#ecdcff'); disc(g, 12, 10, mr - 12, '#dcc3fb'); for (const [x, y, r] of [[-34, -30, 17], [30, -44, 10], [38, 26, 20], [-20, 40, 12], [-56, 14, 8]]) disc(g, x, y, r, '#c4a3ee'); if (e) { g.fillStyle = '#7c3aed'; g.fillRect(-mr, e < 0 ? -4 : 0, mr * 2, 4); }
    });
    if (k) many(26, (i, a, b, e) => { const q = seg(t, HIT + 0.06 + a * 0.45, HIT + 0.75 + a * 0.45); if (!q || q === 1) return; const u = (b - 0.5) * 2 * mr, x = mx + Math.cos(cutA) * u, y = my + Math.sin(cutA) * u; g.save(); g.translate(x + Math.sin(i) * 14 * q, y + inn(q) * 260 + q * 20); tongue(g, C, 0, 0, 8 + e * 9, 46 + e * 46, Math.sin(t * 9 + i) * 7); g.restore(); });
    // drifting cloud and broken pillars
    for (const [x, y, s, v] of [[60, 214, 1.1, 10], [300, 238, 1.3, -8], [170, 262, 1, 14]]) alpha(g, 0.4, () => { for (const [a, b, r] of [[-60, 6, 22], [-22, -6, 32], [22, 0, 27], [60, 9, 18]]) disc(g, x + t * v + a * s, y + b * s, r * s, '#4a2387'); });
    for (const [x, w, y, e] of [[-6, 46, 96, 1], [58, 26, 214, 1], [366, 48, 74, -1], [306, 26, 190, -1]]) { poly(g, '#170a35', [x - w / 2, 390], [x - w / 2, y + 16], [x - w / 6, y + (e > 0 ? 0 : 22)], [x + w / 6, y + 14], [x + w / 2, y + (e > 0 ? 26 : 0)], [x + w / 2, 390]); poly(g, '#3a1c70', [x + e * w * 0.22, 390], [x + e * w * 0.22, y + 24], [x + e * w * 0.42, y + 22], [x + e * w * 0.42, 390]); for (const n of [0.3, 0.62]) line(g, '#0d0620', 3, [x - w / 2, mix(y, 390, n)], [x + w / 2, mix(y, 390, n)]); }
    path(g, '#1c0d3d', 'M-20 366Q60 344 130 356T250 354T380 362V460H-20Z');
    const fire = wake * (1 - jump) + (t > 2.45 ? out(land * 2.5) * 1.5 : 0); if (fire > 0.02) for (const on of [1, 2, 4]) many(9, i => blaze(g, i * 45, 394, (100 + rnd(i) * 80) * fire, t, i, on));
    // enemies close in, then burn where they stand
    for (const [i, x] of [34, 86, 274, 326].entries()) { const near = out(seg(t, 0.75, 1.2)), side = x < 180 ? -1 : 1, burn = seg(t, 2.35 + i * 0.04, 3.1); if (near && burn < 1) { alpha(g, 1 - burn ** 3, () => foe(g, i, x + side * (1 - near) * 120, 330 + (burn ? 0 : Math.sin(t * 7 + i) * 3), 1.7, '#0b0418', burn ? '#ffffff' : '#ff6ad5')); } if (burn) for (const o of [-13, 13, 0]) blaze(g, x + o, 386, (o ? 110 : 170) * Math.sin(Math.min(1, burn * 1.5 + 0.1) * Math.PI * 0.75), t, i + o); }
    // the knight
    const x = 180, y = t < HIT + 0.06 ? mix(256, 176, jump) : mix(176, 250, fall), s = mix(3.5, 3.1, jump) + fall * 0.5;
    if (wake && t < 1.68) for (let i = 0; i < 9; i++) blaze(g, x - 84 + i * 21, y + 122, wake * (110 + (4 - Math.abs(i - 4)) * 30), t, i);
    if (jump && t < 1.98) for (let i = 1; i < 4; i++) alpha(g, 0.3 - i * 0.07, () => shade(g, l, '#a855f7', x, y + i * 30 * (1 - seg(t, 1.9, 1.98)), s));
    if (!(t > HIT - 0.02 && t < HIT + 0.07)) actor(g, l, x, y, s);
    path(g, '#150932', 'M-20 366Q70 358 150 364T280 362T380 366V470H-20Z');   // the near ground hides the buried blade and the roots of the fire
    const dig = 1 - seg(t, 0.8, 0.95); if (dig) alpha(g, dig, () => poly(g, '#3a1c70', [148, 368], [156, 354], [170, 360], [184, 349], [202, 359], [216, 368]));
    if (t > 0.45 && t < 0.95) { const q = seg(t, 0.45, 0.95); ring(g, 180, 358, out(q) * 230, 9 * (1 - q), '#d8b4fe', 0.25); sparks(g, 180, 350, q, '#e9d5ff', 22, 170); }
    many(26, (i, a, b, e) => { const q = (t * (0.35 + b * 0.4) + a) % 1; alpha(g, (1 - q) * (0.3 + wake * 0.7), () => at(g, e * W + Math.sin(t * 2 + i) * 14, 390 - q * 380, 1, t * 3 + i, () => poly(g, i % 3 ? C : '#f0d9ff', [-2.6, 0], [0, -4], [2.6, 0], [0, 4]))); });
   
    // the cut: one black frame, one line, then a crescent as big as the sky
    if (t > HIT - 0.02 && t < HIT + 0.07) { flash(g, 1, '#0b0418'); at(g, mx, my, 1, cutA, () => { poly(g, C, [-420, 0], [0, -9], [420, 0], [0, 9]); poly(g, '#ffffff', [-420, 0], [0, -4], [420, 0], [0, 4]); }); actor(g, l, 180, 178, 3.1); }
    if (t >= HIT + 0.07 && t < 2.75) { const q = seg(t, HIT + 0.07, 2.75); alpha(g, 1 - q, () => at(g, mx, my + 30 + q * 40, 1 + q * 0.35, cutA + 0.2, () => { path(g, '#120a22', 'M-205 -40C-120 130 120 130 205 -40C130 70 -130 70 -205 -40Z'); path(g, C, 'M-200 -36C-112 118 112 118 200 -36C124 74 -124 74 -200 -36Z'); path(g, '#f7ecff', 'M-196 -32C-104 104 104 104 196 -32C112 88 -112 88 -196 -32Z'); })); }
    if (land > 0) { const q = seg(t, 2.45, 3.05); if (q < 1) { ring(g, 180, 356, out(q) * 320, 14 * (1 - q), '#f0d9ff', 0.28); many(16, i => { const m = i * TAU / 16, r = out(q) * 230; tongue(g, C, 180 + Math.cos(m) * r, 360 + Math.sin(m) * r * 0.28, 11, 64 * (1 - q), Math.cos(m) * 12); }); } }
    flash(g, hitOf(t, 2.45, 0.22) * 0.45, '#e9d5ff');
  },
  'fortune-teller'(g, t, l) {
    const flip = (i: number) => seg(t, 1.0 + i * 0.22, 1.35 + i * 0.22), k = seg(t, HIT, DUR);
    sky(g, '#3b0a63', '#7e22a8', '#e2649c'); many(9, i => poly(g, i % 2 ? '#5b1488' : '#8b2fbd', [180, -40], [i * 60 - 90, 210], [i * 60 - 30, 210])); many(9, i => disc(g, i * 45, 208, 23, i % 2 ? '#ffc928' : '#8b2fbd'));
    actor(g, l, 180, 212 + hover(t, 3), 3.7, { bare: true }); path(g, '#4a0f2e', 'M-20 330Q180 292 380 330V470H-20Z'); path(g, '#ffc928', 'M-20 330Q180 292 380 330V338Q180 300 -20 338Z');
    glow(g, 180, 306, 100 + k * 160, '#ffe27a', 0.9); disc(g, 180, 306, 41, '#f7a8e0'); disc(g, 180, 306, 36, '#ffd9f3'); disc(g, 167, 292, 11, '#ffffff'); at(g, 180, 306, 1, t * 2, () => rays(g, 0, 0, 6, '#ffb400', 0, 0.8, 27, 0.6));
    many(3, i => {
      const q = flip(i), rise = out(seg(t, 0.7 + i * 0.12, 1.1 + i * 0.12)), x = 78 + i * 102, y = mix(480, 118 + (i % 2 ? -16 : 0), rise) + hover(t + i, 3) - k * 230, w = Math.abs(Math.cos(q * Math.PI)); if (!rise) return;
      g.save(); g.translate(x, y); g.rotate((i - 1) * 0.13); g.scale(w, 1); g.fillStyle = '#ffc928'; g.beginPath(); g.roundRect(-37, -56, 74, 112, 9); g.fill(); g.fillStyle = q < 0.5 ? '#4c1d7a' : '#fffaf0'; g.beginPath(); g.roundRect(-32, -51, 64, 102, 6); g.fill();
      if (q < 0.5) rays(g, 0, 0, 8, '#ffc928', 0, 1, 24, 0.5); else if (i === 0) { rays(g, 0, 0, 10, '#f59e0b', 0, 1, 27, 0.5); disc(g, 0, 0, 15, '#ffc928'); } else if (i === 1) { poly(g, '#d97706', [-23, 17], [-26, -17], [-11, 0], [0, -25], [11, 0], [26, -17], [23, 17]); g.fillStyle = '#ffc928'; g.fillRect(-23, 13, 46, 8); } else coin(g, 0, 0, 23, 0);
      g.restore();
    });
    if (t > HIT - 0.15) many(54, (i, a, b, e) => { const y = ((t - HIT + 0.15) * (330 + e * 260) - b * 420); if (y > -20) coin(g, a * W, y % 470, 6 + e * 9, t * 7 + i); });
    flash(g, +(t > HIT) * (1 - seg(t, HIT, HIT + 0.3)) * 0.7, '#ffe99a');
  },
  'glacier-lancer'(g, t, l) {
    const leap = out(seg(t, 0.35, 1)), hit = (i: number) => inn(seg(t, 1.9 + i * 0.12, HIT + i * 0.12));
    sky(g, '#0d4f8b', '#49a6dc', '#d8f3ff'); disc(g, 290, 84, 34, '#ffffff'); glow(g, 290, 84, 120, '#ffffff', 0.7); quake(g, t, t > HIT ? 1 - seg(t, HIT, HIT + 0.6) : 0);
    for (const [x, h, c, s] of [[60, 210, '#7cc4ea', '#b9e4f8'], [300, 180, '#7cc4ea', '#b9e4f8'], [180, 150, '#4f9fd0', '#e8f9ff'], [-10, 130, '#4f9fd0', '#e8f9ff'], [360, 120, '#4f9fd0', '#e8f9ff']] as const) { poly(g, c, [x - 120, 370], [x, 370 - h], [x + 120, 370]); poly(g, s, [x - 46, 370 - h * 0.62], [x, 370 - h], [x + 14, 370 - h * 0.8], [x + 2, 370 - h * 0.66], [x - 20, 370 - h * 0.72]); }
    path(g, '#eefaff', 'M-20 350Q100 326 190 350T380 344V470H-20Z');
    if (t < 1.85) { if (leap > 0.02 && t < 1.2) many(8, i => line(g, 'rgba(255,255,255,.7)', 3, [130 + i * 14, 350], [130 + i * 14, mix(350, 250, leap)])); actor(g, l, 180, mix(290, 178, leap), 3.4, { swing: mix(0, 0.9, seg(t, 0.9, 1.3)), rot: -0.12 * leap }); }
   
    if (t >= 1.85) {
      actor(g, l, 180, 110, 2.1, { bare: true, rot: -0.2 });
      many(3, i => {
        const x = 64 + i * 116, q = hit(i), z = seg(t, HIT + i * 0.12, HIT + 0.3 + i * 0.12); foe(g, i + 1, x, 312, 2, z ? '#2b7db5' : '#0b2c4a', z ? '#ffffff' : '#ffce5e');
        if (q < 1) { line(g, 'rgba(255,255,255,.8)', 5, [mix(180, x, q * 0.6), mix(110, 250, q * 0.6)], [mix(180, x, q), mix(110, 280, q)]); at(g, mix(180, x, q), mix(110, 280, q), 1, Math.PI + (i - 1) * -0.5, () => crystal(g, 0, 0, 110, 15)); }
        else { for (const [dx, h, w] of [[-34, 74, 13], [32, 88, 14], [-14, 120, 16], [14, 104, 14]]) crystal(g, x + dx, 358, h * out(z), w); sparks(g, x, 290, seg(t, HIT + i * 0.12, HIT + 0.9 + i * 0.12), '#ffffff', 18, 130, i * 50); }
      });
    }
    many(30, (i, a, b, e) => disc(g, (a * W + t * 60 * e) % W, (b * H + t * (60 + e * 90)) % H, 1 + e * 2, '#ffffff')); flash(g, +(t > HIT) * (1 - seg(t, HIT, HIT + 0.25)) * 0.6);
  },
  'high-priestess'(g, t, l) {
    const k = seg(t, HIT, DUR), on = io(seg(t, 0.2, 1)); sky(g, '#e9a94c', '#fbe3a4', '#fffaf0');
    at(g, 180, 142, 1, t * 0.12, () => { disc(g, 0, 0, 132, '#b7791f'); many(12, i => at(g, 0, 0, 1, i * TAU / 12, () => { path(g, ['#f472b6', '#60a5fa', '#fde047', '#a78bfa'][i % 4], 'M0 -34C22 -58 24 -96 0 -122C-24 -96 -22 -58 0 -34Z'); disc(g, 31, -108, 8, '#fff6d6'); })); disc(g, 0, 0, 32, '#fff6d6'); ring(g, 0, 0, 132, 7, '#fff0b8'); });
    for (const x of [-6, 366]) { g.fillStyle = '#d6953a'; g.fillRect(x - 26, -20, 52, 480); g.fillStyle = '#fff0c8'; g.fillRect(x - 26, -20, 16, 480); } rays(g, 180, 142, 14, '#ffffff', -t * 0.12, 0.25 + on * 0.3);
    path(g, '#fff6dc', 'M-20 366H380V470H-20Z'); path(g, '#e8b75c', 'M-20 366H380V374H-20Z');
    if (k > 0) { many(5, i => { const x = 28 + i * 76, q = out(seg(t, HIT + i * 0.05, HIT + 0.2 + i * 0.05)); foe(g, i, x, 344, 1.5, '#8a5a17', null); pillar(g, x, 366, 25 * q * (1 - 0.5 * k), '#ffe27a', 0.95); }); }
    glow(g, 180, 200, 150 + k * 100, '#ffffff', 0.8); for (const d of [0, 1, 2]) ring(g, 180, 178 - d * 5, 70 + d * 17 + Math.sin(t * 3 + d) * 5, 3, '#f0b429', 0.98); actor(g, l, 180, mix(262, 214, on) + hover(t), 3.6, { swing: -0.1 * on });
   
    many(20, (i, a, b, e) => feather(g, a * W + Math.sin(t * 2 + i) * 16, (b * H + t * (50 + e * 50)) % (H + 30) - 15, 0.5 + e * 0.6, Math.sin(t * 2 + i) * 0.9, '#ffffff')); flash(g, +(t > HIT) * (1 - seg(t, HIT, HIT + 0.35)) * 0.9);
  },
  'meteor-warlock'(g, t, l) {
    const come = inn(seg(t, 0.7, HIT)), k = seg(t, HIT, DUR), mx = mix(300, 188, come), my = mix(-20, 268, come), r = mix(20, 104, come);
    sky(g, '#2a0a12', '#a02116', '#ff8a2b'); quake(g, t, t > HIT ? 1 - seg(t, HIT, HIT + 0.9) : come * 0.4);
    path(g, '#4a0f14', 'M-20 380L70 210L96 222L118 204L240 380Z'); path(g, '#ff6a1f', 'M70 210L96 222L118 204L110 240L100 292L92 246L82 262Z'); ridge(g, '#2c080f', 366, 34, 31); many(24, (i, a, b, e) => disc(g, a * W + Math.sin(t * 3 + i) * 10, H - ((b * H + t * (70 + e * 90)) % H), 1 + e * 2.4, '#ffc14a'));
    if (t < 1.85) { glow(g, 200, 130, 110 * seg(t, 0.2, 0.8), '#ff6a1f', 0.9); actor(g, l, 138, 262, 3.4, { swing: mix(0.5, -0.2, out(seg(t, 0.1, 0.5))) }); }
   
    if (t > 1.6 && t < HIT + 0.1) foes(g, t, 362, '#1d0409', '#ffd34d');
    if (t > 0.6 && !k) { for (const [w, c] of [[1.25, '#ff5a1f'], [0.95, '#ffb02e'], [0.55, '#fff0a8']] as const) poly(g, c, [mx - r * w, my], [mx + r * w * 0.7, my + r * w * 0.6], [mx + 190 + r, my - 380 - r]); disc(g, mx, my, r, '#5b2319'); path(g, '#8a3a22', `M${mx - r} ${my}A${r} ${r} 0 0 1 ${mx + r * 0.7} ${my - r * 0.7}Q${mx - r * 0.2} ${my - r * 0.4} ${mx - r} ${my}Z`); for (const [x, y, s] of [[-0.35, 0.3, 0.2], [0.3, -0.1, 0.26], [0.1, 0.55, 0.15]] as const) disc(g, mx + x * r, my + y * r, r * s, '#ff8a2b'); }
    if (k > 0) {
      glow(g, 188, 340, 340 * out(seg(t, HIT, HIT + 0.3)), '#ffb02e', 1 - k * 0.4); many(15, (i, a) => { const m = Math.PI + i * Math.PI / 14, d = out(k) * (120 + a * 150); disc(g, 188 + Math.cos(m) * d, 350 + Math.sin(m) * d * 0.9, 44 * (1 - k * 0.35), i % 2 ? '#ff5a1f' : '#ff9a2e'); }); many(9, (i, a) => { const m = Math.PI + i * Math.PI / 8, d = out(k) * 110; disc(g, 188 + Math.cos(m) * d, 350 + Math.sin(m) * d, 36, '#fff0a8'); });
      many(5, (i, a) => { const q = ((t - HIT) * 1.5 + a) % 1, x = mix(330 + i * 40, i * 74, q), y = mix(-60, 330, q); line(g, '#ffb02e', 9, [x, y], [x + 34, y - 64]); disc(g, x, y, 11, '#5b2319'); }); sparks(g, 188, 330, k, '#5b2319', 30, 340, 9);
    }
    flash(g, +(t > HIT) * (1 - seg(t, HIT, HIT + 0.35)) * 0.9, '#fff0c2');
  },
  'sand-warden'(g, t, l) {
    const slam = inn(seg(t, 1.75, 1.95)), up = (i: number) => out(seg(t, HIT - 0.15 + i * 0.11, HIT + 0.35 + i * 0.11));
    sky(g, '#e8792d', '#f9b95a', '#ffe6ad'); disc(g, 92, 104, 46, '#fff6d8'); glow(g, 92, 104, 150, '#fff6d8', 0.7); quake(g, t, t > 1.95 ? 1 - seg(t, 2, 2.9) : 0);
    poly(g, '#d98a45', [180, 296], [262, 176], [344, 296]); poly(g, '#b96a30', [262, 176], [344, 296], [282, 296]); path(g, '#dc9550', 'M-20 300Q90 246 200 288T380 268V470H-20Z'); path(g, '#efb56f', 'M-20 344Q120 296 230 336T380 322V470H-20Z');
    many(26, (i, a, b, e) => alpha(g, 0.5, () => { g.fillStyle = '#ffe9bd'; g.fillRect((a * W + t * (140 + e * 160)) % (W + 60) - 30, 150 + b * 280, 14 + e * 22, 2); }));
    if (t < HIT - 0.1) actor(g, l, 180, 252 + slam * 8, 3.8, { swing: mix(out(seg(t, 0.2, 0.9)) * -0.5, 0.2, slam), rot: slam * 0.05 });
   
    if (slam === 1) for (const d of [0, 0.14]) { const q = seg(t, 1.95 + d, 2.6 + d); if (q < 1) ring(g, 180, 350, out(q) * 260, 14 * (1 - q), '#fff0c8', 0.3); }
    if (t > HIT - 0.15) {
      many(4, i => foe(g, i, 50 + i * 88, 178 + (i % 2) * 10 + Math.sin(t * 14 + i) * 3, 1.7, '#5a2c12', '#ff5a3c'));
      [2, 0, 1].forEach((n, z) => { const i = [0, 2, 1][z], x = 62 + i * 118, w = i === 1 ? 66 : 58, h = (i === 1 ? 168 : 134) * up(z), y = 372; g.save(); g.beginPath(); g.rect(-20, -20, 400, y + 20); g.clip(); const top = y - h;
        g.fillStyle = '#c98544'; g.fillRect(x - w, top, w * 2, 200); g.fillStyle = '#f0bd7b'; g.fillRect(x - w, top, w * 0.55, 200); g.fillStyle = '#9c5d2a'; g.fillRect(x + w * 0.6, top, w * 0.4, 200); for (const d of [-1, -0.33, 0.34]) { g.fillStyle = d < 0 ? '#f0bd7b' : '#b87436'; g.fillRect(x + d * w, top - 18, w * 0.44, 20); } for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { g.strokeStyle = 'rgba(110,60,22,.5)'; g.lineWidth = 2; g.strokeRect(x - w + (c - (r % 2) * 0.5) * w * 0.55, top + 6 + r * 27, w * 0.55, 27); } disc(g, x, top + 52, 17, '#7a4117'); disc(g, x, top + 52, 11, '#ffd98a'); g.restore();
        many(9, (j, a, b) => disc(g, x + (a - 0.5) * w * 2.3, y - b * 16 - (1 - up(z)) * 20, 12 + b * 11, '#f3c88c')); });
      path(g, '#efb56f', 'M-20 368Q180 350 380 368V470H-20Z'); actor(g, l, 180, 326, 1.9, { swing: 0.1 });
    }
    flash(g, +(t > HIT) * (1 - seg(t, HIT, HIT + 0.2)) * 0.35, '#fff0c8');
  },
  'songstress'(g, t, l) {
    const k = seg(t, HIT, DUR), a0 = io(seg(t, 0.1, 1)); sky(g, '#04233f', '#0a5a70', '#2aa198'); stars(g, 60, t);
    ['#86efac', '#5eead4', '#a5f3fc', '#f0abfc'].forEach((c, n) => alpha(g, (0.28 + 0.12 * n % 0.3) * a0 + k * 0.25, () => { const v = g.createLinearGradient(0, 20, 0, 270); v.addColorStop(0, c + '00'); v.addColorStop(0.65, c); v.addColorStop(1, c + '00'); g.fillStyle = v; g.beginPath(); for (let x = -20; x <= 380; x += 10) g.lineTo(x, 60 + n * 14 + Math.sin(x / 48 + t * 1.3 + n * 1.4) * 26); for (let x = 380; x >= -20; x -= 10) g.lineTo(x, 226 + n * 16 + Math.sin(x / 48 + t * 1.3 + n * 1.4) * 30); g.fill(); }));
    path(g, '#063246', 'M-20 330Q180 296 380 330V470H-20Z'); path(g, '#d7fbff', 'M-20 330Q180 296 380 330V336Q180 303 -20 336Z');
    if (k > 0) many(4, i => { const x = [40, 106, 254, 320][i], q = out(seg(t, HIT + i * 0.06, HIT + 0.3 + i * 0.06)); glow(g, x, 300, 62 * q, '#86efac', 0.9); actor(g, SQUAD[i], x, 306 - Math.abs(Math.sin(t * 9 + i)) * 12 * q, 1.5, { swing: Math.sin(t * 16 + i) * 0.8 }); });
    glow(g, 180, 200, 150 + 30 * Math.sin(t * 4), '#a5f3fc', 0.6); actor(g, l, 180, 214 + hover(t), 3.6, { flap: 1 + Math.sin(t * 4) * 0.13, swing: Math.sin(t * 6) * 0.06 });
   
    if (t > 0.35) { const s = out(seg(t, 0.35, 1.1)); for (let n = 0; n < 5; n++) { g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.6; g.beginPath(); for (let x = 0; x <= W * s; x += 8) g.lineTo(x, 96 + n * 9 + Math.sin(x / 55 - t * 3) * 20); g.stroke(); } many(8, (i, a) => { const x = (i * 52 + t * 90) % (W + 40) - 20; if (x > W * s) return; const y = 98 + (i % 5) * 9 + Math.sin(x / 55 - t * 3) * 20; g.fillStyle = ['#fde047', '#ffffff', '#f9a8d4'][i % 3]; g.beginPath(); g.ellipse(x, y, 8, 6, -0.4, 0, TAU); g.fill(); line(g, g.fillStyle, 3, [x + 7, y], [x + 7, y - 28], ...(i % 2 ? [[x + 17, y - 20]] as Point[] : [])); }); }
    for (const d of [0, 0.25, 0.5]) { const q = seg(t, HIT + d, HIT + 0.9 + d); if (q > 0 && q < 1) ring(g, 180, 230, out(q) * 260, 9 * (1 - q), '#eafff5', 0.7); }
    flash(g, +(t > HIT) * (1 - seg(t, HIT, HIT + 0.35)) * 0.55, '#d7fff0');
  },
  'spirit-medium'(g, t, l) {
    const k = seg(t, HIT, DUR); sky(g, '#0c1230', '#2c2f6b', '#c2603f'); stars(g, 36, t, '#ffffff', 220); disc(g, 78, 82, 30, '#ffe9c2');
    ridge(g, '#1a1c48', 300, 60, 60); path(g, '#c23a22', 'M58 116Q180 134 302 116L308 140Q180 156 52 140Z'); path(g, '#8f2416', 'M66 168H294V184H66Z'); for (const x of [92, 250]) { g.fillStyle = '#c23a22'; g.fillRect(x, 140, 18, 236); g.fillStyle = '#8f2416'; g.fillRect(x + 11, 140, 7, 236); } path(g, '#12143a', 'M-20 350Q180 330 380 350V470H-20Z');
    many(11, (i, a, b) => { const on = out(seg(t, 0.15 + i * 0.07, 0.4 + i * 0.07)), side = i % 2 ? 1 : -1, z = 0.6 + (i >> 1) * 0.22, x = 180 + side * (52 + (i >> 1) * 29), y = 338 - (i >> 1) * 5 + Math.sin(t * 3 + i) * 4; if (!on) return; glow(g, x, y, 34 * z * on, '#ff9a4a', 0.9); g.fillStyle = '#ffb45e'; g.beginPath(); g.roundRect(x - 8 * z, y - 11 * z, 16 * z, 22 * z, 6 * z); g.fill(); g.fillStyle = '#5a1a12'; g.fillRect(x - 6 * z, y - 13 * z, 12 * z, 3 * z); g.fillRect(x - 6 * z, y + 10 * z, 12 * z, 3 * z); });
    const spirit = (x: number, y: number, s: number, c: string, f: number) => { glow(g, x, y, 46 * s, c, 0.7); at(g, x, y, s, 0, () => { path(g, '#fffaf0', `M-15 4C-17 -22 17 -22 15 4C15 14 24 ${18 + f * 4} 30 ${14 - f * 5}C24 28 -2 26 -10 18C-14 14 -15 10 -15 4Z`); for (const d of [-5, 5]) disc(g, d, -4, 2.3, '#3b1d4d'); g.strokeStyle = '#3b1d4d'; g.lineWidth = 1.6; g.beginPath(); g.arc(0, 1, 3, 0.2, 2.9); g.stroke(); for (const d of [-10, 10]) disc(g, d, 1, 2.4, '#ffb3a0'); }); };
    actor(g, l, 180, 246 + hover(t, 4), 3.5, { swing: Math.sin(t * 2.5) * 0.18 }); if (t < 2) many(2, i => spirit(180 + Math.cos(t * 2 + i * Math.PI) * 126, 232 + Math.sin(t * 2 + i * Math.PI) * 44, 0.9 * seg(t, 0.3, 0.8), '#ffb45e', Math.sin(t * 8)));
   
    if (t > 1.95) many(13, (i, a, b, e) => { const q = seg(t, 1.95 + i * 0.05, 3.25 + i * 0.05), x = mix(-90, W + 110, q), y = 130 + (i % 5) * 52 + Math.sin(q * 9 + i) * 28; spirit(x, y, 1 + e * 0.9, ['#ffb45e', '#9ae6ff', '#ffa8cf'][i % 3], Math.sin(t * 12 + i)); });
    flash(g, +(t > HIT) * (1 - seg(t, HIT, HIT + 0.3)) * 0.4, '#ffe3bd');
  },
  'star-sage'(g, t, l) {
    const k = seg(t, HIT, DUR), P: Point[] = [[52, 118], [112, 66], [172, 104], [236, 58], [306, 96], [270, 168], [172, 104]], n = seg(t, 0.35, 1.3) * 6;
    sky(g, '#1b0638', '#6b1680', '#e0559b'); at(g, 180, 170, 1, t * 0.08, () => { for (const [r, c] of [[230, '#8b2fb0'], [165, '#b13fb8'], [100, '#d863bd']] as const) alpha(g, 0.28, () => { g.fillStyle = c; g.beginPath(); g.ellipse(0, 0, r, r * 0.38, 0.5, 0, TAU); g.fill(); }); many(90, (i, a, b, e) => disc(g, (a - 0.5) * 640, (b - 0.5) * 640, 0.7 + e * 1.7, i % 6 ? '#ffffff' : '#fde047')); });
    const star = (x: number, y: number, r: number, rot = 0, c = '#fff3a6') => poly(g, c, ...Array.from({ length: 10 }, (_, i) => { const m = rot + i * TAU / 10 - Math.PI / 2, q = i % 2 ? r * 0.45 : r; return [x + Math.cos(m) * q, y + Math.sin(m) * q] as Point; }));
    path(g, '#240a3d', 'M-20 360Q180 322 380 360V470H-20Z'); if (t > 1.9) foes(g, k ? 0 : t, 352, '#150426', k ? null : '#fde047', 5, 1.6);
    actor(g, l, 180, 258 + hover(t, 3) - k * 10, 3.5, { swing: mix(Math.sin(t * 4) * 0.25, -0.25, seg(t, 1.7, HIT)) });
    alpha(g, 1 - seg(t, HIT, HIT + 0.3), () => { for (let i = 0; i < 6; i++) { const q = clamp(n - i); if (q) line(g, '#ffe9ff', 2.4, P[i], [mix(P[i][0], P[i + 1][0], q), mix(P[i][1], P[i + 1][1], q)]); } P.slice(0, 6).forEach(([x, y], i) => { const q = clamp(n - i + 0.6); glow(g, x, y, 34 * q, '#fde047', 0.8); star(x, y, 11 * q, t); }); });
   
    if (t > HIT - 0.1) many(20, (i, a, b, e) => { const q = ((t - HIT + 0.1) * (1.4 + e * 0.6) - b * 0.7); if (q < 0) return; const u = q % 1, x = mix(a * W + 130, a * W - 30, u), y = mix(-60, 372, u); alpha(g, 0.75, () => poly(g, i % 3 ? '#ffd3f4' : '#fff3a6', [x - 6, y], [x + 6, y], [x + 62, y - 165])); star(x, y, 9 + e * 8, t * 6 + i); if (u > 0.86) ring(g, x, 366, (u - 0.86) * 230, 4, '#ffffff', 0.35); });
    flash(g, +(t > HIT) * (1 - seg(t, HIT, HIT + 0.3)) * 0.7, '#ffe3fb');
  },
  'vampire-lord'(g, t, l) {
    const swarm = seg(t, 1.9, DUR); sky(g, '#0f0418', '#4a0e34', '#b3173b'); disc(g, 238, 118, 74, '#ffd9d0'); glow(g, 238, 118, 170, '#ff5a6a', 0.7); disc(g, 214, 100, 11, '#f2b3ad'); disc(g, 262, 144, 15, '#f2b3ad');
    path(g, '#1a0720', 'M-20 380V250H20V200L36 168L52 200V232H76V150L94 108L112 150V232H140V210L152 186L164 210V290H230L380 330V470H-20Z'); for (const [x, y] of [[36, 214], [94, 168], [94, 200], [152, 226]]) { g.fillStyle = '#ffb02e'; g.beginPath(); g.roundRect(x - 4, y, 8, 15, 4); g.fill(); } ridge(g, '#120416', 362, 18, 80);
    many(18, (i, a, b, e) => bat(g, (a * W + t * (50 + e * 60)) % (W + 60) - 30, 50 + b * 220 + Math.sin(t * 5 + i) * 12, 0.4 + e * 0.5, Math.sin(t * 18 + i), '#1a0720'));
    actor(g, l, 180, mix(340, 238, out(seg(t, 0.3, 0.95))) + hover(t), 3.8, { flap: mix(0.35, 1.25, out(seg(t, 0.7, 1.1))) + Math.sin(t * 6) * 0.07 });
   
    if (swarm > 0) { foes(g, 0, 366, '#0b020e', t < HIT ? '#ffd0d0' : null, 5, 1.6); many(30, (i, a, b, e) => { const q = clamp((t - 1.9 - b * 0.55) / 0.8); if (!q || q === 1) return; const m = a * TAU, d = inn(q) * 330; bat(g, 180 + Math.cos(m) * d, 210 + Math.sin(m) * d, 0.5 + inn(q) * 5.5, Math.sin(t * 22 + i), i % 4 ? '#12041a' : '#c4143a'); }); for (const d of [-1, 0, 1]) { const q = seg(t, HIT + (d + 1) * 0.1, HIT + 0.25 + (d + 1) * 0.1); if (q > 0) alpha(g, 1 - seg(t, HIT + 0.45, DUR - 0.1), () => { line(g, '#ff2e4d', 9, [70 + d * 40 + 60, 215], [mix(130 + d * 40, 200 + d * 60, q), mix(215, 330, q)]); line(g, '#ffffff', 3, [130 + d * 40, 215], [mix(130 + d * 40, 200 + d * 60, q), mix(215, 330, q)]); }); } }
    flash(g, +(t > HIT) * (1 - seg(t, HIT, HIT + 0.25)) * 0.5, '#ff8a9a');
  },
  'voltstep'(g, t, l) {
    const X = [44, 298, 92, 316, 62, 270], Y = [130, 158, 206, 240, 288, 318], n = seg(t, 1.6, HIT - 0.05) * 6, k = seg(t, HIT, DUR);
    sky(g, '#081230', '#1c3a86', '#5b8fe0'); [[0, 150, 56], [54, 106, 46], [98, 176, 60], [236, 134, 50], [284, 92, 48], [328, 164, 60]].forEach(([x, y, w], i) => { g.fillStyle = '#0c1a48'; g.fillRect(x, y, w, 300); for (let r = 0; r < 7; r++) for (let c = 0; c < 3; c++) if (rnd(i * 40 + r * 3 + c) > 0.45) { g.fillStyle = '#ffe27a'; g.fillRect(x + 8 + c * 14, y + 12 + r * 22, 6, 9); } }); path(g, '#060d28', 'M-20 346H380V470H-20Z'); path(g, '#4f7fd6', 'M-20 346H380V350H-20Z');
    many(46, (i, a, b, e) => { const y = (b * H + t * (620 + e * 260)) % (H + 40) - 20, x = a * (W + 80) - y * 0.12; line(g, 'rgba(200,222,255,.45)', 1.3, [x, y], [x - 4, y + 22]); }); quake(g, t, k ? 1 - seg(t, HIT, HIT + 0.6) : 0);
    if (t < 0.85) { alpha(g, 0.16, () => { g.save(); g.translate(0, 742); g.scale(1, -1); actor(g, l, 180, 266, 3.7); g.restore(); }); actor(g, l, 180, 266, 3.7, { swing: mix(1.7, 1.2, seg(t, 0, 0.8)), rot: 0.06 }); if (t > 0.4) many(3, i => bolt(g, [130 + i * 40, 350], [110 + i * 60, 270 - i * 20], t + i, 1.5, '#60a5fa', 12, 5)); }
   
    if (t >= 1.5) {
      flash(g, 0.82 * (1 - k), '#050a1f'); const pts: Point[] = [[-40, 90], ...X.map((x, i): Point => [x, Y[i]])]; X.forEach((x, i) => foe(g, i, x, Y[i], 1.6, k ? '#dbeafe' : '#1a2c66', k ? '#1e40af' : '#ff6a6a', k * (i % 2 ? 0.5 : -0.5)));
      for (let i = 0; i < 6; i++) { const q = clamp(n - i); if (q > 0) { const b: Point = [mix(pts[i][0], pts[i + 1][0], q), mix(pts[i][1], pts[i + 1][1], q)]; alpha(g, k ? 1 - k : 1, () => k ? bolt(g, pts[i], b, t, 5, '#facc15', 16, 6) : line(g, '#facc15', 3, pts[i], b)); } }
      if (!k) { const i = Math.min(5, Math.floor(n)), q = clamp(n - i), a = pts[i], b = pts[i + 1]; actor(g, l, mix(a[0], b[0], q), mix(a[1], b[1], q), 1.9, { flip: b[0] > a[0] ? 1 : -1, rot: b[0] > a[0] ? 0.4 : -0.4, swing: 1.2 }); }
      else { X.forEach((x, i) => { if (k < 0.45) bolt(g, [x + 20, -40], [x, Y[i]], t + i, 3.5, '#93c5fd', 18, 7); sparks(g, x, Y[i], k, '#fde047', 9, 90, i * 30); }); actor(g, l, 180, 228, mix(4.4, 4, out(k)), { swing: 1.9, rot: 0.05 }); }
    }
    flash(g, +(t > HIT) * (1 - seg(t, HIT, HIT + 0.3)) * 0.8, '#eaf2ff');
  },
};
const SQUAD = ['squire', 'pyromancer', 'frost-knight', 'berserker'].map(id => unitById(id).look);      // the friends her song lifts
// Where each hero's splash cuts in, and where the scene picks up again behind the black.
const CUTS: Record<string, [number, number]> = { 'fortune-teller': [1.8, 1.92], 'abyss-knight': [1.05, 1.68], 'glacier-lancer': [1.05, 1.85], 'high-priestess': [1.1, 1.95], 'meteor-warlock': [0.9, 1.6], 'sand-warden': [0.95, 1.7], 'songstress': [1.15, 1.95], 'spirit-medium': [1.15, 1.95], 'star-sage': [1.3, 2.0], 'vampire-lord': [1.1, 1.95], 'voltstep': [0.75, 1.55], 'eclipse-queen': [1.8, 1.9], 'holy-king': [1.86, 1.95], 'raven-illusionist': [1.5, 1.9], 'seal-champion': [1.62, 1.86] };
export const length = (u: Unit) => CUTS[u.id] ? DUR - CUTS[u.id][1] + CUTS[u.id][0] + SPLASH : SPLASH;
export const still = (u: Unit) => (CUTS[u.id]?.[0] ?? 0) + 1.1;         // the one frame shown when motion is turned off
export function film(g: G, u: Unit, t: number) {
  const [a, b] = CUTS[u.id] ?? [0, 0]; if (t >= a && t < a + SPLASH) return splash(g, u, t - a);
  const s = t < a ? t : t - a - SPLASH + b;
  perform(u, s); g.save(); (SECRET_SCENES[u.id] ?? SCENES[u.id])(g, s, u.look, u); g.restore(); bars(g, s, DUR);
  flash(g, Math.max(1 - seg(s, 0, 0.14), t < a ? seg(s, a - 0.2, a) : 1 - seg(s, b, b + 0.14)), '#000000'); flash(g, seg(s, DUR - 0.18, DUR), '#ffffff');
}
