// Shared by the map backdrops in this folder.
import { H, TAU, W } from '../../game/config.ts';

export type G = CanvasRenderingContext2D;
export type Rnd = () => number;
export type Draw = (g: G) => void;

export function sceneShape(g: G, color: string, points: number[][]) {
  g.fillStyle = color; g.beginPath(); g.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) g.lineTo(x, y);
  g.closePath(); g.fill();
}
export function sceneOval(g: G, color: string, x: number, y: number, rx: number, ry: number) {
  g.fillStyle = color; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill();
}
export function sceneLine(g: G, color: string, width: number, points: number[][]) {
  g.strokeStyle = color; g.lineWidth = width; g.lineCap = g.lineJoin = 'round';
  g.beginPath(); g.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) g.lineTo(x, y);
  g.stroke();
}
export const scatter = (rnd: Rnd, n: number, f: (x: number, y: number, rnd: Rnd) => void) => { for (let i = 0; i < n; i++) f(rnd() * W, rnd() * H, rnd); };
export const glowDot = (g: G, x: number, y: number, r: number, inner: string, outer: string) => {
  const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, inner); gr.addColorStop(1, outer);
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
};
export const wiggle = (rnd: Rnd, x: number, y: number, n: number, dx: number, dy?: number) => {
  const p = [[x, y]];
  for (let k = 0; k < n; k++) p.push([x += rnd() * dx * 2 - dx, y += dy ? rnd() * dy : rnd() * dx * 2 - dx]);
  return p;
};
export const placeAll = (g: G, items: [number, number, number, Draw][]) => {
  for (const [x, y, scale, draw] of items) { g.save(); g.translate(x, y); g.scale(scale, scale); draw(g); g.restore(); }
};
