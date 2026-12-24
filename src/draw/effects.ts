// Particles, floating text, rings, skill flashes, shake and the wave banner. Purely cosmetic.
import { TAU, W } from '../game/config.ts';
import type { Effects, Sound } from '../game/game.ts';
import type { Point, Unit } from '../game/types.ts';
import { tongue } from './figure.ts';
import { sceneLine, sceneOval, sceneShape } from './scenery/helpers.ts';
import { playSound } from './sound.ts';

type G = CanvasRenderingContext2D;
interface Timed { t: number; life: number; color: string }
interface SkillFx extends Timed { kind: string; x: number; y: number; r: number; points: Point[] }
const age = <T extends Timed>(list: T[], dt: number) => list.filter(o => (o.t += dt) < o.life);

export class EffectLayer implements Effects {
  off = false;                                      // while fast-forwarding after the tab was hidden
  muted = false;
  onCast: (unit: Unit) => void = () => {};
  dim = 0; hurtT = 0; shakeT = 0;
  private parts: (Timed & { x: number; y: number; vx: number; vy: number; r: number })[] = [];
  private texts: (Timed & { x: number; y: number; text: string; size: number })[] = [];
  private rings: (Timed & { x: number; y: number })[] = [];
  private skills: SkillFx[] = [];
  private bannerNow: { text: string; color?: string; t: number } | null = null;

  sound(name: Sound) { if (!this.off && !this.muted) playSound(name); }
  cast(unit: Unit) { if (!this.off) this.onCast(unit); }
  shake(s: number) { if (!this.off) this.shakeT = s; }
  hurt(s: number) { if (!this.off) this.hurtT = s; }
  banner(b: { text: string; color?: string } | null) { this.bannerNow = b && { ...b, t: 0 }; }
  ring(x: number, y: number, color: string) { if (!this.off) this.rings.push({ x, y, color, t: 0, life: 0.45 }); }
  floatText(x: number, y: number, text: string | number, color = '#fff', size = 13) {
    if (this.off) return;
    if (typeof text === 'number') x += Math.random() * 16 - 8;   // damage numbers spread out
    this.texts.push({ x, y, text: String(text), color, size, t: 0, life: 0.8 });
  }
  burst(x: number, y: number, color: string, n = 10, speed = 110) {
    if (!this.off) for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU, s = speed * (0.4 + Math.random() * 0.8);
      this.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 50, t: 0, life: 0.45 + Math.random() * 0.3, r: 1.8 + Math.random() * 2.4, color });
    }
  }
  skill(kind: string, x: number, y: number, r: number, points: Point[], color: string) {
    if (this.off) return;
    if (kind === 'wisps' || kind === 'timber' || kind === 'coins') { for (const [px, py] of points) this.burst(px, py, color, 8, 70); return; }
    if (kind === 'petals') {
      for (let n = 0; n < 24; n++) {
        const a = Math.random() * TAU, d = Math.random() * r;
        this.parts.push({ x: x + Math.cos(a) * d, y: y + Math.sin(a) * d - 20, vx: (Math.random() - 0.5) * 40, vy: -70, t: 0, life: 0.9, r: 2.6, color });
      }
      return;
    }
    if (kind === 'eclipse') this.dim = 0.7;
    if (kind === 'chain') {                         // jagged path from the hero to each target in turn
      const p: Point[] = [[x, y]];
      for (const q of points) {
        const [a, b] = p.at(-1)!;
        for (const t of [0.33, 0.66]) p.push([a + (q[0] - a) * t + Math.random() * 16 - 8, b + (q[1] - b) * t + Math.random() * 16 - 8]);
        p.push(q);
      }
      points = p;
    }
    this.skills.push({ kind, x, y, r, points, color, t: 0, life: kind === 'eclipse' || kind === 'poisonMist' || kind === 'blackFlame' ? 0.7 : 0.5 });
  }

  update(dt: number) {
    for (const p of this.parts) { p.vy += 320 * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
    for (const t of this.texts) t.y -= 34 * dt;
    this.parts = age(this.parts, dt); this.texts = age(this.texts, dt); this.rings = age(this.rings, dt); this.skills = age(this.skills, dt);
    this.dim = Math.max(0, this.dim - dt); this.shakeT = Math.max(0, this.shakeT - dt); this.hurtT = Math.max(0, this.hurtT - dt);
    if (this.bannerNow && (this.bannerNow.t += dt) > 1.6) this.bannerNow = null;
  }

  draw(g: G) {
    g.lineCap = 'round';
    for (const s of this.skills) {
      const k = s.t / s.life;
      g.globalAlpha = 1 - k; g.strokeStyle = g.fillStyle = s.color;
      g.save(); (SKILLS[s.kind] ?? SKILLS.nova)(g, s, k); g.restore();
    }
    for (const r of this.rings) {
      const k = r.t / r.life;
      g.globalAlpha = 1 - k; g.strokeStyle = r.color; g.lineWidth = 4 * (1 - k) + 1;
      g.beginPath(); g.arc(r.x, r.y, 10 + 30 * k, 0, TAU); g.stroke();
    }
    for (const p of this.parts) { g.globalAlpha = 1 - p.t / p.life; g.fillStyle = p.color; g.beginPath(); g.arc(p.x, p.y, p.r, 0, TAU); g.fill(); }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    for (const t of this.texts) {
      const k = t.t / t.life, pop = k < 0.15 ? 0.6 + k / 0.15 * 0.5 : 1.1 - Math.min(k, 0.4) * 0.25;
      g.globalAlpha = k > 0.6 ? (1 - k) / 0.4 : 1;
      g.font = `800 ${t.size * pop}px system-ui`;
      g.lineWidth = 3.5; g.strokeStyle = 'rgba(30,20,10,.85)'; g.strokeText(t.text, t.x, t.y);
      g.fillStyle = t.color; g.fillText(t.text, t.x, t.y);
    }
    g.globalAlpha = 1;
  }
  drawBanner(g: G) {
    if (!this.bannerNow) return;
    const { t, text, color } = this.bannerNow, inK = Math.min(t / 0.25, 1), outK = t > 1.3 ? (t - 1.3) / 0.3 : 0;
    const x = W / 2 + (1 - inK) * -W + outK * W;
    g.globalAlpha = Math.max(0, 1 - outK); g.font = '800 22px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const w = Math.max(200, g.measureText(text).width + 40);
    g.fillStyle = 'rgba(30,58,43,.85)'; g.beginPath(); g.roundRect(x - w / 2, 22, w, 44, 22); g.fill();
    g.fillStyle = color || '#fde047'; g.fillText(text, x, 45);
    g.globalAlpha = 1;
  }
}

