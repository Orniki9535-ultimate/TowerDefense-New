// The splash: the screen fades to black, a full illustration of the hero fades in, and the skill's name lands on it.
// The hero is painted once (pose, form shadow, rim light) and kept; only the backdrop, the camera and the sparks are live.
import type { Element, Point, Unit } from '../../game/types.ts';
import type { G } from './kit.ts';
import { H, TAU, W, actor, alpha, at, bolt, disc, flash, glow, line, many, mix, out, path, poly, rays, ring, rnd, seg, title } from './kit.ts';
import { perform } from './rig.ts';
import { HIT, SPLASH } from './time.ts';

type Backdrop = (g: G, t: number) => void;
const TONE: Record<Element, string> = { light: '#ffd76a', dark: '#a874ff', fire: '#ff7a3c', ice: '#6fd0ff', thunder: '#ffe04a' };
const CX = 180, CY = 178;
const spark4 = (g: G, x: number, y: number, r: number, c: string, a = 0) => at(g, x, y, r, a, () => path(g, c, 'M0 -1Q.1 -.1 1 0Q.1 .1 0 1Q-.1 .1 -1 0Q-.1 -.1 0 -1Z'));
const plume = (g: G, x: number, y: number, s: number, r: number, c: string) => at(g, x, y, s, r, () => path(g, c, 'M0 -11C5 -4 4 5 0 11C-4 5 -5 -4 0 -11Z'));
const moon = (g: G, r: number, c: string, c2: string, spots: string) => { glow(g, CX, CY - 20, r * 1.75, c, 0.55); disc(g, CX, CY - 20, r, c); disc(g, CX + 10, CY - 12, r * 0.87, c2); for (const [x, y, q] of [[-0.42, -0.35, 0.17], [0.4, -0.5, 0.1], [0.55, 0.2, 0.2], [-0.6, 0.3, 0.12]]) disc(g, CX + x * r, CY - 20 + y * r, q * r, spots); };
const bird = (g: G, x: number, y: number, s: number, a: number, f: number, c: string) => at(g, x, y, s, a, () => path(g, c, `M9 0L4 -2.500C2 ${-6 - f * 5} -3 ${-10 - f * 7} -9 ${-9 - f * 8}C-7 -6 -5 -4 -3 -1L-11 1L-4 3C-5 ${6 + f * 5} -7 ${8 + f * 7} -10 ${9 + f * 8}C-4 ${9 + f * 6} 2 ${6 + f * 4} 4 2.500Z`));
const blaze = (g: G, t: number, c: string, lit: string, n = 13, h = 210) => { for (const [q, k] of [[c, 1], [lit, 0.55]] as const) many(n, (i, a, b) => { const x = (i + 0.5) * (W + 60) / n - 30, z = h * k * (0.55 + b * 0.6) * (1 + 0.1 * Math.sin(t * 7 + i * 2)), s = Math.sin(t * 4 + i * 1.7) * 14, w = 26 * (0.6 + k * 0.4); path(g, q, `M${x - w} ${H + 10}C${x - w} ${H - z * 0.4} ${x + s - 6} ${H - z * 0.6} ${x + s} ${H - z}C${x + s + 8} ${H - z * 0.55} ${x + w} ${H - z * 0.4} ${x + w} ${H + 10}Z`); }); };
const shards = (g: G, t: number, c: string, lit: string, n = 15) => many(n, (i, a, b) => { const m = i * TAU / n + 0.1, r0 = 70, r = 190 + b * 110 + Math.sin(t * 2 + i) * 5, d = 0.05 + a * 0.05, p = (q: number, z: number): Point => [CX + Math.cos(q) * z, CY + Math.sin(q) * z]; poly(g, c, p(m - d, r0), p(m - d, r * 0.82), p(m, r), p(m + d, r * 0.8), p(m + d, r0)); poly(g, lit, p(m - d, r0), p(m - d, r * 0.82), p(m, r), p(m - d * 0.2, r * 0.7)); });
const dial = (g: G, t: number, c: string, r = 165) => { for (const [k, w] of [[1, 3], [0.9, 1.2], [0.62, 1.6]]) ring(g, CX, CY, r * k, w, c); for (const o of [0, Math.PI / 4]) line(g, c, 1.2, ...[0, 1, 2, 3, 0].map((i): Point => [CX + Math.cos(t * 0.3 + o + i * TAU / 4) * r * 0.9, CY + Math.sin(t * 0.3 + o + i * TAU / 4) * r * 0.9])); many(24, i => { const m = i * TAU / 24 - t * 0.2; disc(g, CX + Math.cos(m) * r * 0.95, CY + Math.sin(m) * r * 0.95, i % 6 ? 1.8 : 5, c); }); };

