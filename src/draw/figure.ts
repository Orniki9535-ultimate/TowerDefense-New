// Draws a character from its Look with canvas paths, centered on 0,0 in a 56 x 56 box, facing the viewer.
import type { Hat, Look, Weapon } from '../game/types.ts';
import { ART } from './heroes/index.ts';

type G = CanvasRenderingContext2D;
type XY = [number, number];
type Path = (g: G) => void;

export const FIGURE_SIZE = 56;
const OUTLINE = '#2b1d14', VOID = '#120a22', TAU = Math.PI * 2, SIDES = [-1, 1];

const shape = (g: G, path: Path, fill: string, outline = true) => {
  g.beginPath(); path(g); g.fillStyle = fill; g.fill(); if (outline) g.stroke();
};
const line = (g: G, color: string, width: number, ...pts: XY[]) => {
  g.save(); g.strokeStyle = color; g.lineWidth = width; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.restore();
};
// A stick with an outline.
const rod = (g: G, color: string, width: number, ...pts: XY[]) => { line(g, OUTLINE, width + 2, ...pts); line(g, color, width, ...pts); };
const oval = (x: number, y: number, rx: number, ry = rx, rot = 0): Path => g => g.ellipse(x, y, rx, ry, rot, 0, TAU);
const poly = (...pts: XY[]): Path => g => { pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); };
const svg = (g: G, d: string, fill: string, outline = true) => { const p = new Path2D(d); g.fillStyle = fill; g.fill(p); if (outline) g.stroke(p); };
const GLOW = 'rgba(255,255,255,.75)', SHADE = 'rgba(0,0,0,.16)', WOOD = '#8b5a2b';

// A tongue of shadow flame standing on x, y: dark outside, burning inside.
export function tongue(g: G, color: string, x: number, y: number, w: number, h: number, lean = 0) {
  for (const [c, k] of [[VOID, 1], [color, 0.72], ['#f0d9ff', 0.32]] as const) {
    g.fillStyle = c; g.beginPath(); g.moveTo(x - w * k, y); g.quadraticCurveTo(x - w * k, y - h * k * 0.5, x + lean * k, y - h * k);
    g.quadraticCurveTo(x + w * k * 0.4, y - h * k * 0.55, x + w * k, y); g.quadraticCurveTo(x, y + w * k * 0.9, x - w * k, y); g.fill();
  }
}
// The aura behind a figure at time t, in the figure's own coordinates.
export function flames(g: G, color: string, t = 0) {
  g.save(); g.globalAlpha *= 0.85;
  for (let i = 0; i < 8; i++) tongue(g, color, -24.5 + i * 7, 23 - (i % 2) * 3, 4.8, 20 + Math.abs(i - 3.5) * 6 + Math.sin(t * 7 + i * 2.1) * 5, Math.sin(t * 5 + i * 1.7) * 3);
  for (let i = 0; i < 6; i++) { const k = (t * 0.7 + i * 0.37) % 1; g.globalAlpha = (1 - k) * 0.9; g.fillStyle = color; g.fillRect((i * 11) % 54 - 27 + Math.sin(t * 3 + i) * 2, 14 - k * 40, 2.2, 2.2); }
  g.restore();
}

