// Shared pieces for cutscenes. Everything is a function of time, drawn in the board's 360 x 440 space.
import type { Look, Point, Unit, Weapon } from '../../game/types.ts';
import { H, TAU, W } from '../../game/config.ts';
import { WEAPONS, drawFigure } from '../figure.ts';
import { ART } from '../heroes/index.ts';
import { actor } from './rig.ts';
import { meadow } from '../../game/maps/meadow/map.ts';

export type G = CanvasRenderingContext2D;
export { H, TAU, W, actor };
export const clamp = (k: number) => Math.max(0, Math.min(1, k));
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const out = (k: number) => 1 - (1 - k) ** 3;
export const inn = (k: number) => k ** 3;
export const io = (k: number) => k * k * (3 - 2 * k);
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const rnd = (i: number) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
export const many = (n: number, f: (i: number, a: number, b: number, e: number) => void) => { for (let i = 0; i < n; i++) f(i, rnd(i), rnd(i + 500), rnd(i + 900)); };
export const alpha = (g: G, a: number, f: () => void) => { g.save(); g.globalAlpha *= clamp(a); f(); g.restore(); };
export const at = (g: G, x: number, y: number, s: number, r: number, f: () => void) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); f(); g.restore(); };

export const sky = (g: G, ...stops: string[]) => {
  const v = g.createLinearGradient(0, 0, 0, H); stops.forEach((c, i) => v.addColorStop(i / (stops.length - 1), c));
  g.fillStyle = v; g.fillRect(-60, -60, W + 120, H + 120);
};
export const disc = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill(); };
export const ring = (g: G, x: number, y: number, r: number, w: number, c: string, sq = 1) => { g.strokeStyle = c; g.lineWidth = Math.max(0.1, w); g.beginPath(); g.ellipse(x, y, Math.max(0, r), Math.max(0, r * sq), 0, 0, TAU); g.stroke(); };
export const poly = (g: G, c: string, ...p: Point[]) => { g.fillStyle = c; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
export const line = (g: G, c: string, w: number, ...p: Point[]) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
export const path = (g: G, c: string, d: string) => { g.fillStyle = c; g.fill(new Path2D(d)); };
export const glow = (g: G, x: number, y: number, r: number, c: string, a = 1) => alpha(g, a, () => {
  const v = g.createRadialGradient(x, y, 0, x, y, Math.max(1, r)); v.addColorStop(0, c); v.addColorStop(0.35, c + '88'); v.addColorStop(1, c + '00');
  g.fillStyle = v; g.fillRect(x - r, y - r, r * 2, r * 2);
});
export const rays = (g: G, x: number, y: number, n: number, c: string, rot = 0, a = 0.3, r = 520, w = 0.5) => alpha(g, a, () => many(n, i => {
  const m = rot + i * TAU / n, d = TAU / n * w / 2; poly(g, c, [x, y], [x + Math.cos(m - d) * r, y + Math.sin(m - d) * r], [x + Math.cos(m + d) * r, y + Math.sin(m + d) * r]);
}));
// Comic focus lines, pointing at x,y from the edges.
export const focus = (g: G, x: number, y: number, t: number, c: string, inner = 130, n = 46) => many(n, (i, a, b) => {
  const f = Math.floor(t * 14), m = (i + rnd(i + f * 60)) * TAU / n, r = inner + rnd(i + f * 31) * 70, d = 0.008 + b * 0.02;
  poly(g, c, [x + Math.cos(m) * r, y + Math.sin(m) * r], [x + Math.cos(m - d) * 560, y + Math.sin(m - d) * 560], [x + Math.cos(m + d) * 560, y + Math.sin(m + d) * 560]);
});
// Streaks rushing sideways.
export const streaks = (g: G, t: number, c: string, y0: number, y1: number, n = 22, v = 900) => many(n, (i, a, b, e) => {
  const len = 60 + b * 160, x = ((a * 700 + t * v * (0.6 + e * 0.8)) % (W + 400)) - 200, y = mix(y0, y1, (i + e) / n); alpha(g, 0.25 + b * 0.5, () => { g.fillStyle = c; g.fillRect(x - len, y, len, 1 + b * 3); });
});
export const sparks = (g: G, x: number, y: number, k: number, c: string, n = 26, r = 220, seed = 0) => k > 0 && k < 1 && many(n, (i, a) => {
  const m = rnd(i + seed) * TAU, d = out(k) * r * (0.3 + rnd(i + seed + 77) * 0.8); alpha(g, 1 - k, () => disc(g, x + Math.cos(m) * d, y + Math.sin(m) * d + k * k * 50, (2 + a * 4) * (1 - k * 0.6), c));
});
export const flash = (g: G, k: number, c = '#ffffff') => { if (k > 0) alpha(g, k, () => { g.fillStyle = c; g.fillRect(-60, -60, W + 120, H + 120); }); };
export const quake = (g: G, t: number, k: number) => g.translate(Math.sin(t * 71) * 7 * k, Math.cos(t * 83) * 7 * k);
export const bolt = (g: G, a: Point, b: Point, t: number, w: number, c: string, jag = 26, n = 8) => {
  const f = Math.floor(t * 18), p = Array.from({ length: n + 1 }, (_, i): Point => [mix(a[0], b[0], i / n) + (i && i < n ? (rnd(i + f * 13) - 0.5) * jag * 2 : 0), mix(a[1], b[1], i / n) + (i && i < n ? (rnd(i + f * 29) - 0.5) * jag * 2 : 0)]);
  line(g, c, w * 2.4, ...p); line(g, '#ffffff', w, ...p);
};

export const weapon = (g: G, name: Weapon, c: string, x: number, y: number, s: number, r = 0) => at(g, x, y, s, r, () => { g.lineWidth = 1.6; g.strokeStyle = '#2b1d14'; g.lineJoin = g.lineCap = 'round'; WEAPONS[name](g, c); });

const shades = new Map<string, HTMLCanvasElement>();
export function shade(g: G, look: Look, c: string, x: number, y: number, s: number, rot = 0, flip = 1) {     // flat silhouette
  const key = c + look.outfit + look.skin + look.trim; let o = shades.get(key);
  if (!o) {
    o = document.createElement('canvas'); o.width = o.height = 480; const q = o.getContext('2d')!; q.scale(7, 7); q.translate(480 / 14, 480 / 14); const art = ART.get(look); if (art) art(q, 0, { bare: 'scene' }); else drawFigure(q, look);
    q.globalCompositeOperation = 'source-atop'; q.fillStyle = c; q.fillRect(-90, -90, 180, 180); shades.set(key, o);
  }
  const z = 480 / 7 * s; g.save(); g.translate(x, y); g.rotate(rot); g.scale(flip, 1); g.drawImage(o, -z / 2, -z / 2, z, z); g.restore();
}
const KINDS = Object.values(meadow.enemies).map(e => e.look);
export function foe(g: G, i: number, x: number, y: number, s: number, c = '#1a1020', eye: string | null = '#ff5a5a', rot = 0) {
  shade(g, KINDS[i % KINDS.length], c, x, y, s, rot); if (eye) at(g, x, y, s, rot, () => { for (const d of [-1, 1]) poly(g, eye, [d * 2, -3], [d * 8, -6], [d * 7, -1.5]); });
}
export const foes = (g: G, t: number, y: number, c: string, eye: string | null, n = 5, s = 1.7) => many(n, i => foe(g, i, (i + 0.5) * W / n, y + Math.sin(t * 5 + i * 2) * 3 + (i % 2) * 12, s, c, eye));

export function fitText(g: G, text: string, max: number, size: number, style = 'italic 800') { do g.font = `${style} ${size}px Kanit, system-ui, sans-serif`; while (g.measureText(text).width > max && --size > 12); return size; }
export function title(g: G, u: Unit, t: number, from: number, c = u.aura, y = 356) {          // skill name slams in
  const k = out(seg(t, from, from + 0.22)); if (!k) return;
  g.save(); g.translate(W / 2, y); g.rotate(-0.07); g.scale(mix(1.7, 1, k), mix(1.7, 1, k)); g.globalAlpha *= k;
  g.fillStyle = 'rgba(12,6,18,.82)'; g.fillRect(-260, -29, 520, 60); g.fillStyle = c; g.fillRect(-260, -33, 520, 3); g.fillRect(-260, 32, 520, 3);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; fitText(g, u.skill!.name, 318, 40);
  g.fillStyle = '#ffffff'; g.fillText(u.skill!.name, 0, 4);
  g.font = 'italic 600 15px Kanit, system-ui, sans-serif'; g.textAlign = 'left'; const w = g.measureText(u.name).width + 22;
  poly(g, c, [-168, -51], [-168 + w, -51], [-176 + w, -29], [-176, -29]); g.fillStyle = '#160c1c'; g.fillText(u.name, -161, -39); g.restore();
}
export const bars = (g: G, t: number, dur: number) => { const k = 26 * out(seg(t, 0, 0.25)) * (1 - seg(t, dur - 0.2, dur)); g.fillStyle = '#09050c'; g.fillRect(0, 0, W, k); g.fillRect(0, H - k, W, k); };
