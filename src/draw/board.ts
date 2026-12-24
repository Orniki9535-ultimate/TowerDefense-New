// Draws one frame of a run. Reads the Game, never changes it.
import { H, N, TAU, W } from '../game/config.ts';
import { center, roadCells, type Enemy, type Game, type Tower } from '../game/game.ts';
import type { GameMap, Look, Point } from '../game/types.ts';
import type { EffectLayer } from './effects.ts';
import { FIGURE_SIZE, drawFigure, flames, tongue } from './figure.ts';
import { DECOR, LIFE } from './scenery.ts';
import { ELEMENT_INFO, STATUS, TRAP_ICON, type StatusId } from './status.ts';

type G = CanvasRenderingContext2D;
const BOX = FIGURE_SIZE + 4, ROOM = 1.25;           // sprites get spare room around the box, for wings and tall weapons
const disc = (g: G, x: number, y: number, r: number, color: string) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
const bar = (g: G, x: number, y: number, w: number, h: number, k: number, color: string) => {
  g.fillStyle = 'rgba(20,20,20,.7)'; g.beginPath(); g.roundRect(x - w / 2, y, w, h, h / 2); g.fill();
  g.fillStyle = color; g.beginPath(); g.roundRect(x - w / 2 + 1, y + 1, (w - 2) * Math.max(0, k), h - 2, h / 2 - 1); g.fill();
};

// Ground, scenery, build spots, road and castle, in map coordinates.
export function drawMap(g: G, m: GameMap) {
  const ground = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 300);
  ground.addColorStop(0, m.ground[0]); ground.addColorStop(1, m.ground[1]); g.fillStyle = ground; g.fillRect(0, 0, W, H);
  let seed = 7;
  g.save(); DECOR[m.id](g, () => (seed = seed * 16807 % 2147483647) / 2147483647); g.restore();

  g.fillStyle = m.spot;
  roadCells(m).forEach((blocked, i) => { if (!blocked) { const [x, y] = center(i); g.beginPath(); g.roundRect(x - 16, y - 16, 32, 32, 8); g.fill(); } });
  const road = (path: Point[], width: number, color: string, dash: number[] = [], dy = 0) => {
    g.lineWidth = width; g.strokeStyle = color; g.lineJoin = g.lineCap = 'round'; g.setLineDash(dash);
    g.beginPath(); path.forEach(([x, y], i) => i ? g.lineTo(x, y + dy) : g.moveTo(x, y + dy)); g.stroke(); g.setLineDash([]);
  };
  const paths = [m.path, ...(m.alternatePaths || [])];
  for (const p of paths) road(p, 36, 'rgba(0,0,0,.15)', [], 4);
  paths.forEach((p, i) => { road(p, 36, m.road[0]); road(p, 28, m.road[1]); road(p, 2, i && m.alternateRoadAccent || m.road[2], [6, 10]); });

  const [x, y] = m.path.at(-1)!;
  g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(x, y + 18, 22, 6, 0, 0, TAU); g.fill();
  g.fillStyle = '#cbd5e1'; g.strokeStyle = '#475569'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(x - 18, y + 18); g.lineTo(x - 18, y - 16);
  for (const dx of [-12, 0, 12]) { g.lineTo(x + dx, y - 16); g.lineTo(x + dx, y - 10); g.lineTo(x + dx + 6, y - 10); g.lineTo(x + dx + 6, y - 16); }
  g.lineTo(x + 18, y + 18); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#7c2d12'; g.beginPath(); g.roundRect(x - 6, y + 4, 12, 14, [6, 6, 0, 0]); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(x, y - 10); g.lineTo(x, y - 32); g.stroke();
  g.fillStyle = '#ef4444'; g.beginPath(); g.moveTo(x, y - 32); g.lineTo(x + 12, y - 28); g.lineTo(x, y - 24); g.fill();
}

