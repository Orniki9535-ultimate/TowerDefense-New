// The four Secret heroes' personal scenes. Same contract as scenes.ts: draw(g, t, look), DUR long, the blow lands at HIT.
import type { Point } from '../../game/types.ts';
import type { G } from './kit.ts';
import type { Scene } from './scenes.ts';
import { H, TAU, W, actor, alpha, at, clamp, disc, flash, focus, foe, glow, inn, io, line, many, mix, out, path, poly, quake, rays, ring, rnd, seg, shade, sky, sparks } from './kit.ts';
import { DUR, HIT } from './time.ts';

const since = (t: number, h: number, d: number) => t > h ? 1 - seg(t, h, h + d) : 0;
const starry = (g: G, n: number, t: number, to = 300, c = '#ffffff') => many(n, (i, a, b, e) => alpha(g, 0.3 + 0.6 * Math.abs(Math.sin(t * 2 + i)), () => disc(g, a * W, b * to, 0.5 + e * 1.3, c)));
const plume = (g: G, x: number, y: number, s: number, r: number, c: string, lit: string) => at(g, x, y, s, r, () => { path(g, c, 'M0 -11C5 -4 4 5 0 11C-4 5 -5 -4 0 -11Z'); line(g, lit, 0.9, [0, -8], [0, 15]); });
const spark4 = (g: G, x: number, y: number, r: number, c: string, a = 0) => at(g, x, y, r, a, () => path(g, c, 'M0 -1Q.1 -.1 1 0Q.1 .1 0 1Q-.1 .1 -1 0Q-.1 -.1 0 -1Z'));
const sickle = (g: G, x: number, y: number, r: number, a: number, c: string, lit: string, k = 1) => at(g, x, y, r / 100, a, () => alpha(g, k, () => { path(g, c, 'M-100 -20C-60 78 60 78 100 -20C66 40 -66 40 -100 -20Z'); path(g, lit, 'M-92 -10C-54 68 54 68 92 -10C60 46 -60 46 -92 -10Z'); }));
const crow = (g: G, x: number, y: number, s: number, a: number, f: number, c = '#120c1a') => at(g, x, y, s, a, () => { path(g, c, `M9 0L4 -2.500C2 ${-6 - f * 5} -3 ${-10 - f * 7} -9 ${-9 - f * 8}C-7 -6 -5 -4 -3 -1L-11 1L-4 3C-5 ${6 + f * 5} -7 ${8 + f * 7} -10 ${9 + f * 8}C-4 ${9 + f * 6} 2 ${6 + f * 4} 4 2.500Z`); disc(g, 5.5, -0.6, 0.9, '#ff3b57'); });
const castle = (g: G, y: number, c: string) => { g.fillStyle = c; for (const [x, w, h] of [[-10, 40, 110], [44, 22, 160], [84, 30, 120], [262, 30, 130], [306, 22, 175], [350, 44, 116]]) { g.fillRect(x - w / 2, y - h, w, h + 90); poly(g, c, [x - w * 0.66, y - h], [x, y - h - w * 1.3], [x + w * 0.66, y - h]); } };

