// Poses for cutscenes: this file says where hands and feet are at each moment; heroes.js and secret.js draw the body around them.
//   R, L: hands   FR, FL: feet   w: weapon turn   dy: crouch   lean: upper body   head: head tilt
//   mood: 0 calm, 1 fierce   shout, shut: mouth open / eyes closed 0..1   run: stride   strum: left hand plays
import type { Look, Point, Unit, Weapon } from '../../game/types.ts';
import type { G, Pose } from '../heroes/brush.ts';
import { WEAPONS } from '../figure.ts';
import { ART } from '../heroes/index.ts';
import { UNITS } from '../../game/units.ts';
import { SECRET } from '../heroes/secret.ts';
import { HIT } from './time.ts';

const crowned = new Set(UNITS.filter(u => SECRET[u.id]).map(u => u.look));      // the Secret heroes keep their own pose format
type Stance = Required<Omit<Pose, 'bare' | 'flap'>>;
type Track = [number, Partial<Stance>][];              // [time, changes]
const START: Stance = { L: [-14, 16], R: [18, 7], O: [21, -3], FL: [-5, 28], FR: [5, 28], w: 0, orb: 1, wing: 0, lean: 0, head: 0, dy: 0, shut: 0, shout: 0, mood: 0, run: 0, strum: 0, both: 0 };
const REST: Stance = { ...START, R: [15, 11], L: [-14, 14] };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const air: Partial<Stance> = { FR: [4, 26], FL: [-5, 29] }, wide: Partial<Stance> = { FR: [11, 28], FL: [-11, 28] };