// Held in the hand at (15, 11).
export const WEAPONS: Record<Weapon, (g: G, c: string) => void> = {
  sword(g, c) { shape(g, poly([13, 7], [13, -9], [15.5, -14], [18, -9], [18, 7]), c); line(g, GLOW, 1, [15.5, -9], [15.5, 5]); rod(g, '#facc15', 2, [11, 8], [20, 8]); rod(g, WOOD, 2, [15.5, 9], [15.5, 14]); },
  rapier(g, c) { rod(g, c, 1.8, [15, 9], [23, -17]); shape(g, oval(15.5, 8, 4, 2.6, 0.3), '#facc15'); rod(g, WOOD, 2, [14.5, 10], [13, 14]); },
  greatsword(g, c) { shape(g, poly([12, 7], [13, -18], [17.5, -24], [22, -18], [21, 7]), c); line(g, GLOW, 1.4, [17.3, -18], [16.8, 4]); rod(g, '#44403c', 2.6, [10, 8], [23, 8]); rod(g, WOOD, 2.4, [16.5, 9], [16.5, 17]); },
  daggers(g, c) { for (const s of SIDES) { shape(g, poly([s * 14, 8], [s * 16, -5], [s * 20, 7]), c); rod(g, WOOD, 2, [s * 17, 8], [s * 16, 13]); } },
  knives(g, c) { WEAPONS.daggers(g, c); for (const [x, y, r] of [[-17, -17, -0.6], [0, -22, 0], [17, -17, 0.6]]) { g.save(); g.translate(x, y); g.rotate(r); shape(g, poly([-1.8, 3], [0, -5], [1.8, 3]), c); g.restore(); } },
  spear(g, c) { rod(g, WOOD, 2, [16, 21], [16, -16]); shape(g, poly([12.5, -14], [16, -26], [19.5, -14]), c); },
  axe(g, c) { rod(g, WOOD, 2.2, [16, 20], [16, -15]); svg(g, 'M16 -14C20 -18 25 -16 26 -9C25 -3 20 -2 16 -5Z', c); svg(g, 'M16 -13L11 -10L16 -6Z', c); },
  hammer(g, c) { rod(g, WOOD, 2.4, [16, 20], [16, -9]); shape(g, h => h.roundRect(8, -18, 17, 11, 2), c); line(g, GLOW, 1.4, [10.5, -15.5], [22, -15.5]); },
  club(g, c) { svg(g, 'M14 14L13 -6C12 -15 23 -15 22 -6L18 14Z', c); for (const [x, y] of [[14.5, -8], [20, -9], [17.5, -4]]) shape(g, oval(x, y, 1.2), '#e5e7eb', false); },
  pick(g, c) { rod(g, WOOD, 2.2, [16, 20], [16, -13]); svg(g, 'M6 -8C10 -19 22 -19 26 -8C21 -13 11 -13 6 -8Z', c); },
  scythe(g, c) { rod(g, '#3f3f46', 2, [18, 21], [18, -20]); svg(g, 'M19 -21C10 -28 0 -22 -3 -15C4 -20 12 -20 19 -16Z', c); },
  bow(g, c) { line(g, '#f8fafc', 1, [14, -12], [14, 20]); g.save(); for (const [col, w] of [[OUTLINE, 4.6], [c, 2.6]] as const) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(14, -13); g.quadraticCurveTo(28, 4, 14, 21); g.stroke(); } g.restore(); rod(g, WOOD, 1.4, [9, 4], [25, 4]); shape(g, poly([24, 1.5], [28, 4], [24, 6.5]), '#e5e7eb'); },
  crossbow(g, c) { rod(g, c, 3.4, [16, 17], [16, -5]); g.save(); for (const [col, w] of [[OUTLINE, 4.6], ['#94a3b8', 2.6]] as const) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(6, 1); g.quadraticCurveTo(16, -9, 26, 1); g.stroke(); } g.restore(); shape(g, poly([14, -7], [16, -13], [18, -7]), '#e5e7eb'); },
  sling(g, c) { rod(g, c, 2.6, [16, 17], [16, 6]); rod(g, c, 2.4, [11, -3], [16, 6], [21, -3]); line(g, '#f87171', 1.6, [11, -3], [16, -6], [21, -3]); shape(g, oval(16, -7, 2.6), '#fde047'); },
  staff(g, c) { rod(g, WOOD, 2.2, [16, 21], [16, -9]); shape(g, oval(16, -14, 5.2), c); shape(g, oval(14.4, -15.8, 1.5), GLOW, false); },
  orb(g, c) { g.save(); g.globalAlpha = 0.35; shape(g, oval(17, 2, 9.5), c, false); g.restore(); shape(g, oval(17, 2, 6), c); shape(g, oval(15, 0, 1.8), GLOW, false); },
  flask(g, c) { svg(g, 'M14 -4V1L8.5 11C7.5 14 9 15 11 15H21C23 15 24.5 14 23.5 11L18 1V-4Z', '#e0f2fe'); svg(g, 'M11 8H21L23 12C23 14 22 14.3 21 14.3H11C10 14.3 9 14 9.2 12Z', c, false); rod(g, WOOD, 2, [13.5, -4.5], [18.5, -4.5]); },
  bag(g, c) { svg(g, 'M13 2C5 8 7 18 16 18S27 8 19 2Z', c); rod(g, '#fde68a', 1.4, [12.5, 2.5], [19.5, 2.5]); shape(g, oval(16, 11, 3.6), '#fde047'); },
  fan(g, c) { g.beginPath(); g.moveTo(12, 14); g.arc(12, 14, 16, -1.9, 0); g.closePath(); g.fillStyle = c; g.fill(); g.stroke(); for (const a of [-1.52, -1.14, -0.76, -0.38]) line(g, GLOW, 1.2, [12, 14], [12 + Math.cos(a) * 15, 14 + Math.sin(a) * 15]); },
  drum(g, c) { shape(g, h => h.roundRect(-10, 8, 20, 11, 3), c); line(g, '#fde68a', 1.2, [-9, 10], [-4, 17], [0, 10], [4, 17], [9, 10]); shape(g, oval(0, 8, 10, 3), '#fef3c7'); for (const s of SIDES) { rod(g, WOOD, 1.6, [s * 17, 0], [s * 7, 7]); shape(g, oval(s * 7, 7, 1.8), '#f8fafc'); } },
  lute(g, c) { rod(g, WOOD, 2.6, [6, 12], [22, -7]); shape(g, oval(4, 14, 8, 6, -0.7), c); shape(g, oval(5, 13, 2.2), OUTLINE, false); line(g, '#fef3c7', 0.9, [2, 16], [21, -6]); },
  harp(g, c) { for (const x of [13, 16, 19]) line(g, '#f8fafc', 1, [x, -9], [x, 13]); rod(g, c, 2.6, [10, 16], [10, -10], [16, -7], [24, -12], [22, 3], [10, 16]); },
  lantern(g, c) { rod(g, WOOD, 2, [12, 12], [18, -9], [21, -5]); g.save(); g.globalAlpha = 0.35; shape(g, oval(21, 3, 9), c, false); g.restore(); shape(g, h => h.roundRect(17, -3, 8, 11, 2.5), c); shape(g, oval(21, 3, 2.4, 3.2), '#fffbeb', false); rod(g, OUTLINE, 1, [16.5, -3], [25.5, -3]); },
  shield(g, c) { svg(g, 'M9 -2L18 -5L27 -2V7C27 14 22 18 18 20C14 18 9 14 9 7Z', c); svg(g, 'M18 -1V15C22 13 24 10 24 6V1Z', SHADE, false); shape(g, oval(18, 6, 2.6), '#facc15'); },
  // In the other hand: the level badge covers the lower right of a hero on the board.
  voidblade(g, c) {
    g.save(); g.translate(-18.5, 13); g.rotate(-0.2); g.scale(0.92, 0.92); g.strokeStyle = VOID;
    svg(g, 'M-4.6 -3L-5.6 -28L0 -41L5.6 -28L4.6 -3Z', c); svg(g, 'M-2 -3L-2.4 -27L0 -33L2.4 -27L2 -3Z', '#24133f', false);
    svg(g, 'M-4.6 -3L-5.6 -28L0 -41L-3.4 -27L-2.8 -3Z', '#f3e8ff', false);
    svg(g, 'M-9.5 -7L-7 -1L0 1.5L7 -1L9.5 -7L4 -4.5H-4Z', '#8d7bb8'); line(g, VOID, 4.4, [0, 1], [0, 10]); line(g, '#6d28d9', 2, [0, 2], [0, 9]);
    shape(g, oval(0, 4, 3.4, 3), '#3d3160'); shape(g, poly([-2.4, 10], [0, 7.6], [2.4, 10], [0, 13]), '#8d7bb8'); g.restore();
  },
};