// What stands behind each hero, on black.
const BACK: Record<string, Backdrop> = {
  'eclipse-queen'(g, t) { rays(g, CX, CY - 40, 30, '#ffc94d', t * 0.06, 0.3, 420); glow(g, CX, CY - 40, 260, '#ffb93c', 0.6); many(34, (i, a) => { const m = i * TAU / 34 + t * 0.1, r = 166 + a * 40 + Math.sin(t * 6 + i * 2) * 6; poly(g, '#ffe28a', ...[[-0.06, 146], [0, r], [0.06, 146]].map(([d, q]): Point => [CX + Math.cos(m + d) * q, CY - 40 + Math.sin(m + d) * q])); }); disc(g, CX, CY - 40, 148, '#1a0a3c'); ring(g, CX, CY - 40, 147, 5, '#fff3c4'); spark4(g, CX + 106, CY - 144, 40 + Math.sin(t * 7) * 6, '#ffffff', t * 0.3); },
  'holy-king'(g, t) { rays(g, CX, CY - 30, 26, '#ffdf86', t * 0.05, 0.4, 420); glow(g, CX, CY - 30, 250, '#ffb93c', 0.7); for (let i = 0; i < 9; i++) { const m = (i - 4) * 0.36 + Math.sin(t) * 0.01; at(g, CX, CY + 40, 1, m, () => { path(g, '#8a5510', 'M-15 -90H15V-232L0 -262L-15 -232Z'); path(g, i % 2 ? '#e0a02c' : '#ffd766', 'M-12 -90H12V-230L0 -256L-12 -230Z'); path(g, '#fff3c4', 'M-3 -90H3V-226H-3Z'); }); } ring(g, CX, CY - 40, 118, 6, '#fff3c4'); },
  'raven-illusionist'(g, t) { moon(g, 158, '#ff4f5c', '#e33346', '#b92036'); many(26, (i, a, b, e) => { const m = a * TAU + t * (0.5 + b * 0.5), r = 120 + b * 110; bird(g, CX + Math.cos(m) * r, CY - 10 + Math.sin(m) * r * 0.9, 1.3 + e * 2, m + 1.5, Math.sin(t * 12 + i), i % 4 ? '#0d0610' : '#7d1230'); }); },
  'seal-champion'(g, t) { glow(g, CX, CY - 10, 260, '#2f8fff', 0.7); dial(g, t, '#4aa8ff', 178); at(g, CX, CY - 24, 2.75, 0.2, () => path(g, '#dff4ff', 'M18 -57A60 60 0 1 0 57 20A48 48 0 1 1 18 -57Z')); },
  'abyss-knight'(g, t) { moon(g, 140, '#b18cff', '#9468ec', '#7748cc'); at(g, CX, CY - 20, 1, -0.5, () => { path(g, '#000000', 'M-240 -5L240 -1V5L-240 1Z'); }); blaze(g, t, '#3b1478', '#8b3df0'); },
  'fortune-teller'(g, t) { glow(g, CX, CY, 240, '#a855f7', 0.7); for (let i = 0; i < 7; i++) at(g, CX, CY + 70, 1, (i - 3) * 0.42 + Math.sin(t * 1.2) * 0.02, () => { path(g, '#f3c65a', 'M-37 -138H37V-258H-37Z'); path(g, i % 2 ? '#4c1d95' : '#7e22ce', 'M-32 -143H32V-253H-32Z'); ring(g, 0, -198, 20, 2.500, '#f3c65a'); spark4(g, 0, -198, 17, '#fff3c4', t + i); }); },
  'glacier-lancer'(g, t) { glow(g, CX, CY, 260, '#38bdf8', 0.6); shards(g, t, '#1c78b8', '#bfeaff'); },
  'high-priestess'(g, t) { rays(g, CX, CY - 30, 24, '#fff3c4', t * 0.05, 0.4, 420); glow(g, CX, CY - 30, 230, '#ffe08a', 0.7); for (const e of [-1, 1]) for (let i = 0; i < 9; i++) { const m = -0.95 + i * 0.2 + Math.sin(t * 1.6) * 0.02; g.save(); g.translate(CX, CY + 10); g.scale(e, 1); g.rotate(m); path(g, i % 2 ? '#fff8e0' : '#ffe6a6', `M30 -12C90 -26 ${170 - i * 6} -18 ${212 - i * 9} 4C${160 - i * 5} 18 80 16 30 10Z`); g.restore(); } ring(g, CX, CY - 40, 100, 6, '#ffffff'); },
  'meteor-warlock'(g, t) { glow(g, CX, CY + 60, 280, '#ff5a1e', 0.6); many(9, (i, a, b, e) => { const q = (t * 0.35 + a) % 1, x = 420 - q * 420 + b * 160 - 90, y = -90 + q * 470 * (0.7 + e * 0.5), r = 12 + e * 26; poly(g, '#ff7a2c', [x - r * 0.8, y - r * 0.5], [x + r * 5, y - r * 6], [x + r * 0.7, y + r * 0.7]); poly(g, '#ffd76a', [x - r * 0.5, y - r * 0.4], [x + r * 3, y - r * 3.6], [x + r * 0.4, y + r * 0.5]); disc(g, x, y, r, '#4a1a10'); disc(g, x - r * 0.2, y + r * 0.2, r * 0.7, '#ffb347'); }); blaze(g, t, '#7a1c08', '#ff6a1f', 13, 130); },
  'sand-warden'(g, t) { glow(g, CX, CY - 30, 260, '#f59e0b', 0.6); disc(g, CX, CY - 30, 135, '#ffcf6b'); disc(g, CX, CY - 30, 116, '#f7a93a'); for (const [x, y, s, c] of [[52, 330, 150, '#7a3d10'], [308, 330, 170, '#8f4a14'], [180, 340, 120, '#5c2c0a']] as const) { poly(g, c, [x - s, y + 90], [x, y - s * 0.7], [x + s, y + 90]); poly(g, 'rgba(255,214,130,.35)', [x - s, y + 90], [x, y - s * 0.7], [x - s * 0.15, y + 90]); } for (let i = 0; i < 6; i++) ring(g, CX, 300 - i * 34, 210 - i * 18 + Math.sin(t * 3 + i) * 10, 5, i % 2 ? 'rgba(255,214,130,.55)' : 'rgba(245,158,11,.5)', 0.16); },
  'songstress'(g, t) { for (const [c, o, y] of [['#0e7490', 0, 90], ['#14b8a6', 1.4, 150], ['#7c6cf0', 2.6, 210], ['#5eead4', 4, 120]] as const) alpha(g, 0.6, () => { const p = (i: number): Point => [i * 8 - 40, y + Math.sin(i * 0.16 + t * 1.4 + o) * 44], P = Array.from({ length: 60 }, (_, i) => p(i)); poly(g, c, ...P, ...P.toReversed().map(([x, v], i): Point => [x, v + 34 + 26 * Math.sin(i * 0.13 + o)])); }); many(9, (i, a, b, e) => at(g, a * W, 40 + ((b * 330 - t * 30) % 330 + 330) % 330, 1.2 + e, Math.sin(t * 2 + i) * 0.3, () => path(g, '#d9fff6', 'M-2 6A5 4 0 1 0 3 9V-9L12 -6V-11L0 -15V5Z'))); },
  'spirit-medium'(g, t) { glow(g, CX, CY, 250, '#38c8d8', 0.5); dial(g, t, 'rgba(251,146,60,.85)', 150); many(9, (i, a, b, e) => { const m = i * TAU / 9 + t * 0.5, x = CX + Math.cos(m) * 160, y = CY + Math.sin(m) * 150, r = 17 + e * 12; at(g, x, y, r / 10, Math.sin(t * 3 + i) * 0.2, () => { path(g, i % 2 ? '#8be9f2' : '#ffc28a', 'M-10 0A10 10 0 0 1 10 0C10 9 6 14 0 25C-1 18 -9 12 -10 0Z'); disc(g, -3.500, -1, 1.7, '#1a1430'); disc(g, 3.500, -1, 1.7, '#1a1430'); }); }); },
  'star-sage'(g, t) { glow(g, CX, CY - 20, 260, '#6d5cff', 0.6); dial(g, t, '#8f86ff', 172); const p = [[40, 250], [70, 110], [140, 48], [210, 90], [296, 40], [326, 160], [290, 270]] as Point[]; line(g, '#ffe9a6', 2, ...p); p.forEach(([x, y], i) => spark4(g, x, y, 15 + Math.sin(t * 4 + i) * 4, '#ffffff')); },
  'vampire-lord'(g, t) { moon(g, 152, '#e02424', '#b91c1c', '#8f1414'); many(18, (i, a, b, e) => { const m = a * TAU + t * 0.6, r = 130 + b * 90, f = Math.sin(t * 10 + i) * 3; at(g, CX + Math.cos(m) * r, CY - 10 + Math.sin(m) * r * 0.8, 1 + e * 1.5, 0, () => path(g, '#12060a', `M0 -3L2 -6L3 -2C7 ${-8 - f} 13 ${-7 - f} 17 ${-3 - f}C13 -3 12 0 11 3C8 0 6 1 4 4L0 7L-4 4C-6 1 -8 0 -11 3C-12 0 -13 -3 -17 ${-3 - f}C-13 ${-7 - f} -7 ${-8 - f} -3 -2L-2 -6Z`)); }); },
  'voltstep'(g, t) { glow(g, CX, CY, 260, '#2f6dff', 0.65); for (const [a, b] of [[[40, -20], [96, 420]], [[330, -20], [250, 420]], [[180, -20], [20, 330]], [[230, -20], [360, 260]]] as [Point, Point][]) bolt(g, a, b, t * 0.6, 4.500, '#4f8dff', 30, 9); },
};
const ELEMENT: Record<Element, Backdrop> = {
  light: (g, t) => { rays(g, CX, CY - 20, 22, '#ffe08a', t * 0.06, 0.45, 420); many(12, (i, a, b, e) => spark4(g, a * W, b * 330, 8 + e * 16 + Math.sin(t * 5 + i) * 3, '#fff3c4')); },
  dark: (g, t) => { moon(g, 130, '#8d6be0', '#7450c8', '#5c3aa8'); blaze(g, t, '#241046', '#5b2bb0', 13, 130); },
  fire: (g, t) => blaze(g, t, '#8f1f0a', '#ff7a2c', 13, 250), ice: (g, t) => shards(g, t, '#1c6ea8', '#a8e2ff', 12),
  thunder: (g, t) => { for (const [a, b] of [[[60, -20], [110, 420]], [[320, -20], [240, 420]]] as [Point, Point][]) bolt(g, a, b, t * 0.6, 4, '#e0a800', 30, 9); },
};