// Keyframes per hero: [time, changes]. Anything not mentioned carries on from the key before.
const TRACKS: Record<string, Track> = {
  'eclipse-queen': [[0, { L: [-6, 11], R: [6, 11], O: [0, 9], orb: 0.7, shut: 1, head: 0.12, wing: -1 }], [0.6, {}], [0.95, { L: [-20, 4], R: [19, -5], O: [21, -13], orb: 1.1, shut: 0, head: -0.05, wing: 0.6 }], [1.2, { R: [16, -13], O: [18, -23] }], [1.22, { orb: 0.02 }], [1.7, { L: [-19, -8], R: [19, -8], mood: 1, wing: 0.2 }], [1.95, { L: [-7, 8], R: [7, 8], head: 0.1, wing: -0.5 }], [HIT, { L: [-23, -2], R: [23, -2], head: -0.08, shout: 1, wing: 1 }], [3.4, { L: [-22, 2], R: [22, 0], shout: 0.2 }]],
  'holy-king': [[0, { L: [-2, 8], R: [2, 6], w: Math.PI, both: 1, shut: 1, head: 0.1, dy: 1 }], [0.5, {}], [0.6, { shut: 0, head: 0 }], [0.75, { R: [3, 3], L: [-3, 5] }], [0.76, { both: 0 }], [1.05, { R: [15, -11], w: 0.1, L: [-16, 9], mood: 1, head: -0.06, dy: 0 }], [1.8, { w: 0.05 }], [2, { R: [19, -5], w: 0.95, lean: 0.12 }], [HIT, { R: [-9, 12], w: -1.75, L: [-16, 5], lean: -0.16, dy: 3, shout: 1 }], [3.4, { shout: 0.2, lean: -0.08, w: -1.9 }]],
  'raven-illusionist': [[0, { L: [-14, 15], w: 0.15, R: [10, 14], O: [14, 6], orb: 0.02, shut: 1, head: 0.14, wing: -1 }], [0.4, {}], [0.6, { shut: 0, R: [19, 3], O: [21, -5], orb: 1.1, wing: 0 }], [0.95, { R: [17, -8], O: [19, -16], orb: 1.4, wing: 1, mood: 1, head: 0 }], [1.6, { orb: 0.02 }], [1.95, { L: [-17, -3], w: 1.5, lean: 0.16, R: [15, 13], wing: 0.6 }], [HIT, { L: [-15, 15], w: -1.1, lean: -0.2, shout: 1, wing: 1 }], [2.7, { L: [-16, 11], w: 0.1, lean: 0, shout: 0.3, R: [18, 4], O: [20.5, -4], orb: 0.4 }], [3.4, { orb: 1.1 }]],
  'seal-champion': [[0, { L: [-8, 13], R: [8, 13], O: [0, 11], orb: 0.3, shut: 1, head: 0.12 }], [0.6, { orb: 0.8 }], [0.75, { shut: 0, head: 0 }], [1.05, { L: [-15, -11], R: [15, -11], O: [0, -36], orb: 1.5, mood: 1, head: -0.08 }], [1.6, { orb: 2 }], [1.85, { R: [15, 2], L: [-15, 9], O: [21, -6], orb: 1.6, lean: -0.2 }], [HIT, { R: [21, -3], O: [27, -8], orb: 1.8, lean: 0.22, shout: 1, head: 0.05 }], [HIT + 0.02, { orb: 0 }], [3.4, { shout: 0.5, lean: 0.16 }]],
  'abyss-knight': [[0, { R: [3, 9], L: [-2, 8], w: 3.14, dy: 6, lean: 0.06, head: 0.2, shut: 1, FR: [12, 28], FL: [-10, 28] }], [0.45, {}], [0.62, { shut: 0, head: -0.04, mood: 1 }], [0.8, { R: [3, 6], L: [-2, 5] }], [1.05, { dy: 0, R: [19, -4], w: 0.35, L: [-19, 8], lean: -0.06, ...wide }], [1.55, {}], [1.68, { dy: 7, R: [15, 18], L: [5, 16], w: 2.1, lean: 0.22 }], [1.95, { dy: -2, R: [12, -15], L: [5, -13], w: -0.8, lean: -0.22, FR: [10, 20], FL: [-9, 25] }], [HIT, { R: [16, 16], L: [6, 16], w: 2.5, lean: 0.3, shout: 1, FR: [7, 26], FL: [-13, 23] }], [2.45, { dy: 6, R: [23, 11], L: [-20, 5], w: 1.75, lean: 0.14, head: 0.06, FR: [15, 28], FL: [-15, 28] }], [3.4, { dy: 4, shout: 0.6, lean: 0.08 }]],
  'fortune-teller': [[0, { R: [11, 19], L: [-11, 19], shut: 1 }], [0.4, { R: [15, 14], L: [-7, 20] }], [0.7, { R: [7, 20], L: [-15, 14], shut: 0 }], [1, { R: [18, -2], L: [-18, 10], head: 0.08 }], [1.4, { R: [18, 10], L: [-18, -2], head: -0.08 }], [1.9, { R: [9, 17], L: [-9, 17], head: 0.1 }], [HIT, { R: [21, -13], L: [-21, -13], head: -0.12, shout: 1 }], [2.8, { R: [23, -8], L: [-23, -8] }], [3.3, { shout: 0.7 }]],
  'glacier-lancer': [[0, { R: [15, 12] }], [0.32, { dy: 6, R: [17, 14], L: [-17, 16], lean: 0.12, mood: 1, ...wide }], [0.5, { dy: -2, R: [18, -6], L: [-18, 3], lean: 0, FR: [3, 31], FL: [-3, 31] }], [0.95, { FR: [9, 21], FL: [-6, 27] }], [1.3, { R: [21, -9], w: 0.9, L: [-20, -2], lean: 0.18 }], [1.85, { R: [20, -10], lean: 0.24 }], [2, { R: [2, 17], L: [-20, -3], lean: -0.24, shout: 1 }], [HIT + 0.3, { R: [12, 15] }], [3.3, { shout: 0, lean: -0.06, L: [-16, 6] }]],
  'high-priestess': [[0, { ...air, R: [14, 12], L: [-2, 13], shut: 1, head: 0.14 }], [1, { L: [-1, 11], head: 0.1 }], [1.9, { R: [15, 8] }], [HIT, { R: [21, -8], L: [-21, -10], w: 0.15, shut: 0, head: -0.1 }], [2.8, { R: [22, -4], L: [-23, -4], head: -0.04 }]],
  'meteor-warlock': [[0, { R: [14, 14], w: 0.5, L: [-12, 15], head: 0.1 }], [0.5, { R: [19, -10], w: -0.15, L: [-19, -8], head: -0.12, mood: 1, ...wide }], [1.05, { R: [17, -14], L: [-20, -13], shout: 1, lean: -0.08 }], [1.6, { R: [18, -13], L: [-18, -14] }], [1.85, { R: [23, 6], w: 1.2, L: [-20, 8], lean: 0.2, dy: 3 }]],
  'sand-warden': [[0, { R: [15, 12], L: [-13, 15] }], [0.9, { R: [15, -7], w: -0.3, L: [-18, -5], dy: -1, mood: 1, ...wide }], [1.72, { R: [14, -11], L: [-10, -8], lean: -0.1 }], [1.95, { R: [15, 17], w: 0.05, L: [8, 18], lean: 0.12, dy: 6 }], [HIT + 0.15, { L: [-19, 13], dy: 4 }], [2.7, { L: [-20, -10], R: [18, 4], lean: 0, dy: 0, head: -0.1 }]],
  'songstress': [[0, { ...air, R: [15, 11], L: [9, 9], strum: 0.6, shut: 1 }], [0.6, { lean: -0.08, head: -0.1, strum: 1 }], [1.1, { lean: 0.08, head: 0.1 }], [1.6, { lean: -0.08, head: -0.1, shut: 0 }], [2, { lean: 0.05, head: 0.06, strum: 1 }], [HIT, { L: [-21, -11], strum: 0, lean: -0.06, head: -0.14, shout: 1 }], [2.8, { L: [-23, -4], head: -0.06 }], [3.3, { shout: 0.8 }]],
  'spirit-medium': [[0, { ...air, R: [15, 12], L: [-12, 14], shut: 1 }], [0.7, { R: [19, 2], L: [-19, 0], shut: 0, head: 0.08 }], [1.15, { L: [-13, 9], head: -0.06 }], [1.85, { R: [19, -5], L: [-22, 3], head: 0.1, lean: -0.1 }], [2.2, { L: [16, 5], lean: 0.12, shout: 0.7 }], [2.7, { L: [-19, -8], lean: -0.05 }], [3.3, { shout: 0 }]],
  'star-sage': [[0, { R: [14, 10], L: [-13, 14], head: 0.08 }], [0.35, { R: [7, -3], w: -0.7, head: -0.1 }], [0.55, { R: [14, -11], w: -0.35 }], [0.75, { R: [18, -5], w: 0 }], [0.95, { R: [20, -12], w: 0.25 }], [1.15, { R: [23, -4], w: 0.5 }], [1.35, { R: [18, 6], w: 0.35, L: [-18, 4] }], [1.8, { R: [18, -13], w: -0.3, L: [-20, -6], mood: 1, ...wide }], [2, { R: [16, -15], w: -0.55 }], [HIT, { R: [23, 9], w: 1.1, L: [-21, 5], lean: 0.12, dy: 3, shout: 1 }], [3.2, { shout: 0, lean: 0.05 }]],
  'vampire-lord': [[0, { ...air, R: [4, 11], L: [-4, 10], shut: 1, head: 0.16 }], [0.7, { R: [5, 8], L: [-5, 8] }], [1.05, { R: [24, -3], L: [-24, -3], shut: 0, mood: 1, head: -0.1 }], [1.9, { R: [21, -11], L: [-21, -11], head: 0 }], [HIT, { R: [-7, 13], lean: 0.12, shout: 1 }], [2.25, { R: [-5, 14] }], [2.4, { L: [8, 14], R: [23, 6], lean: -0.08 }], [2.8, { R: [23, 0], L: [-23, 0], lean: 0 }]],
  'voltstep': [[0, { R: [10, 14], w: 1.75, L: [-12, 15], dy: 2, ...wide }], [0.7, { R: [2, 16], L: [-6, 17], w: 2.1, dy: 7, lean: 0.24, mood: 1, FR: [14, 28], FL: [-14, 28], head: -0.1 }], [1.5, { R: [21, 6], w: 1.2, L: [-19, 12], dy: 1, lean: 0.3, run: 1.2, shout: 1 }], [2.13, {}], [HIT, { R: [20, 11], w: 1.7, L: [-13, 14], dy: 5, lean: 0.06, run: 0, shout: 0, head: 0.08, shut: 1 }], [3.1, { dy: 2, shut: 0 }]],
};
// Cut-ins: wind up, then strike, by weapon.
const cut = (a: Partial<Stance>, b: Partial<Stance>): Track => [[0, { mood: 1, lean: -0.1, ...a }], [0.22, {}], [0.42, { lean: 0.1, shout: 1, ...b }], [1.35, { shout: 0.5, lean: 0.04 }]], C = {
  heavy: cut({ R: [15, -15], w: -0.9, L: [-15, 2] }, { R: [16, 3], w: 0.12, L: [-19, 6] }), bow: cut({ R: [20, 4], L: [15, 5], w: 0.1 }, { R: [16, 3], L: [-15, 2], w: 0 }), daggers: cut({ R: [-6, 9], L: [6, 12], w: 0.5 }, { R: [17, 2], L: [-20, 3], w: 0.25 }),
  fan: cut({ R: [-4, 6], L: [-16, 12], w: -0.8 }, { R: [13, 6], L: [-20, -6], w: 0.2 }), toss: cut({ R: [12, 14], L: [-15, 10], w: 0.4 }, { R: [16, 1], L: [-20, 4], w: -0.15 }),
}, CUT: Partial<Record<Weapon, Track>> = { sword: C.heavy, greatsword: C.heavy, hammer: C.heavy, pick: C.heavy, bow: C.bow, daggers: C.daggers, knives: C.daggers, fan: C.fan };