// Drawn over the head: a circle of radius 13 at (0, -5).
const HATS: Record<Hat, (g: G, c: string, trim: string) => void> = {
  wizard(g, c, trim) { svg(g, 'M-10 -11C-7 -20 -3 -26 7 -28C5 -23 8 -17 10 -11Z', c); shape(g, oval(0, -11, 17, 4), c); line(g, trim, 2.2, [-9, -13.5], [0, -12], [9, -13.5]); },
  hood(g, c) { svg(g, 'M-14 5C-18 -12 -10 -21 0 -23C10 -21 18 -12 14 5C12 -1 13 -10 0 -12C-13 -10 -12 -1 -14 5Z', c); },
  helm(g, c, trim) { svg(g, 'M-14 -5C-14 -23 14 -23 14 -5L10 -8H-10Z', c); shape(g, poly([-2, -19], [2, -19], [2, -3], [0, -1], [-2, -3]), trim); },
  plume(g, c, trim) { svg(g, 'M-1 -18C-4 -29 10 -30 15 -20C10 -23 5 -22 2 -17Z', trim); HATS.helm(g, c, trim); },
  horned(g, c, trim) { for (const s of SIDES) shape(g, poly([s * 9, -13], [s * 21, -25], [s * 14, -8]), '#f5ead6'); HATS.helm(g, c, trim); },
  horns(g, c) { for (const s of SIDES) svg(g, `M${s * 4} -15C${s * 6} -20 ${s * 10} -21 ${s * 11} -27C${s * 17} -20 ${s * 15} -14 ${s * 10} -11Z`, c); },
  crown(g, c, trim) { shape(g, poly([-10, -13], [-12, -25], [-5, -20], [0, -27], [5, -20], [12, -25], [10, -13]), c); shape(g, oval(0, -17, 2), trim); },
  band(g, c) { svg(g, 'M-13 -10Q0 -15 13 -10L13 -6Q0 -11 -13 -6Z', c); svg(g, 'M12 -9L19 -12L17 -8L20 -4L12 -6Z', c); },
  feather(g, c, trim) { svg(g, 'M8 -17C10 -26 17 -28 20 -27C18 -21 15 -16 10 -14Z', trim); svg(g, 'M-15 -10C-14 -22 9 -24 14 -11C5 -14 -7 -13 -15 -10Z', c); },
  goggles(g, c) { svg(g, 'M-13 -11Q0 -16 13 -11L13 -8Q0 -13 -13 -8Z', c); for (const s of SIDES) { shape(g, oval(s * 5, -12, 4.4), c); shape(g, oval(s * 5, -12, 2.7), '#a5f3fc', false); } },
  tophat(g, c, trim) { shape(g, h => h.roundRect(-9, -27, 18, 16, 2), c); line(g, trim, 2.6, [-8, -14.5], [8, -14.5]); shape(g, oval(0, -11, 15, 3), c); },
  turban(g, c, trim) { svg(g, 'M-14 -7C-17 -22 17 -22 14 -7C6 -12 -6 -12 -14 -7Z', c); line(g, SHADE, 1.6, [-11, -11], [2, -18]); line(g, SHADE, 1.6, [-3, -11], [10, -16]); shape(g, oval(0, -13, 2.4), trim); },
  nemes(g, c) { svg(g, 'M-12 -10C-10 -22 10 -22 12 -10L18 10H11L11 -6Q0 -12 -11 -6V10H-18Z', c); for (const s of SIDES) for (const y of [-3, 1, 5]) line(g, '#facc15', 1.6, [s * 12.5, y], [s * (15 + y / 6), y + 0.5]); shape(g, poly([-2, -13], [0, -24], [2, -13]), '#facc15'); },
  fin(g, c) { svg(g, 'M-3 -15C-6 -23 -1 -28 6 -28C3 -24 6 -19 4 -15Z', c); for (const s of SIDES) shape(g, poly([s * 12, -7], [s * 20, -11], [s * 18, -4], [s * 20, 1], [s * 12, 0]), c); },
  mushroom(g, c) { svg(g, 'M-19 -8C-19 -32 19 -32 19 -8C8 -12 -8 -12 -19 -8Z', c); for (const [x, y, r] of [[-9, -16, 3], [2, -21, 3.4], [11, -14, 2.4]]) shape(g, oval(x, y, r), 'rgba(255,255,255,.85)', false); },
  leaves(g, c) { for (const [x, y, r] of [[-11, -14, 7], [11, -14, 7], [0, -19, 8.5]]) shape(g, oval(x, y, r), c); shape(g, oval(0, -14, 9, 5), c, false); },
};