// Each draws a skill at progress k (0..1); stroke and fill start out in the skill's color.
const SKILLS: Record<string, (g: G, s: SkillFx, k: number) => void> = {
  nova(g, s, k) { g.lineWidth = 10 * (1 - k) + 2; g.beginPath(); g.arc(s.x, s.y, s.r * Math.min(1, k * 1.6), 0, TAU); g.stroke(); },
  // A wall of shadow flame racing outward, and a pyre on every enemy it caught.
  blackFlame(g, s, k) {
    const out = 1 - (1 - k) ** 3, r = s.r * out, n = Math.round(s.r / 6), h = 10 + s.r * 0.16;
    g.globalAlpha = (1 - k) * 0.4; g.fillStyle = '#120a22'; g.beginPath(); g.arc(s.x, s.y, r, 0, TAU); g.fill();
    g.globalAlpha = 1 - k; g.lineWidth = 6 * (1 - k) + 1; g.beginPath(); g.arc(s.x, s.y, r, 0, TAU); g.stroke();
    for (let i = 0; i < n; i++) { const a = i * TAU / n; tongue(g, s.color, s.x + Math.cos(a) * r, s.y + Math.sin(a) * r, h * 0.28, h * (0.75 + (i * 7 % 5) * 0.12) * (1 - k * 0.5), Math.cos(a) * 5); }
    for (const [x, y] of s.points) for (const d of [-7, 7, 0]) tongue(g, s.color, x + d, y + 12, 6, (d ? 26 : 42) * Math.sin(Math.min(1, k * 1.6 + 0.2) * Math.PI * 0.8), d * 0.4);
  },
  flameHit(g, s, k) { SKILLS.blackFlame(g, s, k); },
  beam(g, s, k) { g.lineWidth = 7 * (1 - k) + 1; for (const [x, y] of s.points) { g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(x, y); g.stroke(); } },
  chain(g, s) { g.lineWidth = 3; g.beginPath(); s.points.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); },
  pillar(g, s, k) { const w = 10 * (1 - k) + 2, h = 200 * (1 - k * 0.5); for (const [x, y] of s.points) g.fillRect(x - w / 2, y - h, w, h); },
  eclipse(g, s, k) { g.lineWidth = 3; for (const [x, y] of s.points) { g.beginPath(); g.arc(x, y, 8 + 10 * k, 0, TAU); g.stroke(); } },
  slash(g, s) { g.lineWidth = 3; for (const [x, y] of s.points) for (const o of [-6, 0, 6]) { g.beginPath(); g.moveTo(x - 10 + o, y - 12); g.lineTo(x + 6 + o, y + 10); g.stroke(); } },
  aurora(g, s, k) {
    g.lineWidth = 3;
    for (const [x, y] of s.points) ['#86efac', '#a5f3fc', '#f0abfc'].forEach((c, n) => { g.strokeStyle = c; g.beginPath(); g.arc(x, y - 14 - k * 10 + n * 4, 14 - n * 2, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); });
  },
  moonseal(g, s, k) {
    for (const [x, y] of s.points) {
      sceneOval(g, '#278ec3', x, y - 7, 11 + k * 8, 11 + k * 8);
      g.strokeStyle = '#e0faff'; g.lineWidth = 2;
      for (let i = 0; i < 3; i++) { const a = k * TAU * 1.5 + i; g.beginPath(); g.arc(x, y - 7, 5 + i * 4 + k * 5, a, a + 4); g.stroke(); }
    }
  },
  ravens(g, s, k) {
    for (const [x, y] of s.points) for (let i = 0; i < 4; i++) {
      const a = k * TAU + i * TAU / 4, bx = x + Math.cos(a) * (10 + k * 13), by = y + Math.sin(a) * 12 - k * 10, flap = 4 + Math.sin(k * TAU * 3 + i) * 3;
      sceneShape(g, '#242237', [[bx - 9, by - flap], [bx, by], [bx + 9, by - flap], [bx + 3, by + 3], [bx - 3, by + 3]]);
    }
  },
  sand(g, s, k) {
    for (const [x, y] of s.points) for (let i = -2; i <= 2; i++) {
      const rise = Math.sin(k * Math.PI) * (17 + (2 - Math.abs(i)) * 5), bx = x + i * 8;
      sceneShape(g, i % 2 ? '#c29156' : '#eed09a', [[bx - 5, y + 8], [bx - 3, y - rise], [bx + 4, y - rise - 4], [bx + 6, y + 6]]);
    }
  },
  earthAmbush(g, s, k) { SKILLS.sand(g, s, k); },
  waterPrison(g, s, k) {
    g.globalAlpha = (1 - k) * 0.45; sceneOval(g, '#7dd3fc', s.x, s.y, s.r * (0.75 + k * 0.25), s.r * 0.54);
    g.globalAlpha = 1 - k; g.strokeStyle = '#e0fbff'; g.lineWidth = 2.5;
    for (const d of [-1, 1]) { g.beginPath(); g.ellipse(s.x, s.y, s.r * 0.8, s.r * 0.42, d * 0.45, k * TAU, k * TAU + 4.7); g.stroke(); }
  },
  poisonMist(g, s, k) {
    g.globalAlpha = (1 - k) * 0.45;
    for (let i = 0; i < 6; i++) { const a = i * TAU / 6, d = s.r * (0.25 + k * 0.3); sceneOval(g, i % 2 ? '#7c3b95' : '#c084fc', s.x + Math.cos(a) * d, s.y + Math.sin(a) * d - 7 * k, s.r * 0.31, s.r * 0.21); }
  },
  shadowBind(g, s, k) {
    for (const [x, y] of s.points) { sceneLine(g, '#292238', 5 * (1 - k) + 1, [[s.x, s.y + 8], [(s.x + x) / 2, (s.y + y) / 2 + 10], [x, y + 8]]); sceneOval(g, '#413252', x, y + 7, 9, 4); }
  },
  blades(g, s, k) {
    for (const [x, y] of s.points) {
      const f = Math.min(1, k * 2.8);
      g.save(); g.translate(s.x + (x - s.x) * f, s.y + (y - s.y) * f); g.rotate(k * TAU * 2);
      sceneShape(g, '#f8edf3', [[-8, 0], [-2, -2], [0, -8], [2, -2], [8, 0], [2, 2], [0, 8], [-2, 2]]); g.restore();
    }
  },
};