// Moment of the hero's own performance to paint, and framing: [time, scale, x, y, tilt].
const SHOT: Record<string, number[]> = {
  'eclipse-queen': [1.1, 5.4, 172, 212, -0.05], 'holy-king': [1.4, 5, 160, 232, -0.06], 'raven-illusionist': [1, 5.3, 180, 210, 0.05], 'seal-champion': [1.88, 5.2, 176, 212, 0.12],
  'abyss-knight': [1.05, 4.7, 158, 214, -0.06], 'voltstep': [1.9, 5, 172, 206, -0.1], 'spirit-medium': [1.85, 5, 178, 206, 0.05], 'star-sage': [1.9, 4.8, 178, 214, -0.05], 'high-priestess': [HIT, 4.8, 174, 212, -0.05],
};
// Finished illustrations, used full-bleed in place of the painted hero: [file, camera from, camera to], camera = [x, y, zoom], x and y as shares of the picture.
type Camera = [number, number, number];
const PICTURE: Record<string, { file: URL; from: Camera; to: Camera; img?: HTMLImageElement }> = {
  'abyss-knight': { file: new URL('./splash-abyss-knight.webp', import.meta.url), from: [0.6, 0.4, 1.32], to: [0.5, 0.5, 1.03] },
};
// Fetch what these heroes' splashes need, so it is there when they first cast.
export function preload(ids: string[]) {
  const font = new FontFace('Kanit', `url(${new URL('./kanit.woff2', import.meta.url).href})`, { style: 'italic', weight: '600 800' });
  font.load().then(f => document.fonts.add(f), () => { /* the system font stands in */ });
  for (const id of ids) { const p = PICTURE[id]; if (p && !p.img) { p.img = new Image(); p.img.src = p.file.href; } }
}
function picture(g: G, img: HTMLImageElement, a: Camera, b: Camera, t: number) {
  const k = out(seg(t, 0.1, SPLASH)), [x, y, z] = a.map((v, i) => mix(v, b[i], k)), s = Math.max(W / img.naturalWidth, H / img.naturalHeight) * z, w = img.naturalWidth * s, h = img.naturalHeight * s;
  g.drawImage(img, Math.min(0, Math.max(W - w, W / 2 - x * w)), Math.min(0, Math.max(H - h, H / 2 - y * h)), w, h);
}
const art = new Map<string, HTMLCanvasElement>(), Q = 2;
function paint(u: Unit) {
  const done = art.get(u.id); if (done) return done;
  const [when, s, x, y, tilt] = SHOT[u.id] ?? [u.rarity > 3 ? HIT : 0.42, 4.9, 176, 208, -0.07], w = (W + 80) * Q, h = (H + 80) * Q, tone = TONE[u.element!];
  const sheet = (): [HTMLCanvasElement, G] => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!]; }, [c, g] = sheet(), [r, q] = sheet(), over = (k: G, m: GlobalCompositeOperation, f: (k: G) => void) => { k.save(); k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = m; f(k); k.restore(); };
  g.scale(Q, Q); g.translate(40, 40); perform(u, when, u.rarity < 4); actor(g, u.look, x, y, s, { rot: tilt, bare: 'splash' });
  const rim = (dx: number, dy: number, color: string) => { q.clearRect(0, 0, w, h); q.drawImage(c, 0, 0); over(q, 'destination-out', k => k.drawImage(c, dx * Q, dy * Q)); over(q, 'source-in', k => { k.fillStyle = color; k.fillRect(0, 0, w, h); }); };
  rim(-4, 5, '#ffffff'); const [key, k1] = sheet(); k1.drawImage(r, 0, 0); rim(7, -2, tone);
  over(g, 'source-atop', k => {                      // form shadow falling away from the key light, then the two rims
    const v = k.createLinearGradient(w * 0.75, h * 0.1, w * 0.2, h * 0.95); v.addColorStop(0, 'rgba(255,255,255,.16)'); v.addColorStop(0.35, 'rgba(10,4,30,0)'); v.addColorStop(1, 'rgba(10,4,30,.72)'); k.fillStyle = v; k.fillRect(0, 0, w, h);
    k.globalAlpha = 0.85; k.drawImage(r, 0, 0); k.globalAlpha = 0.75; k.drawImage(key, 0, 0);
  });
  art.set(u.id, c); return c;
}