// Characters are drawn once into offscreen canvases: [normal, hit flash].
const sprites = new WeakMap<Look, HTMLCanvasElement[]>();
function spriteOf(look: Look) {
  let pair = sprites.get(look);
  if (!pair) sprites.set(look, pair = [false, true].map(flash => {
    const c = document.createElement('canvas'), g = c.getContext('2d')!;
    c.width = c.height = BOX * ROOM * 3; g.scale(3, 3); g.translate(BOX * ROOM / 2, BOX * ROOM / 2);
    drawFigure(g, look, false);
    if (flash) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(-BOX, -BOX, BOX * 2, BOX * 2); }
    return c;
  }));
  return pair;
}

// Draws a sprite so that its box, not the spare room, fills x, y, w, h.
const stamp = (g: G, c: HTMLCanvasElement, x: number, y: number, w: number, h: number) => g.drawImage(c, x - w * (ROOM - 1) / 2, y - h * (ROOM - 1) / 2, w * ROOM, h * ROOM);

export const heroStatuses = (tw: Tower, frost: number): StatusId[] => [
  ...(frost > 0 ? ['freeze' as const] : []),
  ...(tw.bf.dmg ? ['damage' as const] : []), ...(tw.bf.spd ? ['speed' as const] : []), ...(tw.bf.rng ? ['range' as const] : []),
  ...(tw.haste > 0 ? ['haste' as const] : []), ...(tw.richT > 0 ? ['rich' as const] : []),
];
const enemyStatuses = (e: Enemy): StatusId[] => [
  ...(['expose', 'stun', 'poison', 'bounty'] as const).filter(k => e[k]),
  ...(e.slowT > 0 ? ['slow' as const] : []), ...(e.shield > 0 ? ['shield' as const] : []), ...(e.mad ? ['enrage' as const] : []),
  ...(e.type.regen && e.hp < e.max ? ['regen' as const] : []),
];

export class BoardView {
  private now = 0;
  private g: G;
  private background: HTMLCanvasElement;
  private paths = new Map<string, Path2D>();
  private calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  private canvas: HTMLCanvasElement;
  private game: Game;
  private fx: EffectLayer;

  constructor(canvas: HTMLCanvasElement, game: Game, fx: EffectLayer) {
    this.canvas = canvas; this.game = game; this.fx = fx;
    this.g = canvas.getContext('2d')!;
    this.background = document.createElement('canvas'); this.background.width = W * 2; this.background.height = H * 2;
    const g = this.background.getContext('2d')!; g.scale(2, 2); drawMap(g, game.map);
  }

  resize() {                                        // sharp on high-DPI screens
    const width = Math.round(this.canvas.clientWidth * Math.min(devicePixelRatio || 1, 3));
    if (width && this.canvas.width !== width) { this.canvas.width = width; this.canvas.height = Math.round(width * H / W); }
  }

  draw(dt: number, selected: number, cursor = -1) {
    this.now += dt;
    const { g, game, fx, now } = this, scale = this.canvas.width / W, shake = this.calm ? 0 : fx.shakeT * 16;
    g.setTransform(scale, 0, 0, scale, 0, 0);
    g.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    g.drawImage(this.background, 0, 0, W, H);
    const life = LIFE[game.map.id];
    if (life) { g.save(); life(g, this.calm ? 0 : now); g.restore(); }
    for (const r of game.routes) this.portal(r.path[0]);
    this.towers(selected); this.walls();
    for (const t of game.traps) if (t.remaining > 0) this.icon(TRAP_ICON, t.strike.color, ...game.pos(t.d, t.route));
    this.enemies(); this.shots(); this.wisps(); if (!this.calm) this.air();
    if (fx.dim) { g.fillStyle = `rgba(15,10,40,${fx.dim * 0.7})`; g.fillRect(-20, -20, W + 40, H + 40); }
    fx.draw(g);
    if (selected >= 0) this.focus(selected);
    if (cursor >= 0) { const [x, y] = center(cursor); g.strokeStyle = '#2563eb'; g.lineWidth = 3; g.beginPath(); g.roundRect(x - 19, y - 19, 38, 38, 9); g.stroke(); }
    g.setTransform(scale, 0, 0, scale, 0, 0);
    if (fx.hurtT > 0) {
      const v = g.createRadialGradient(W / 2, H / 2, 120, W / 2, H / 2, 300);
      v.addColorStop(0, 'rgba(239,68,68,0)'); v.addColorStop(1, `rgba(239,68,68,${fx.hurtT * 1.2})`);
      g.fillStyle = v; g.fillRect(0, 0, W, H);
    }
    fx.drawBanner(g);
  }