export const SECRET_SCENES: Record<string, Scene> = {
  // She lets her orb climb the sky until it swallows the moon, and the light that is left freezes everything.
  'eclipse-queen'(g, t, l) {
    const mx = 180, my = 142, R = 92, fly = io(seg(t, 1.2, 1.78)), dark = fly, wake = out(seg(t, 0.62, 1)), k = seg(t, HIT, DUR), hit = t > HIT;
    sky(g, '#120a34', '#3d1f86', '#9a5bd0'); alpha(g, dark, () => sky(g, '#05020f', '#1c0b45', '#51208a')); starry(g, 50, t); quake(g, t, since(t, HIT, 0.6) + wake * +(t < 1) * 0.2);
    if (hit) rays(g, mx, my, 26, '#ffd76a', t * 0.12, 0.26); glow(g, mx, my, hit ? 230 : 180, dark > 0.9 ? '#ffc94d' : '#d9b8ff', 0.85);
    if (dark > 0.95) many(30, (i, a) => { const m = i * TAU / 30 + t * 0.15, r = R + 16 + a * 26 + Math.sin(t * 7 + i * 2) * 8 + since(t, HIT, 0.5) * 60; poly(g, '#ffe28a', [mx + Math.cos(m - 0.06) * R, my + Math.sin(m - 0.06) * R], [mx + Math.cos(m) * r, my + Math.sin(m) * r], [mx + Math.cos(m + 0.06) * R, my + Math.sin(m + 0.06) * R]); });
    disc(g, mx, my, R, '#efe0ff'); disc(g, mx + 8, my + 6, R - 12, '#e0c9fb'); for (const [x, y, r] of [[-34, -24, 16], [32, -38, 10], [34, 28, 19], [-22, 40, 11]]) disc(g, mx + x, my + y, r, '#c9a8ef');
    if (fly > 0) { const x = mix(255, mx, fly), y = mix(120, my, fly) - Math.sin(fly * Math.PI) * 46, r = mix(18, R - 3, fly); glow(g, x, y, r * 1.5, '#a855f7', 1 - fly); disc(g, x, y, r, '#140630'); ring(g, x, y, r, 3, fly < 1 ? '#d79bff' : '#fff3c4'); if (fly === 1) { ring(g, mx, my, R - 2, 5, '#ffe9a6'); spark4(g, mx + R * 0.7, my - R * 0.7, 30 + Math.sin(t * 9) * 5, '#ffffff', t * 0.4); } }
    for (const d of [0, 0.12, 0.26]) { const q = seg(t, HIT + d, HIT + d + 0.8); if (q > 0 && q < 1) ring(g, mx, my, R + out(q) * 330, 16 * (1 - q), d ? '#c48bff' : '#fff3c4'); }
    castle(g, 372, '#1c0d48'); path(g, '#130836', 'M-20 366Q90 350 180 360T380 356V460H-20Z');
    const ice = seg(t, HIT + 0.02, HIT + 0.22), brk = seg(t, 2.85, 3.3);
    [30, 92, 268, 330].forEach((x, i) => { const y = 336 + (i % 2) * 8, near = out(seg(t, 0.8, 1.3)); if (!near) return; if (brk < 1) foe(g, i, x + (x < 180 ? -1 : 1) * (1 - near) * 130 + (brk ? (rnd(i) - 0.5) * 10 : 0), y - (hit ? 0 : Math.abs(Math.sin(t * 6 + i)) * 5), 1.75, ice ? '#2c1470' : '#0b0424', ice ? '#ffffff' : '#ff6ad5');
      if (ice && !brk) at(g, x, y + 40, 1, 0, () => { for (const [d, w, h] of [[-22, 15, 70], [20, 16, 82], [0, 20, 108]]) { const z = h * ice; alpha(g, 0.8, () => poly(g, '#8b5cf6', [d - w, 0], [d - w * 0.7, -z * 0.72], [d, -z], [d + w * 0.7, -z * 0.72], [d + w, 0])); alpha(g, 0.8, () => poly(g, '#ecdcff', [d - w * 0.7, 0], [d - w * 0.5, -z * 0.68], [d, -z], [d - w * 0.1, 0])); } });
      if (brk) many(12, (j, a, b) => { const m = rnd(j + i * 31) * TAU, r = out(brk) * (30 + b * 80); alpha(g, 1 - brk, () => at(g, x + Math.cos(m) * r, y - 10 + Math.sin(m) * r + brk * brk * 60, 1, m + brk * 5, () => poly(g, j % 2 ? '#c9a6ff' : '#8b5cf6', [-6, 6], [0, -11], [6, 5]))); }); });
    const y = mix(262, 226, wake) + Math.sin(t * 2.6) * 5; actor(g, l, 180, y, hit ? 3.7 : 3.4);
    if (t > 0.6) many(26, (i, a, b, e) => { const q = seg(t, 0.62 + a * 0.15, 1.5 + b * 0.8); if (!q || q === 1) return; const m = rnd(i + 60) * TAU; alpha(g, 1 - q * q, () => plume(g, 180 + Math.cos(m) * out(q) * (90 + e * 130), 220 + Math.sin(m) * out(q) * 110 + q * q * 130, 0.7 + e * 0.6, m + Math.sin(t * 4 + i), i % 3 ? '#3b2487' : '#8f6fe0', '#c9b3ff')); });
   
    if (k) many(18, (i, a, b, e) => spark4(g, a * W, (b * H + t * 26) % 340, (3 + e * 5) * Math.abs(Math.sin(t * 5 + i)), '#ffe9a6')); flash(g, since(t, HIT, 0.32) * 0.95, '#fff6d8');
  },
  // The verdict: three giants are marked, and one stroke of light goes through all of them. They pay in gold.
  'holy-king'(g, t, l) {
    const k = seg(t, HIT, DUR), lift = out(seg(t, 0.75, 1.05)), hit = t > HIT, X = [62, 180, 298], S = [3, 3.7, 3], face = t < 1.42 || t > 1.95;
    if (t < 1.42) {                                   // his hall, from the front
      sky(g, '#7a4a12', '#e0a63c', '#fff0be'); rays(g, 180, 96, 22, '#fff8dc', t * 0.08, 0.3 + lift * 0.3); quake(g, t, lift * (1 - seg(t, 1.05, 1.42)) * 0.5);
      disc(g, 180, 96, 74, '#8a4f12'); many(12, i => { const m = i * TAU / 12 + 0.26; at(g, 180 + Math.cos(m) * 44, 96 + Math.sin(m) * 44, 1, m, () => path(g, ['#e2485a', '#4f86e0', '#f6c84a'][i % 3], 'M-22 0C-10 -13 14 -12 24 0C14 12 -10 13 -22 0Z')); }); disc(g, 180, 96, 17, '#fff6d0'); ring(g, 180, 96, 74, 6, '#ffdf86');
      for (const x of [16, 74, 286, 344]) { g.fillStyle = '#fff3d6'; g.fillRect(x - 15, -20, 30, 400); g.fillStyle = '#d9b06a'; g.fillRect(x + 5, -20, 10, 400); g.fillStyle = '#c0862c'; g.fillRect(x - 20, 336, 40, 12); g.fillRect(x - 20, 24, 40, 10); }
      for (const x of [45, 315]) { poly(g, '#b3202f', [x - 13, 34], [x + 13, 34], [x + 13, 190], [x, 172], [x - 13, 190]); spark4(g, x, 92, 11, '#ffd766'); }
      poly(g, '#d8a860', [-20, 348], [380, 348], [380, 460], [-20, 460]); poly(g, '#a81c2c', [136, 348], [224, 348], [292, 460], [68, 460]);
      if (lift) { alpha(g, 0.75 * lift, () => { const w = 30 + Math.sin(t * 20) * 4; g.fillStyle = '#fff3b8'; g.fillRect(238 - w, -60, w * 2, 260); g.fillStyle = '#ffffff'; g.fillRect(238 - w * 0.45, -60, w * 0.9, 260); }); }
      actor(g, l, 180, 246, 3.7); poly(g, '#a81c2c', [128, 356], [232, 356], [292, 460], [68, 460]); poly(g, '#ffd766', [126, 355], [234, 355], [238, 362], [122, 362]); if (lift) { sparks(g, 236, 120, seg(t, 0.95, 1.5), '#fff3b8', 26, 170); }
    } else {                                          // out on the field, the condemned
      sky(g, '#2b3f8f', '#7d8fd8', '#ffd98a'); glow(g, 180, 300, 260, '#ffd05a', 0.6); quake(g, t, since(t, HIT, 0.7) * 1.3); for (const [x, y, s] of [[60, 90, 1], [290, 70, 1.2], [190, 130, 0.8]]) alpha(g, 0.75, () => { for (const [a, b, r] of [[-40, 6, 18], [-10, -4, 26], [26, 2, 22], [52, 10, 14]]) disc(g, x + a * s - t * 8, y + b * s, r * s, '#ffe9c4'); });
      path(g, '#3f2a5a', 'M-20 330Q80 312 180 322T380 316V460H-20Z'); const up = out(seg(t, 1.42, 1.6)), split = out(seg(t, 2.42, 2.95));
      X.forEach((x, i) => { const y = 262 + (i % 2) * -6 + (1 - up) * 90, s = S[i]; const half = (e: number) => { g.save(); g.beginPath(); g.rect(x - 110, e < 0 ? -80 : y + 4, 220, e < 0 ? y + 84 : 260); g.clip(); foe(g, i + 1, x + (hit ? e * split * -16 : 0), y + (hit ? e * split * 9 : 0), s, '#1a1030', hit ? '#ffffff' : '#ff5a5a'); g.restore(); }; if (!hit) foe(g, i + 1, x + Math.sin(t * 40 + i) * +(t > 1.8) * 1.5, y, s, '#1a1030', '#ff5a5a'); else if (split < 1) alpha(g, 1 - split * split, () => { half(-1); half(1); });
        const m = out(seg(t, 1.5 + i * 0.09, 1.68 + i * 0.09)); if (m && !hit) at(g, x, y - 30 * s - 4, mix(2.6, 1, m), 0, () => alpha(g, m, () => { ring(g, 0, 0, 19, 3, '#ffd766'); path(g, '#ffd766', 'M-11 7L-13 -7L-6 -1L0 -11L6 -1L13 -7L11 7Z'); })); });
      if (hit) many(54, (i, a, b, e) => { const q = seg(t, 2.42 + a * 0.2, 3.3 + a * 0.3); if (!q || q === 1) return; const x0 = X[i % 3], x = x0 + (b - 0.5) * 210 * out(q), y = 250 - Math.sin(q * 2.5) * (90 + e * 130) + q * 150, f = Math.abs(Math.cos(t * 12 + i)); g.save(); g.translate(x, y); g.scale(Math.max(0.15, f), 1); disc(g, 0, 0, 7 + e * 4, '#c47d10'); disc(g, 0, -1, 6 + e * 3.4, '#ffd54a'); disc(g, -1.5, -2.5, 2, '#fff6cf'); g.restore(); });
      if (t > 1.95) actor(g, l, mix(330, 180, out(seg(t, 1.95, HIT))), mix(150, 190, seg(t, HIT, 2.6)), mix(2.5, 2.9, k));
      if (t > HIT - 0.03 && t < 2.72) { const a = since(t, 2.3, 0.42) || (t < 2.3 ? 1 : 0), w = out(seg(t, HIT - 0.03, HIT + 0.08)); alpha(g, a, () => { const x = mix(400, -60, w); path(g, '#ffb62e', `M420 236Q${(x + 420) / 2} 214 ${x} 282Q${(x + 420) / 2} 300 420 288Z`); path(g, '#ffffff', `M420 250Q${(x + 420) / 2} 238 ${x} 280Q${(x + 420) / 2} 282 420 274Z`); }); }
      if (k && k < 0.3) focus(g, 180, 260, t, 'rgba(255,248,214,.8)', 170);
    }
    flash(g, 1 - seg(t, 1.42, 1.56) - (t < 1.42 ? 1 : 0), '#fff8dc'); flash(g, since(t, HIT, 0.3) * 0.85, '#fff6cf');
  },
  // He was never standing there. Every raven is him, and all of them carry the scythe.
  'raven-illusionist'(g, t, l) {
    const gone = seg(t, 1, 1.35), back = seg(t, HIT - 0.24, HIT - 0.04), k = seg(t, HIT, DUR), hit = t > HIT, end = seg(t, 2.6, 2.85);
    sky(g, '#12060f', '#4d0c24', '#b3213f'); quake(g, t, since(t, HIT, 0.6)); disc(g, 180, 150, 118, '#ff5a63'); disc(g, 192, 160, 100, '#f0404f'); for (const [x, y, r] of [[-46, -30, 18], [36, -52, 11], [48, 30, 23], [-30, 48, 13]]) disc(g, 180 + x, 150 + y, r, '#cf2c40');
    castle(g, 380, '#1d0713'); path(g, '#12040c', 'M-20 364Q90 350 180 360T380 356V460H-20Z');
    const still = t < HIT ? 0 : 1; [26, 84, 276, 334, 180].forEach((x, i) => { const near = out(seg(t, 0.35 + i * 0.05, 0.95)); if (!near || (i === 4 && t < 1.35)) return; const f = seg(t, 2.5, 3.1); alpha(g, 1 - f, () => foe(g, i, x, 340 - +(i === 4) * 24 + (1 - near) * 90 + (still ? 0 : Math.sin(t * 8 + i) * 3), 1.75, '#0a0308', still ? '#ffffff' : '#ff8a5a', hit ? (i % 2 ? 1 : -1) * k * 0.5 : 0)); });
    // the flock: bursts out of him, circles as a storm, then folds back into him
    if (t > 0.98) many(64, (i, a, b, e) => { const o = out(seg(t, 1 + a * 0.18, 1.5 + a * 0.18)); if (!o) return; const m = a * TAU + t * (2.4 + b * 1.6), r = mix(10, 70 + b * 130, o) * (1 - inn(end) * 0.55), y0 = mix(230, 225, o); alpha(g, 1 - end * (i % 4 ? 1 : 0), () => crow(g, 180 + Math.cos(m) * r, y0 + Math.sin(m) * r * 0.62, 0.8 + e * 1.1, m + Math.PI / 2, Math.sin(t * 22 + i), i % 5 ? '#120810' : '#3a0a1c')); });
    // the illusions, one at a time, then all at once
    const ghosts = [[66, 214, 1.18], [294, 214, 1.28], [110, 118, 1.38], [250, 118, 1.48]]; ghosts.forEach(([x, y, s0], i) => { const a = seg(t, s0 + 0.12, s0 + 0.3) * (1 - seg(t, 2.35, 2.6)); if (!a) return; const lunge = inn(seg(t, 1.98, HIT)) * (hit ? 1 : 1), gx = mix(x, mix(x, 180, 0.42), lunge), gy = mix(y, 236, lunge * 0.4); alpha(g, a * 0.92, () => { for (const [c, z] of [['#ff5a6e', 2.02], ['#5c1230', 1.9]] as const) shade(g, l, c, gx, gy, z, 0, x > 180 ? -1 : 1); at(g, gx, gy, 1.9, 0, () => { for (const d of [-1, 1]) poly(g, '#ff2c4e', [d * 2, -4], [d * 8, -7], [d * 7, -2.500]); }); }); });
    if (t < 1.35) alpha(g, 1 - gone, () => actor(g, l, 180, 232, 3.6)); if (back) alpha(g, back, () => actor(g, l, 180, mix(214, 226, seg(t, HIT, 2.6)), 3.6));
   
    if (t > HIT - 0.02 && t < 2.85) { [[-0.5, 176], [0.62, 190], [Math.PI - 0.4, 170], [Math.PI + 0.5, 186], [1.5, 160]].forEach(([a, r], i) => { const q = seg(t, HIT - 0.02 + i * 0.045, HIT + 0.42 + i * 0.05); if (q > 0 && q < 1) sickle(g, 180, 262, r * (0.7 + out(q) * 0.5), a, i % 2 ? '#8f0f2c' : '#ff3352', '#ffe3e7', 1 - q * q); }); }
    if (k) many(26, (i, a, b, e) => { const y = 40 + ((b * 330 + t * (50 + e * 50)) % 330); plume(g, a * W + Math.sin(t * 2 + i) * 14, y, 0.6 + e * 0.6, Math.sin(t * 2.4 + i) * 1.1, i % 4 ? '#150a14' : '#c3133a', i % 4 ? '#5a3a50' : '#ff9aa8'); });
    flash(g, since(t, HIT, 0.24) * 0.75, '#ff5a6e');
  },
  // The crescent itself comes down into her hand; she seals it into one enemy the size of a hill.
  'seal-champion'(g, t, l) {
    const call = io(seg(t, 0.75, 1.4)), k = seg(t, HIT, DUR), hit = t > HIT, dash = out(seg(t, 1.86, HIT)), blow = out(seg(t, 2.42, 3)), bx = 262, by = 196;
    sky(g, '#061a40', '#1459a0', '#7fd0f5'); starry(g, 60, t, 280); quake(g, t, Math.max(since(t, HIT, 0.25) * 0.7, since(t, 2.42, 0.6) * 1.4, call * +(t < 1.6) * 0.3));
    many(5, (i, a) => alpha(g, 0.25, () => { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse((a * W + t * 12) % 420 - 30, 250 + i * 12, 70, 7, 0, 0, TAU); g.fill(); }));
    if (call < 1) { const x = mix(272, 180, call), y = mix(84, 96, call), r = mix(62, 14, call); glow(g, x, y, r * 2.2, '#bfe9ff', 0.8); at(g, x, y, r / 60, call * 9, () => path(g, '#f0faff', 'M18 -57A60 60 0 1 0 57 20A48 48 0 1 1 18 -57Z')); }
    poly(g, '#0c3b78', [-60, 336], [W + 60, 336], [W + 60, H + 60], [-60, H + 60]); many(16, (i, a, b) => alpha(g, 0.5, () => { const w = 20 + b * 50; g.fillStyle = i % 3 ? '#3f8fd0' : '#d6f3ff'; g.fillRect(a * 420 - 40 + Math.sin(t * 2 + i) * 8, 344 + i * 6, w, 2); }));
    // the enemy
    if (t > 1.2 && blow < 1) { const rise = out(seg(t, 1.2, 1.7)); alpha(g, 1 - blow, () => foe(g, 2, bx + dash * 6 + (hit ? Math.sin(t * 70) * 3 : 0) + blow * 40, by + (1 - rise) * 260, 5.8, '#071a3a', hit ? '#ffffff' : '#ff6a4a', blow * 0.25)); }
    // seal circles: one under her while she calls, one stamped on the enemy
    const seal = (x: number, y: number, r: number, sq: number, spin: number, a: number) => alpha(g, a, () => { g.save(); g.translate(x, y); g.scale(1, sq); ring(g, 0, 0, r, 3, '#e6f8ff'); ring(g, 0, 0, r * 0.8, 1.6, '#8fd8ff'); ring(g, 0, 0, r * 0.4, 2, '#8fd8ff'); g.rotate(spin); for (const o of [0, Math.PI / 3]) line(g, '#bfeaff', 1.8, ...[0, 1, 2, 0].map((i): Point => [Math.cos(o + i * TAU / 3) * r * 0.8, Math.sin(o + i * TAU / 3) * r * 0.8])); many(12, i => { const m = i * TAU / 12; at(g, Math.cos(m) * r * 0.9, Math.sin(m) * r * 0.9, r * 0.05, m, () => path(g, '#ffffff', i % 3 ? 'M-1 -1H1V1H-1Z' : 'M.6 -1.400A1.600 1.600 0 1 0 .6 1.400A1.900 1.900 0 0 1 .6 -1.400Z')); }); g.restore(); });
    if (t > 0.5 && t < 1.95) seal(180, 344, 128 * out(seg(t, 0.5, 0.9)), 0.26, t * 1.6, 1 - seg(t, 1.8, 1.95));
    if (call > 0 && t < 1.8) many(30, (i, a, b) => { const q = (t * 1.5 + a) % 1, m = i * 2.4 + t * 2, r = (1 - q) * 170; line(g, i % 3 ? '#9fe0ff' : '#ffffff', 1.6 + b * 1.6, [180 + Math.cos(m) * r, 96 + Math.sin(m) * r], [180 + Math.cos(m + 0.12) * (r + 16), 96 + Math.sin(m + 0.12) * (r + 16)]); });
    const x = t < 1.86 ? 180 : mix(30, 112, dash), y = t < 1.86 ? 236 + Math.sin(t * 3) * 3 : mix(262, 224, dash); if (dash > 0 && dash < 1) many(14, (i, a, b) => { g.fillStyle = i % 2 ? '#bfeaff' : '#ffffff'; alpha(g, 0.7, () => g.fillRect(-60 + a * 60, 130 + i * 13, 160 + b * 160, 2.5)); });
    if (t > 1.86 && !hit) for (let i = 1; i < 4; i++) alpha(g, 0.25, () => shade(g, l, '#5cc4ff', x - i * 24, y + i * 5, 3.3)); actor(g, l, x, y, 3.4);
   
    if (hit) { const s = out(seg(t, HIT, HIT + 0.14)); if (blow < 0.6) seal(bx - 42, by + 22, mix(170, 84, s), 1, -t * 4, s * (1 - blow)); glow(g, bx - 42, by + 22, 70 + blow * 200, '#8fdcff', 1 - blow * 0.6); disc(g, bx - 42, by + 22, mix(20, 34, s) * (1 - blow), '#ffffff');
      if (t > 2.42) { const a = 1 - seg(t, 2.75, 3.2), w = 46 * out(seg(t, 2.42, 2.55)); alpha(g, a, () => { poly(g, '#4fb4ff', [190, by + 22 - w * 0.4], [420, by + 6 - w * 1.5], [420, by + 40 + w * 1.5], [190, by + 22 + w * 0.4]); poly(g, '#ffffff', [190, by + 22 - w * 0.2], [420, by + 16 - w * 0.8], [420, by + 28 + w * 0.8], [190, by + 22 + w * 0.2]); }); for (const d of [0, 0.12]) { const q = seg(t, 2.42 + d, 3.1 + d); if (q > 0 && q < 1) ring(g, bx - 42, by + 22, out(q) * 330, 15 * (1 - q), '#e6f8ff'); }
        many(26, (i, a2, b2, e) => { const q = seg(t, 2.42, 3 + a2 * 0.4); if (q === 1) return; const m = (b2 - 0.5) * 2.6, r = out(q) * (80 + e * 210); alpha(g, 1 - q, () => at(g, bx - 20 + Math.cos(m) * r, by + 10 + Math.sin(m) * r, 0.8 + e, m + q * 4, () => path(g, i % 3 ? '#9fe0ff' : '#ffffff', 'M3 -9A9 9 0 1 0 9 3A7 7 0 1 1 3 -9Z'))); }); } }
    if (t > HIT && t < HIT + 0.2) focus(g, bx - 42, by + 22, t, 'rgba(255,255,255,.8)', 110); flash(g, since(t, HIT, 0.16) * 0.6, '#e6f8ff'); flash(g, since(t, 2.42, 0.32) * 0.9, '#f2fbff');
  },
};