export function splash(g: G, u: Unit, t: number) {
  const tone = TONE[u.element!], show = seg(t, 0.12, 0.45) * (1 - seg(t, SPLASH - 0.28, SPLASH - 0.06)), in1 = out(seg(t, 0.1, 0.75)), pic = PICTURE[u.id], img = pic?.img;
  g.fillStyle = '#000000'; g.fillRect(0, 0, W, H);
  if (show) {
    if (pic && img?.naturalWidth) picture(g, img, pic.from, pic.to, t); else {            // until a picture has loaded, the painted hero stands in
      at(g, CX, CY, mix(1.16, 1.02, in1), 0, () => { g.translate(-CX, -CY); if (BACK[u.id]) BACK[u.id](g, t); else { glow(g, CX, CY, 260, u.aura, 0.55); ELEMENT[u.element!](g, t); } });
      const v = g.createRadialGradient(CX, CY, 90, CX, CY + 10, 270); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.92)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
      const s = mix(0.9, 1, in1) + t * 0.025; at(g, CX + mix(46, 0, in1) - t * 4, H / 2, s, 0, () => g.drawImage(paint(u), -CX - 40, -H / 2 - 40, W + 80, H + 80));
    }
    const b = g.createLinearGradient(0, 270, 0, H); b.addColorStop(0, 'rgba(0,0,0,0)'); b.addColorStop(0.7, 'rgba(0,0,0,.9)'); g.fillStyle = b; g.fillRect(0, 270, W, H - 270);
    many(20, (i, a, q, e) => { const X = (a < 0.5 ? a * 0.5 : 0.5 + a * 0.5) * W + Math.sin(t * 2 + i) * 8, y = H - ((q * H + t * (50 + e * 90)) % (H + 30)); alpha(g, 0.35 + a * 0.6, () => i % 3 ? disc(g, X, y, 1.2 + e * 2.4, tone) : spark4(g, X, y, 4 + e * 7, '#ffffff', t)); });
    title(g, u, t, 0.42, u.skill!.col || u.aura, 372);
    flash(g, 1 - show, '#000000');
  }
}