  private icon(path: string, color: string, x: number, y: number) {
    const { g } = this;
    let p = this.paths.get(path);
    if (!p) this.paths.set(path, p = new Path2D(path));
    disc(g, x, y, 6.5, '#211b30');
    g.save(); g.translate(x - 4.5, y - 4.5); g.scale(0.375, 0.375); g.fillStyle = color; g.fill(p, 'evenodd'); g.restore();
  }
  // A centered row of status icons, kept inside the board.
  private icons(keys: StatusId[], x: number, y: number, gap: number, shield = 0) {
    const { g } = this, half = (keys.length - 1) * gap / 2, left = Math.max(8 + half, Math.min(W - 12 - half, x)) - half;
    keys.forEach((key, i) => {
      this.icon(STATUS[key].path, STATUS[key].color, left + i * gap, y);
      if (key !== 'shield' || !shield) return;
      g.font = 'bold 8px system-ui'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      g.lineWidth = 2; g.strokeStyle = '#102737'; g.strokeText(String(shield), left + i * gap + 6, y + 5);
      g.fillStyle = '#ecfeff'; g.fillText(String(shield), left + i * gap + 6, y + 5);
    });
  }
  private portal([x, y]: Point) {
    const { g, now } = this, grad = g.createRadialGradient(x, y, 2, x, y, 20);
    grad.addColorStop(0, '#f5d0fe'); grad.addColorStop(0.5, '#a855f7'); grad.addColorStop(1, 'rgba(88,28,135,0)');
    g.fillStyle = grad; g.beginPath(); g.arc(x, y, 20, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2;
    for (let k = 0; k < 3; k++) { const a = now * (3 - k) + k * 2; g.beginPath(); g.arc(x, y, 7 + k * 4, a, a + 2); g.stroke(); }
  }

  private towers(selected: number) {
    const { g, game, now } = this;
    if (selected >= 0) { const [x, y] = center(selected); g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.roundRect(x - 19, y - 19, 38, 38, 9); g.stroke(); }
    for (let i = 0; i < N; i++) {
      const tw = game.grid[i]; if (!tw) continue;
      const { unit, lv } = tw, [x, y] = center(i);
      if (lv >= 3) {                                // high levels get a pulsing glow
        const r = 20 + Math.sin(now * 4 + i) * 2, glow = g.createRadialGradient(x, y, 3, x, y, r);
        glow.addColorStop(0, unit.aura + 'aa'); glow.addColorStop(1, unit.aura + '00'); g.fillStyle = glow; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
      }
      g.fillStyle = unit.aura + '88'; g.beginPath(); g.ellipse(x, y + 16, 14, 4, 0, 0, TAU); g.fill();
      const s = 46 * (1 + Math.sin(game.pop[i] * Math.PI) * 0.35), bob = Math.sin(now * 3 + i) - game.kick[i] * 2.5;
      const burn = unit.look.flame;
      if (burn) { g.save(); g.translate(x, y - 1); g.scale(46 / BOX, 46 / BOX); flames(g, burn, this.calm ? 0 : now + i); g.restore(); }
      stamp(g, spriteOf(unit.look)[0], x - s / 2, y - s / 2 - 1 + bob, s, s);
      if (burn && game.kick[i] > 0) this.swing(x, y, 1 - game.kick[i], burn);
      if (game.frost[i] > 0) {
        g.globalAlpha = Math.min(1, game.frost[i] * 2); g.fillStyle = 'rgba(186,230,253,.6)'; g.strokeStyle = '#e0f2fe'; g.lineWidth = 2;
        g.beginPath(); g.roundRect(x - 18, y - 20, 36, 38, 8); g.fill(); g.stroke(); g.globalAlpha = 1;
      }
      if (unit.skill) {                             // skill charge ring, white when ready
        const k = Math.min(1, tw.sk / unit.skill.cd);
        g.strokeStyle = k >= 1 ? '#fff' : unit.aura; g.lineWidth = 2.5;
        g.beginPath(); g.arc(x, y, 20.5, -Math.PI / 2, -Math.PI / 2 + k * TAU); g.stroke();
      }
      disc(g, x + 13, y + 13, 7, unit.aura); g.strokeStyle = '#1f2937'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#1f2937'; g.font = '800 10px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(lv + 1), x + 13, y + 13.5);
    }
    game.grid.forEach((tw, i) => { if (tw) { const [x, y] = center(i); this.icons(heroStatuses(tw, game.frost[i]), x, Math.min(H - 7, y + 24), 13); } });
  }

  // A crescent swept around a hero whose attack just went off.
  private swing(x: number, y: number, k: number, color: string) {
    const { g } = this;
    g.save(); g.translate(x, y); g.rotate(-2.4 + k * 2.6); g.globalAlpha = 1 - k * k;
    for (const [c, w] of [['#120a22', 13], [color, 9], ['#f3e8ff', 3.5]] as const) { g.fillStyle = c; g.beginPath(); g.arc(0, 0, 27, -1.1, 1.1); g.quadraticCurveTo(27 - w * 1.4, 0, 27 * Math.cos(1.1), -27 * Math.sin(1.1)); g.fill(); }
    g.restore();
  }

  // Dim everything outside the selected hero's range.
  private focus(cell: number) {
    const { g, game } = this, tw = game.grid[cell]; if (!tw || game.result) return;
    const [x, y] = center(cell), r = game.rangeOf(tw) || 26;
    g.fillStyle = 'rgba(10,20,15,.45)'; g.beginPath(); g.rect(-20, -20, W + 40, H + 40); g.arc(x, y, r, 0, TAU); g.fill('evenodd');
    g.beginPath(); g.arc(x, y, r, 0, TAU);
    g.strokeStyle = tw.unit.aura; g.lineWidth = 3; g.stroke();
    g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.setLineDash([6, 6]); g.lineDashOffset = -this.now * 20; g.stroke(); g.setLineDash([]);
  }

  private walls() {
    const { g, game } = this;
    for (const w of game.walls) {
      const [x, y] = game.pos(w.d, w.route), sand = w.owner.unit.skill?.fx === 'sand';
      g.fillStyle = sand ? '#e4bd84' : '#a8a29e'; g.strokeStyle = sand ? '#9c7446' : '#44403c'; g.lineWidth = 2;
      for (const [dx, dy, bw] of [[-15, -11, 14], [1, -11, 14], [-15, -3, 30], [-15, 5, 14], [1, 5, 14]]) { g.beginPath(); g.roundRect(x + dx, y + dy, bw, 8, 2); g.fill(); g.stroke(); }
      bar(g, x, y - 20, 30, 5, w.hp / w.max, '#fbbf24');
    }
  }
  private wisps() {
    const { g, now } = this;
    for (const tw of this.game.grid) if (tw) for (const w of tw.wisps) {
      const a = Math.min(1, w.life), y = w.y + Math.sin(now * 6 + w.ph) * 2;
      g.globalAlpha = a * 0.4; disc(g, w.x, y, 9, tw.unit.aura); g.globalAlpha = a; disc(g, w.x, y, 5, tw.unit.aura); disc(g, w.x, y, 2.4, '#fff');
    }
    g.globalAlpha = 1;
  }
  private shots() {
    const { g } = this;
    for (const s of this.game.shots) {
      if (s.flame) {                                // a bolt of flame, trailing away from its target
        const [tx, ty] = this.game.enemyPos(s.target);
        g.save(); g.translate(s.x, s.y); g.rotate(Math.atan2(ty - s.y, tx - s.x) - Math.PI / 2); tongue(g, s.flame, 0, 0, s.size * 1.5, s.size * 5); g.restore(); continue;
      }
      g.globalAlpha = 0.35; disc(g, s.x, s.y, s.size * 2, s.color); g.globalAlpha = 1; disc(g, s.x, s.y, s.size, s.color); disc(g, s.x, s.y, s.size * 0.45, '#fff');
    }
  }

  private enemies() {
    const { g, game, now } = this;
    const order = game.enemies.map(e => ({ e, at: game.enemyPos(e) })).sort((a, b) => a.at[1] - b.at[1]);
    const drawn = order.map(({ e, at: [x, y] }) => {
      const size = e.type.size * (e.mini ? 0.7 : 1), sway = e.stun ? 0 : Math.sin(now * (e.role === 'runner' ? 16 : 9) + e.ph);
      const w = size * 1.15 * (1 + sway * 0.04), h = size * 1.15 * (1 - sway * 0.04), top = y + 13 - h * 0.9, mid = top + h * 0.5;
      g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(x, y + 13, size * 0.34 - sway, size * 0.09, 0, 0, TAU); g.fill();
      if (e.el && game.map.rotate) {                // Endless: glow in the run's element
        const c = ELEMENT_INFO[e.el].color, r = w * 0.62, glow = g.createRadialGradient(x, mid, 2, x, mid, r);
        glow.addColorStop(0, c + 'aa'); glow.addColorStop(1, c + '00');
        g.globalAlpha = 0.75 + 0.25 * Math.sin(now * 4 + e.ph); g.fillStyle = glow; g.beginPath(); g.arc(x, mid, r, 0, TAU); g.fill(); g.globalAlpha = 1;
      }
      if (e.mad) { g.fillStyle = `rgba(239,68,68,${0.3 + 0.15 * Math.sin(now * 12)})`; g.beginPath(); g.ellipse(x, mid, w * 0.55, h * 0.5, 0, 0, TAU); g.fill(); }
      stamp(g, spriteOf(e.type.look)[e.flash > 0 ? 1 : 0], x - w / 2, top, w, h);
      if (e.slowT > 0) { g.fillStyle = 'rgba(125,211,252,.4)'; g.beginPath(); g.ellipse(x, mid, w * 0.38, h * 0.42, 0, 0, TAU); g.fill(); }
      return { e, x, by: Math.max(3, top - (e.role === 'boss' ? 7 : 3)), bw: Math.max(28, size * 0.75) };
    });
    for (const { e, x, by, bw } of drawn) {         // bars and icons go over every body
      const k = e.hp / e.max;
      bar(g, x, by, bw, 6, k, k > 0.5 ? '#4ade80' : k > 0.25 ? '#facc15' : '#f87171');
      this.icons(enemyStatuses(e), x, Math.max(8, by - 8), 14, e.shield);
    }
  }

  // Petals, sand, embers or snow. Stateless: each one's position is a function of time.
  private air() {
    const { g, now } = this, a = this.game.map.air, mod = (v: number, n: number) => (v % n + n) % n;
    for (let i = 0; i < a.n; i++) {
      const h1 = (i * 0.618) % 1, h2 = (i * 0.377 + 0.13) % 1;
      g.globalAlpha = 0.5 + 0.4 * Math.sin(now * 2 + i);
      disc(g, mod(h1 * W + now * a.vx * (0.7 + h2 * 0.6) + Math.sin(now * 1.3 + i) * 6, W), mod(h2 * H + now * a.vy * (0.7 + h1 * 0.6), H), a.r, a.color);
    }
    g.globalAlpha = 1;
  }
}
