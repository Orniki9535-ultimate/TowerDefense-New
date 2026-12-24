// Drawing tools shared by every hero: outlined paths, gradients, glows, faces, arms and wings.
// setUp() points them at a canvas; all coordinates are in the figure's own 56-wide box, centered on 0,0.
import type { Point } from '../../game/types.ts';

export type G = CanvasRenderingContext2D;
export type Paint = string | (string | number)[];   // a color, or a vertical gradient: [y0, y1, ...colors]
// How a hero stands. L, R: hands   FL, FR: feet   w: weapon turn   O, orb: orb place and size   wing: -1 folded .. 1 spread   flap: wing width
//   lean, head, dy: body   shut, shout, mood: face 0..1   run: stride   strum: left hand plays   both: two hands on the weapon
//   bare: true = no aura, no weapon; 'scene' = no aura (a cutscene brings its own); 'splash' = the same, on a splash
export interface Pose {
  L?: Point; R?: Point; O?: Point; FL?: Point; FR?: Point;
  w?: number; orb?: number; wing?: number; flap?: number; lean?: number; head?: number; dy?: number;
  shut?: number; shout?: number; mood?: number; run?: number; strum?: number; both?: number; bare?: boolean | 'scene' | 'splash';
}
export type Art = (g: G, t?: number, p?: Pose) => void;   // t moves hair, cloth, wings and magic; no pose = the standing picture

const TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos;
let g: G, INK: string;
const paint = (c: Paint) => { if (!Array.isArray(c)) return c; const v = g.createLinearGradient(0, Number(c[0]), 0, Number(c[1])); (c.slice(2) as string[]).forEach((x, i, a) => v.addColorStop(i / (a.length - 1), x)); return v; };   // [y0, y1, ...colors]
const F = (d: string, c: Paint, w = 1.1) => { const p = new Path2D(d); g.fillStyle = paint(c); g.fill(p); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.stroke(p); } };
const L = (d: string, c: string, w = 0.8) => { g.strokeStyle = c; g.lineWidth = w; g.stroke(new Path2D(d)); };
const O = (x: number, y: number, rx: number, ry: number, c: Paint, w = 1.1) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fillStyle = paint(c); g.fill(); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.stroke(); } };
const mir = (f: (side: number) => void) => { for (const s of [-1, 1]) { g.save(); g.scale(s, 1); f(s); g.restore(); } };
const at = (x: number, y: number, a: number, f: () => void, k = 1) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(k, k); f(); g.restore(); };
const fade = (a: number, f: () => void) => { g.save(); g.globalAlpha *= a; f(); g.restore(); };
const glow = (x: number, y: number, r: number, c: string) => { const v = g.createRadialGradient(x, y, 0, x, y, r); v.addColorStop(0, c); v.addColorStop(0.45, c + '66'); v.addColorStop(1, c + '00'); g.fillStyle = v; g.fillRect(x - r, y - r, r * 2, r * 2); };
const star = (x: number, y: number, r: number, c: string) => F(`M${x} ${y - r}Q${x + r * 0.12} ${y - r * 0.12} ${x + r} ${y}Q${x + r * 0.12} ${y + r * 0.12} ${x} ${y + r}Q${x - r * 0.12} ${y + r * 0.12} ${x - r} ${y}Q${x - r * 0.12} ${y - r * 0.12} ${x} ${y - r}Z`, c, 0);
// A ribbon of magic: an arc that swells in the middle and tapers to nothing.
const ribbon = (cx: number, cy: number, rx: number, ry: number, a: number, len: number, w: number, c: string, lit: string) => { for (const [col, k] of [[c, 1], [lit, 0.45]] as const) { g.beginPath(); for (let i = 0; i <= 14; i++) { const q = i / 14, m = a + q * len, z = 1 + sin(q * Math.PI) * w * k / 30; g.lineTo(cx + cos(m) * rx * z, cy + sin(m) * ry * z); } for (let i = 14; i >= 0; i--) { const q = i / 14, m = a + q * len, z = 1 - sin(q * Math.PI) * w * k / 30; g.lineTo(cx + cos(m) * rx * z, cy + sin(m) * ry * z); } g.fillStyle = col; g.fill(); } };
const orb = (x: number, y: number, r: number, c: string, dark: string, t: number) => {
  glow(x, y, r * 2.6, c); O(x, y, r, r, dark, 0); L(`M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}`, c, 1.7); L(`M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}`, '#ffffff', 0.6);
  O(x + sin(t * 2) * r * 0.2, y + r * 0.2, r * 0.5, r * 0.42, c, 0); O(x - r * 0.35, y - r * 0.4, r * 0.24, r * 0.18, '#ffffff', 0);
};
function eyes(iris: string, { brow = INK, stern = 0, y = -4.7 } = {}, p: Pose = {}) {
  stern += (p.mood || 0) * 0.9; if ((p.shut || 0) > 0.5) return mir(() => { L(`M2 ${y}Q5 ${y + 3} 8.400 ${y - 0.4}`, INK, 1.5); L(`M2 ${y - 5}L7.6 ${y - 5.6}`, brow, 0.9); });
  mir(() => {
    F(`M2 ${y}C2 ${y - 4.4} 7.4 ${y - 4.8} 7.8 ${y - 0.6}C7.8 ${y + 3.6} 3 ${y + 4} 2 ${y}Z`, '#fff8fb', 0); O(4.7, y, 2.2, 3, [y - 3, y + 3, INK, iris], 0); O(4.7, y - 0.2, 0.9, 1.4, INK, 0);
    L(`M1.8 ${y - 1.4 + stern}C3 ${y - 4.6} 7 ${y - 4.8} 8.8 ${y - 1.6}`, INK, 1.5); L(`M2 ${y - 5.6 + stern * 1.4}L7.6 ${y - 6.2 - stern * 0.6}`, brow, stern ? 1.5 : 0.8);
  });
  for (const x of [-5.4, 4]) O(x, y - 1.4, 0.95, 1.1, '#ffffff', 0);
}
// A bird's wing: long feathers fanned from the leading edge, a shorter lit row over them, then the arm.
const feather = (bx: number, by: number, ex: number, ey: number, w: number, c: Paint) => { const n = Math.hypot(ex - bx, ey - by); at(bx, by, Math.atan2(ey - by, ex - bx) - Math.PI / 2, () => { F(`M0 0C${w} ${n * 0.3} ${w} ${n * 0.8} 0 ${n}C${-w} ${n * 0.8} ${-w} ${n * 0.3} 0 0Z`, c, 0.9); }); };
const wing = (tip: Point, ends: Point[], long: Paint, short: Paint, arm: Paint, edge: string) => {
  const n = ends.length, base = (i: number): Point => [mixy(5, tip[0], i / (n - 0.5)), mixy(3, tip[1] + 3, i / (n - 0.5))];
  ends.forEach(([x, y], i) => feather(...base(i), x, y, 2.7, long)); ends.forEach(([x, y], i) => { const [a, b] = base(i); feather(a, b, mixy(a, x, 0.55), mixy(b, y, 0.55), 2.4, short); });
  F(`M4 5C5 ${tip[1] * 0.25} ${tip[0] * 0.5} ${tip[1] * 0.8} ${tip[0]} ${tip[1]}C${tip[0] + 3} ${tip[1] + 1.5} ${tip[0] + 2.5} ${tip[1] * 0.8} ${tip[0] - 0.5} ${tip[1] * 0.72}C${tip[0] * 0.7} ${tip[1] * 0.5} 10 -2 8 5Z`, arm); L(`M5.5 1C7 ${tip[1] * 0.3} ${tip[0] * 0.58} ${tip[1] * 0.78} ${tip[0] + 0.5} ${tip[1] + 1.6}`, edge, 0.9);
}, mixy = (a: number, b: number, k: number) => a + (b - a) * k;
const body = (p: Pose) => { g.save(); g.translate(0, 17 + (p.dy || 0)); g.rotate(p.lean || 0); g.translate(0, -17); }, tilt = (p: Pose) => { g.save(); g.translate(0, 4); g.rotate(p.head || 0); g.translate(0, -4); };
function arm(s: number, [x, y]: Point, sleeve: string, { skin = sleeve, cuff, drape, w = 4 }: { skin?: string; cuff?: string; drape?: Paint; w?: number } = {}) {      // shoulder to hand, bending at the elbow
  const ax = s * 7, ay = 6.5, dx = x - ax, dy = y - ay, d = Math.hypot(dx, dy) || 1, l = Math.max(7.4, d / 2 + 0.05), h = Math.sqrt(l * l - d * d / 4), e = [1, -1].map((q): Point => [(ax + x) / 2 - dy / d * h * q, (ay + y) / 2 + dx / d * h * q]).sort((a, b) => b[1] + b[0] * s * 0.6 - a[1] - a[0] * s * 0.6)[0];
  if (drape) F(`M${e[0] - 1.5} ${e[1] - 1}L${e[0] + (x - e[0]) * 0.75} ${e[1] + (y - e[1]) * 0.75}C${x - s * 1} ${y + 6} ${e[0] + s * 1} ${Math.max(e[1], y) + 9} ${e[0] - s * 2} ${Math.max(e[1], y) + 9}Z`, drape, 0.9);
  for (const [a, b, c, k] of [[[ax, ay], e, sleeve, w], [e, [x, y], skin, w * 0.8]] as [Point, Point, string, number][]) { const q = `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`; L(q, INK, k + 2); L(q, c, k); }
  if (cuff) { const m = Math.atan2(y - e[1], x - e[0]); at(e[0] + (x - e[0]) * 0.72, e[1] + (y - e[1]) * 0.72, m, () => F('M-2 -2.500L1.500 -2.800V2.800L-2 2.500Z', cuff, 0.8)); }
  O(x, y, 1.9, 1.8, skin, 0.9);
}
const mouth = ({ shout = 0 }: Pose, y = 1.4) => { if (shout > 0.05) O(0, y, 1.9, 0.5 + 1.6 * shout, '#7a1f33', 0.8); };
const blush = (c: string) => mir(() => O(7.6, -1.4, 1.9, 1.1, c, 0));
const skull = (skin: string) => { F('M-11 -9C-11 -22 11 -22 11 -9C11 -2 6 3.4 0 4C-6 3.4 -11 -2 -11 -9Z', skin); };   // head: chin at y = 4
const setUp = (canvas: G, ink: string) => { g = canvas; INK = ink; g.save(); g.lineJoin = g.lineCap = 'round'; };

const raven = (x: number, y: number, k: number, flap: number, face = 1) => at(x, y, 0, () => { g.scale(face, 1); F(`M-1 0C-3 ${-3 - flap * 4} -7 ${-5 - flap * 4} -10 ${-4 - flap * 5}C-8 ${-2 - flap * 2} -7 -1 -6 1C-4 0 -3 2 -1 2.500C-3 4 -5 5 -6 6L-1 4.500C2 4.500 4 3 5 1L8 0.300L5 -1C5 -2.500 3 -3 2 -2C3 ${-5 - flap * 4} 5 ${-6 - flap * 4} 7 ${-6 - flap * 5}C4 ${-7 - flap * 4} 1 ${-5 - flap * 3} -1 0Z`, '#1a1524', 0.9); O(4, -1, 0.7, 0.7, '#ff3b57', 0); }, k);
export { F, L, O, arm, at, blush, body, eyes, fade, glow, mir, mouth, orb, raven, ribbon, setUp, skull, star, tilt, wing, g as pen, INK as ink };