const full = new Map<Track, [number, Stance][]>();
function poseAt(track: Track, t: number, start: Stance): Stance {
  let keys = full.get(track);
  if (!keys) { let p = start; full.set(track, keys = track.map(([at, d]) => [at, p = { ...p, ...d }])); }
  const i = keys.findIndex(([at]) => at > t); if (i < 0) return { ...keys.at(-1)![1] }; if (!i) return { ...keys[0][1] };
  const [a, A] = keys[i - 1], [b, B] = keys[i], q = (t - a) / (b - a), k = b - a < 0.3 ? q * q : q * q * (3 - 2 * q);   // short moves snap, long ones ease
  return Object.fromEntries((Object.keys(A) as (keyof Stance)[]).map(n => {
    const x = A[n], y = B[n]; return [n, Array.isArray(x) && Array.isArray(y) ? [mix(x[0], y[0], k), mix(x[1], y[1], k)] : mix(x as number, y as number, k)];
  })) as unknown as Stance;
}

const cue: { t: number; look: Look | null; track: Track | null } = { t: 0, look: null, track: null };       // whose performance is on, and where in it we are
export const perform = (u: Unit, t: number, cutIn = false) => { cue.t = t; cue.look = u.look; cue.track = cutIn ? (u.look.weapon && CUT[u.look.weapon]) ?? C.toss : TRACKS[u.id]; };