function hairBack(g: G, l: Look) {
  if (l.style === 'long') svg(g, 'M-14 -8C-18 6 -16 12 -17 17C-10 19 10 19 17 17C16 12 18 6 14 -8Z', l.hair!);
  if (l.style === 'buns') for (const s of SIDES) shape(g, oval(s * 11, -17, 6), l.hair!);
  if (l.style === 'bob') svg(g, 'M-14 -8C-17 2 -15 6 -14 8H14C15 6 17 2 14 -8Z', l.hair!);
}
function hairFront(g: G, l: Look) {
  if (!l.style) return;
  if (l.style === 'spiky') svg(g, 'M-14 -4L-18 -12L-13 -13L-14 -21L-6 -18L-2 -26L3 -19L11 -23L11 -15L18 -13L14 -4L9 -10L4 -7L0 -11L-5 -7L-9 -10Z', l.hair!);
  else svg(g, 'M-13.5 -3C-16 -22 16 -22 13.5 -3C12 -8 8 -10 4 -11C0 -7 -8 -7 -11 -8Z', l.hair!);
}

function face(g: G, l: Look) {
  const eye = l.eyes || OUTLINE;
  if (l.face === 'skull') {
    for (const s of SIDES) { shape(g, oval(s * 5, -3, 3.6, 4), OUTLINE, false); if (l.eyes) shape(g, oval(s * 5, -3, 1.5), l.eyes, false); }
    shape(g, poly([-1.4, 2], [0, -0.5], [1.4, 2]), OUTLINE, false);
    for (const x of [-3, 0, 3]) line(g, OUTLINE, 1, [x, 4], [x, 6.5]);
    return;
  }
  if (l.face === 'visor') {
    shape(g, oval(0, -2, 11, 6), '#1c1917'); for (const s of SIDES) shape(g, oval(s * 4.5, -2, 2.4, 1.7, s * 0.3), eye, false);
    return;
  }
  if (l.face === 'beak') {
    for (const s of SIDES) { shape(g, oval(s * 5, -4, 3.6), '#44403c'); shape(g, oval(s * 5, -4, 1.8), '#bef264', false); }
    svg(g, 'M-4 -1Q0 -3 4 -1L1 13Q0 14 -1 13Z', '#d6d3d1');
    return;
  }
  const angry = l.face === 'evil' || l.face === 'bandage';
  for (const s of SIDES) {
    if (angry) { shape(g, oval(s * 5, -3, 3.4, 3.2), '#fff'); shape(g, oval(s * 4.4, -2.6, 1.7), eye, false); line(g, OUTLINE, 2, [s * 9, -8.5], [s * 2, -5.5]); continue; }
    shape(g, oval(s * 5, -2.5, 2.5, 3.5), eye, false); shape(g, oval(s * 5 - 0.8, -4, 1), '#fff', false);
    shape(g, oval(s * 9, 2, 2.2, 1.4), 'rgba(244,114,182,.5)', false);
  }
  if (l.face === 'bandage') { for (const [a, b] of [[-11, -9], [2, 4], [6, 5]]) line(g, l.trim, 1.6, [-11, a], [11, b]); return; }
  if (l.beard) return;
  line(g, OUTLINE, 1.3, ...(angry ? [[-3.5, 4.5], [0, 3], [3.5, 4.5]] : [[-2.2, 3], [0, 4.2], [2.2, 3]]) as XY[]);
  if (angry || l.fangs) for (const s of SIDES) shape(g, poly([s * 1.2, 3.6], [s * 3, 3.6], [s * 2.1, 6.4]), '#fff', false);
}

function wings(g: G, color: string) {
  for (const s of SIDES) svg(g, `M${s * 8} 8C${s * 14} -10 ${s * 22} -16 ${s * 28} -14C${s * 25} -9 ${s * 28} -5 ${s * 26} -2C${s * 23} 0 ${s * 25} 5 ${s * 22} 7C${s * 18} 7 ${s * 16} 12 ${s * 8} 12Z`, color);
}

function person(g: G, l: Look) {
  if (l.cape) svg(g, 'M-9 6C-16 12 -18 19 -19 24H19C18 19 16 12 9 6Z', l.cape);
  hairBack(g, l);
  for (const s of SIDES) shape(g, oval(s * 5, 22, 4.4, 3), '#44342a');
  for (const s of SIDES) shape(g, oval(s * 11.5, 12, 3.6, 5, -s * 0.5), l.outfit);
  svg(g, 'M-8 6L-11 20Q0 24 11 20L8 6Z', l.outfit);
  svg(g, 'M-10.4 17L-11 20Q0 24 11 20L10.4 17Q0 21 -10.4 17Z', l.trim, false);
  svg(g, 'M-4 7L0 13L4 7Z', l.trim, false);
  for (const s of SIDES) shape(g, oval(s * 14, 14.5, 2.8), l.skin);
  if (l.ears) for (const s of SIDES) shape(g, poly([s * 11, -8], [s * 22, -10], [s * 12, 1]), l.skin);
  shape(g, oval(0, -5, 13.5, 12.5), l.skin);
  if (l.beard) svg(g, 'M-12 -1C-12 14 -4 15 0 18C4 15 12 14 12 -1C8 4 5 2 0 2.5C-5 2 -8 4 -12 -1Z', l.beard);
  face(g, l);
  hairFront(g, l);
}
function ghost(g: G, l: Look) {
  svg(g, 'M-13 -6C-13 -23 13 -23 13 -6C13 6 17 13 15 22L9 17L5 23L0 17L-5 23L-9 17L-15 22C-17 13 -13 6 -13 -6Z', l.skin);
  svg(g, 'M-14 9C-15 15 -15 18 -15 22L-9 17L-5 23L0 17L5 23L9 17L15 22C15 18 15 15 14 9Q0 14 -14 9Z', SHADE, false);
  for (const s of SIDES) shape(g, oval(s * 14, 8, 4, 2.8, s * 0.5), l.skin);
  face(g, l);
}
function golem(g: G, l: Look) {
  for (const s of SIDES) shape(g, h => h.roundRect(s * 8 - 5, 14, 10, 10, 3), l.outfit);
  for (const s of SIDES) { shape(g, h => h.roundRect(s * 19 - 6, -3, 12, 13, 5), l.outfit); shape(g, h => h.roundRect(s * 20 - 5.5, 8, 11, 10, 4), l.skin); }
  shape(g, h => h.roundRect(-15, -17, 30, 35, 9), l.skin);
  svg(g, 'M-15 8V9C-15 15 -11 18 -6 18H6C11 18 15 15 15 9V8Q0 13 -15 8Z', SHADE, false);
  line(g, l.trim, 1.8, [-10, 7], [-5, 10], [-7, 15]); line(g, l.trim, 1.8, [11, 5], [6, 9], [8, 14]);
  for (const s of SIDES) { shape(g, oval(s * 5.5, -4, 3.6, 2.8), '#1c1917'); shape(g, oval(s * 5.5, -4, 2, 1.6), l.eyes || '#fff', false); line(g, OUTLINE, 2.4, [s * 10, -10], [s * 2, -7]); }
  line(g, OUTLINE, 2, [-4, 3], [4, 3]);
}