interface Staging { rot?: number; swing?: number; flap?: number; flip?: number; bare?: Pose['bare'] }
export function actor(g: G, look: Look, x: number, y: number, s: number, { rot = 0, swing, flap = 1, flip = 1, bare = false }: Staging = {}) {
  if (crowned.has(look)) return secret(g, look, x, y, s, { rot, flip, bare });
  const mine = look === cue.look && cue.track, t = cue.t, p = mine ? poseAt(mine, t, REST) : { ...REST }, wave = Math.sin(t * 5), breath = Math.sin(t * 3.4) * 0.5;
  if (!mine) { p.w = swing || 0; p.R = [15 + p.w * 3, 9 - p.w * 7]; p.L = [-15, 6 + p.w * 7]; p.shout = 1; }
  const [R, L, FR, FL] = [p.R, p.L, p.FR, p.FL].map(([a, b]): Point => [a, b]);
  if (p.run) { const a = t * 26; FR[0] += Math.sin(a) * 11 * p.run; FR[1] -= Math.max(0, Math.cos(a)) * 7 * p.run; FL[0] -= Math.sin(a) * 11 * p.run; FL[1] -= Math.max(0, -Math.cos(a)) * 7 * p.run; }
  if (p.strum) { L[0] += Math.sin(t * 9) * 3 * p.strum; L[1] += Math.cos(t * 18) * 5 * p.strum; }
  R[1] += breath; L[1] += breath; const hip = 17.5 + p.dy;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s * flip, s);
  if (look.shape === 'knight') knight(g, look, p, { R, L, FR, FL, hip, wave, breath, t, bare });
  else ART.get(look)?.(g, t, { ...p, ...(mine || swing ? { R, L, FR, FL } : { shout: 0 }), flap, bare: bare || 'scene' });
  g.restore();
}

// Abyss Knight in jointed plate: the same pieces as the game's own drawing, each hung on the pose.
const VOID = '#120a22', DIM = 'rgba(0,0,0,.24)';
interface Limbs { R: Point; L: Point; FR: Point; FL: Point; hip: number; wave: number; breath: number; t: number; bare: Pose['bare'] }
function knight(g: G, l: Look, p: Stance, { R, L, FR, FL, hip, wave, breath, t, bare }: Limbs) {
  const metal = l.skin, helm = l.hatCol!, lamp = l.eyes!, dark = () => { g.strokeStyle = VOID; g.lineWidth = 1.2; g.lineJoin = g.lineCap = 'round'; };
  const f = (d: string, c: string, edge = true) => { const q = new Path2D(d); dark(); g.fillStyle = c; g.fill(q); if (edge) g.stroke(q); };
  const pt = (a: Point, b: Point, k: number): Point => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const bone = (a: Point, b: Point, bend: number, len: number, w: number) => {            // two plated segments; returns the joint
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, s = Math.max(len, d / 2 + 0.05), h = Math.sqrt(s * s - d * d / 4), m: Point = [(a[0] + b[0]) / 2 - dy / d * h * bend, (a[1] + b[1]) / 2 + dx / d * h * bend];
    for (const [c, k] of [[VOID, w + 2.6], [l.outfit, w]] as const) { g.strokeStyle = c; g.lineWidth = k; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(...a); g.lineTo(...m); g.lineTo(...b); g.stroke(); } return m;
  };
  const cuff = (a: Point, b: Point, w0: number, w1: number, c: string) => { const n = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2, x = Math.cos(n), y = Math.sin(n); f(`M${a[0] - x * w0} ${a[1] - y * w0}L${a[0] + x * w0} ${a[1] + y * w0}L${b[0] + x * w1} ${b[1] + y * w1}L${b[0] - x * w1} ${b[1] - y * w1}Z`, c); };
  const upper = (q: () => void) => { g.save(); g.translate(0, hip); g.rotate(p.lean); g.translate(0, -17.5 + breath * 0.4); q(); g.restore(); };
  const v = wave * 2 - p.lean * 34, r = (i: number) => Math.sin(t * 6 + i * 1.3) * 2;

  upper(() => {                                     // tattered cape, every tip on its own beat
    const tips = [-30, -25, -21, -16, -11, -5, 0, 5, 11, 16, 21, 25, 30].map((x, i) => `L${x * (1 + 0.1 * Math.sin(t * 2.2)) + v * (0.7 + (i % 2) * 0.4)} ${(i % 2 ? 23 : 30) + r(i)}`).join('');
    f(`M-8 3C-18 6 -24 13 -27 20${tips}C24 13 18 6 8 3Z`, l.cape!); f(`M-7 6L${-15 + v * 0.7} 25L${v} 22L${15 + v * 0.7} 25L7 6Z`, 'rgba(18,10,34,.55)', false);
    for (const e of [-1, 1]) for (const [a, b] of [[13, 21], [17, 26]]) { g.strokeStyle = l.trim; g.lineWidth = 0.8; g.beginPath(); g.moveTo(e * a, 10); g.quadraticCurveTo(e * (a + 4), 17, e * b + v * 0.8, 25 + r(b)); g.stroke(); }
  });
  for (const [e, q] of [[-1, FL], [1, FR]] as const) {
    const a: Point = [e * 4.4, hip], k = bone(a, q, -e, 6, 5.6); cuff(pt(k, q, 0.12), pt(k, q, 0.92), 2.6, 3.6, helm); f(`M${q[0] - 4.2 + e} ${q[1] + 2.6}L${q[0] - 3 + e} ${q[1] - 1.6}H${q[0] + 3 + e}L${q[0] + 4.2 + e} ${q[1] + 2.6}Z`, metal);
    f(`M${k[0] - 3} ${k[1]}L${k[0]} ${k[1] - 3.8}L${k[0] + 3} ${k[1]}L${k[0]} ${k[1] + 3.4}Z`, metal);
  }
  const hand = (h: Point) => { f(`M${h[0] - 3.4} ${h[1] - 1.6}L${h[0]} ${h[1] - 3.6}L${h[0] + 3.4} ${h[1] - 1.6}L${h[0] + 2.8} ${h[1] + 2.8}H${h[0] - 2.8}Z`, metal); };
  const arm = (e: number, h: Point) => { const k = bone([e * 8.5, 8.5], h, e * (h[0] * e < 3 ? 1 : -1) * (h[1] < 2 ? -1 : 1) * -1, 7.8, 5); cuff(pt(k, h, 0.05), pt(k, h, 0.8), 3.8, 2.5, helm); f(`M${k[0] - 2.4} ${k[1]}L${k[0] + e * 1.4} ${k[1] - 3}L${k[0] + 2.4} ${k[1]}L${k[0]} ${k[1] + 2.6}Z`, metal); };
  const guard = (e: number) => { f(`M${e * 6} 10L${e * 16} 9L${e * 14} 13.5L${e * 8} 13Z`, helm); f(`M${e * 4.5} 6.5L${e * 10} 1.5L${e * 21} -1L${e * 17.5} 8L${e * 8} 10.4Z`, l.outfit); f(`M${e * 8.5} 8.6L${e * 16.4} 6.6L${e * 21} -1L${e * 18.6} 8.6L${e * 9} 11Z`, metal); };
  upper(() => {
    const two = L[0] > -8; if (!two) { arm(-1, L); hand(L); }
    f('M-8.6 4L-8.6 13L-6 19H6L8.6 13V4Z', l.outfit); for (const y of [15.4, 17.2]) { g.strokeStyle = metal; g.lineWidth = 0.7; g.beginPath(); g.moveTo(-5.6, y); g.lineTo(0, y + 1.2); g.lineTo(5.6, y); g.stroke(); }
    for (const e of [-1, 1]) { f(`M${e} 17L${e * 8} 16L${e * 10.4 + v * 0.1} 23.5L${e * 4} 24.5Z`, helm); f(`M${e * 8.6} 16.4L${e * 10.4 + v * 0.1} 23.5L${e * 7} 24Z`, metal); }
    f('M-7.6 6L0 9L7.6 6L6.4 12.4L0 16L-6.4 12.4Z', metal); f('M0 9L7.6 6L6.4 12.4L0 16Z', DIM, false); f(`M-2.6 17.6L0 15L2.6 17.6L0 ${26 + r(3) * 0.3}Z`, l.trim);
    if (!two) guard(-1);
    g.save(); g.translate(0, 7); g.rotate(p.head); g.translate(0, -7);
    for (const e of [-1, 1]) {
      f(`M${e * 8} -13C${e * 14} -14 ${e * 17} -19 ${e * 13} -30C${e * 22.5} -23 ${e * 21.5} -9 ${e * 11} -5Z`, metal); f(`M${e * 13} -30C${e * 22.5} -23 ${e * 21.5} -9 ${e * 11} -5C${e * 18} -11 ${e * 18.5} -22 ${e * 13} -30Z`, DIM, false);
      for (const y of [-17, -13]) { g.strokeStyle = VOID; g.lineWidth = 0.6; g.beginPath(); g.moveTo(e * 14.5, y); g.lineTo(e * 17.6, y + 2.2); g.stroke(); } f(`M${e * 11} -4L${e * 17.4} -1L${e * 11} 5.4Z`, metal);
    }
    f('M-13 -3C-14 -21 14 -21 13 -3L10 4.5L0 11L-10 4.5Z', helm); f('M0 -17C9 -17 14 -11 13 -3L10 4.5L0 11Z', DIM, false);
    for (const e of [-1, 1]) { g.strokeStyle = metal; g.lineWidth = 0.6; g.beginPath(); g.moveTo(e * 5, -15); g.lineTo(e * 7, -8); g.stroke(); }
    f('M-11 -5.5L0 -1L11 -5.5L9.5 3L0 8L-9.5 3Z', '#0b0616', false);
    const lit = 1 - p.shut; if (lit > 0.03) for (const e of [-1, 1]) {
      g.save(); g.globalAlpha *= lit; const b = g.createRadialGradient(e * 5.6, 0, 0, e * 5.6, 0, 8 + p.shout * 3); b.addColorStop(0, lamp); b.addColorStop(1, lamp + '00'); g.fillStyle = b; g.fillRect(e * 5.6 - 12, -12, 24, 24);
      f(`M${e * 1.6} ${2.2}L${e * 10} ${-4.2}L${e * 9} ${-4.2 + 5.8 * lit}L${e * 3.6} ${2.2 + 2.2 * lit}Z`, lamp, false); f(`M${e * 3} 2.2L${e * 9} -2.8L${e * 7.6} 0.6L${e * 4} 2.8Z`, '#ffffff', false); g.restore();
    }
    f('M-7.6 4.6L0 5.4L7.6 4.6L0 11.2Z', metal); for (const x of [-2.6, 0, 2.6]) { g.strokeStyle = VOID; g.lineWidth = 0.7; g.beginPath(); g.moveTo(x, 6.4); g.lineTo(x * 0.6, 8.8); g.stroke(); }
    f('M-12.8 -7.4L-3 -4.8L0 0.6L3 -4.8L12.8 -7.4L11 -3.4L0 3.2L-11 -3.4Z', metal); f('M-2.8 -11L0 -28L2.8 -11L0 -1.6Z', metal); f('M0 -27L2.6 -11L0 -2.4Z', DIM, false); g.restore();
    if (two) { arm(-1, L); guard(-1); } arm(1, R); guard(1);
    if (l.weapon && bare !== true) { g.save(); g.translate(R[0], R[1]); g.rotate(p.w); g.scale(1.35, 1.35); g.translate(0, -3); g.rotate(0.2); g.translate(18.5, -13); dark(); WEAPONS[l.weapon](g, l.weaponCol!); g.restore(); }
    if (two) hand(L); hand(R);
  });
}

// The redrawn Secret heroes carry their own joints; this only hands them the pose for the moment.
function secret(g: G, look: Look, x: number, y: number, s: number, { rot, flip, bare }: { rot: number; flip: number; bare: Pose['bare'] }) {
  const mine = look === cue.look && cue.track, t = cue.t, p: Pose = mine ? poseAt(mine, t, START) : {};
  if (p.orb !== undefined && p.orb < 0.05) p.orb = 0; p.bare = bare;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s * flip, s); ART.get(look)?.(g, t, p); g.restore();
}