// Everything is hidden under plate: tattered cape, layered armor, and a horned helm with only a lit visor inside.
function knight(g: G, l: Look) {
  const metal = l.skin, plate = l.outfit;
  g.strokeStyle = VOID; g.lineWidth = 1.3;            // finer than usual, or the plates blur together on the board
  svg(g, 'M-9 3C-19 7 -24 14 -28 25L-22 22L-19 28L-14 23L-8 27L0 23L8 27L14 23L19 28L22 21L28 24C25 14 19 7 9 3Z', l.cape!);
  for (const s of SIDES) { line(g, l.trim, 1, [s * 14, 11], [s * 19, 26]); line(g, 'rgba(0,0,0,.3)', 2, [s * 11, 12], [s * 13.5, 22]); }
  for (const s of SIDES) {
    shape(g, poly([s * 1, 15], [s * 8, 15], [s * 10.5, 25], [s * 1.5, 25]), plate);
    shape(g, poly([s * 2.5, 19], [s * 5.5, 16], [s * 8.5, 19], [s * 6, 23.5]), metal);
  }
  for (const s of SIDES) { shape(g, oval(s * 13, 11, 3.4, 5, -s * 0.4), plate); shape(g, poly([s * 11.5, 11], [s * 18, 9.5], [s * 17, 16.5], [s * 12.5, 16.5]), metal); }
  svg(g, 'M-9 4L-9 13L-6 18H6L9 13L9 4Z', plate);
  for (const s of SIDES) shape(g, poly([s * 1, 14], [s * 8, 13], [s * 10, 20], [s * 4, 21]), l.hatCol!);
  svg(g, 'M-7.5 6L0 9L7.5 6L6 12L0 15.5L-6 12Z', metal); svg(g, 'M0 9L7.5 6L6 12L0 15.5Z', 'rgba(0,0,0,.28)', false);
  shape(g, poly([-2.6, 15], [0, 12.4], [2.6, 15], [0, 22]), l.trim);
  for (const s of SIDES) {
    shape(g, poly([s * 7, 9], [s * 17, 8], [s * 14, 13], [s * 8, 12]), l.hatCol!);
    shape(g, poly([s * 5, 6], [s * 11, 1], [s * 22, 0], [s * 18, 8.5], [s * 8, 10]), plate); line(g, metal, 1.5, [s * 9, 8], [s * 17, 7], [s * 20.5, 1.6]);
  }
  for (const s of SIDES) {
    svg(g, `M${s * 8} -13C${s * 14} -14 ${s * 17} -19 ${s * 13} -29C${s * 22} -23 ${s * 21} -9 ${s * 11} -5Z`, metal);
    line(g, 'rgba(255,255,255,.35)', 1.1, [s * 16.6, -22], [s * 17.6, -17], [s * 15, -12]);
    shape(g, poly([s * 11, -4], [s * 17, -1], [s * 11, 5]), metal);
  }
  svg(g, 'M-13 -3C-14 -21 14 -21 13 -3L10 4.5L0 11L-10 4.5Z', l.hatCol!); svg(g, 'M0 -16C9 -16 14 -11 13 -3L10 4.5L0 11Z', 'rgba(0,0,0,.2)', false);
  svg(g, 'M-11 -5.5L0 -1L11 -5.5L9.5 3L0 8L-9.5 3Z', '#0b0616', false);
  for (const s of SIDES) {
    const eye = poly([s * 1.4, 2], [s * 10, -4], [s * 9, 1.8], [s * 3.6, 4.4]);
    g.save(); g.globalAlpha *= 0.4; shape(g, oval(s * 5.6, 0.5, 5.4, 3.6, -s * 0.5), l.eyes!, false); g.restore();
    shape(g, eye, l.eyes!, false); line(g, '#fff', 1, [s * 4, 1.8], [s * 7.6, -0.6]);
  }
  svg(g, 'M-7.5 4.6L0 5L7.5 4.6L0 11Z', metal);
  svg(g, 'M-12.8 -7L-3 -4.5L0 1L3 -4.5L12.8 -7L11 -3L0 3.4L-11 -3Z', metal);
  shape(g, poly([-2.8, -11], [0, -27], [2.8, -11], [0, -2]), metal); shape(g, poly([0, -26], [2.6, -11], [0, -3]), 'rgba(0,0,0,.25)', false);
}

// `flame` = false leaves the burning aura out, for callers that animate it themselves.
export function drawFigure(g: G, l: Look, flame = true) {
  const art = ART.get(l); if (art) return art(g);
  g.save();
  g.lineWidth = 1.6; g.strokeStyle = OUTLINE; g.lineJoin = g.lineCap = 'round';
  if (l.flame && flame) flames(g, l.flame);
  if (l.wings) wings(g, l.wings);
  if (l.halo) { g.save(); g.strokeStyle = l.halo; g.lineWidth = 2; g.beginPath(); g.arc(0, -5, 19, 0, TAU); g.stroke(); g.restore(); }
  (l.shape === 'ghost' ? ghost : l.shape === 'golem' ? golem : l.shape === 'knight' ? knight : person)(g, l);
  if (l.hat) HATS[l.hat](g, l.hatCol!, l.trim);
  if (l.weapon) WEAPONS[l.weapon](g, l.weaponCol!);
  g.restore();
}
