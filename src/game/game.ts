// One run of the game: state and rules, no drawing, no DOM and no saving. The UI reads the public fields, calls
// place/upgrade/sell/takeCard/update, and passes `fx` to show effects. When `result` is set the run is over;
// hand it to applyRunResult() in progress.ts.
import {
  BITE, BOONS, BOSS_CARD_EVERY, CARD_TIERS, CELL, COLS, DAILY_GEMS, DIFFICULTIES, DMG_GROWTH, ENDLESS_EXTRA_LV,
  GEMS_PER_BOSS, GEMS_PER_WAVE, H, LV_CAP, LV_CAP_STEP, MAX_LV, N, RARITY, SHOT_SPEED, SLOW_TIME, TAU, W,
  dailyElement, elementMultiplier, pickWeighted, roleOf, waveList, xpNeed, xpOf,
  type BoonCard, type BoonStat, type Rng, type TraitStats,
} from './config.ts';
import { STAGES } from './maps.ts';
import { canChooseDifficulty, cardBonus, starsOf, traitStats, type Profile } from './progress.ts';
import type { BuffStat, Element, EnemyType, GameMap, Point, Role, Unit } from './types.ts';
import { unitById } from './units.ts';

export type Sound = 'shoot' | 'hit' | 'kill' | 'summon' | 'merge' | 'leak' | 'wave' | 'boss' | 'star' | 'over';
// Purely cosmetic; none of these may affect the rules.
export interface Effects {
  burst(x: number, y: number, color: string, n?: number, speed?: number): void;
  floatText(x: number, y: number, text: string | number, color?: string, size?: number): void;
  ring(x: number, y: number, color: string): void;
  skill(kind: string, x: number, y: number, r: number, points: Point[], color: string): void;
  cast(unit: Unit): void;                           // a hero's skill went off
  shake(seconds: number): void;
  hurt(seconds: number): void;
  banner(b: { text: string; color?: string } | null): void;
  sound(name: Sound): void;
}
const noop = () => {};
const NO_EFFECTS: Effects = { burst: noop, floatText: noop, ring: noop, skill: noop, cast: noop, shake: noop, hurt: noop, banner: noop, sound: noop };

interface Route { path: Point[]; segments: number[]; length: number }
interface Wisp { x: number; y: number; cd: number; life: number; ph: number }
export interface Tower {
  unit: Unit; lv: number;
  bf: Record<BuffStat, number>; buffBy: Partial<Record<BuffStat, string>>;   // strongest support aura of each kind
  haste: number; hasteBonus: number; hasteBy?: string;
  richT: number; richN: number; richBy?: string;
  sk: number;                                       // skill charge, seconds
  wisps: Wisp[]; frozenBy?: string;
}
interface Status { remaining: number; power: number; tick: number; afterSlow?: number; burst?: { radius: number; damage: number } }
type StatusKey = 'expose' | 'stun' | 'poison' | 'bounty';
export interface Enemy extends Partial<Record<StatusKey, Status>> {
  kind: string; type: EnemyType; role: Role; el?: Element;
  d: number; route: number; hp: number; max: number; v: number;
  slowT: number; slowK: number; t: number; blinkCd: number; shield: number;
  mini: boolean;                                    // split-off or summoned: worth 1 gold, never splits again
  mad: boolean; flash: number; ph: number;
}
interface Strike { dmg: number; color: string; element?: Element; slow?: number; gold?: number; crit?: boolean; direct?: boolean; sealBlast?: boolean }
export interface Shot extends Strike { x: number; y: number; target: Enemy; splash?: number; size: number; flame?: string; done?: boolean }
export interface Wall { d: number; route: number; hp: number; max: number; owner: Tower }
export interface Trap { d: number; route: number; radius: number; strike: Strike; remaining: number; fx: string; stun?: number; owner: Tower }
type Boon = Record<BoonStat, number> & { capOf: Record<string, number>; taken: Record<string, number[]> };
export interface Offer { card: BoonCard; tier: number; unit: string }
export interface RunResult {
  won: boolean; wave: number; cleared: number; stars: number; bonus: number; daily: number; gems: number; scrolls: number;
}
export interface GameOptions { map: GameMap; profile: Profile; difficulty?: number; rng?: Rng; now?: number; fx?: Effects }

export const center = (i: number): Point => [(i % COLS) * CELL + CELL / 2, (i / COLS | 0) * CELL + CELL / 2];
const distance = ([ax, ay]: Point, [bx, by]: Point) => Math.hypot(ax - bx, ay - by);
const near = (i: number, p: Point, r: number) => distance(center(i), p) <= r;
const segmentDistance = ([x, y]: Point, [ax, ay]: Point, [bx, by]: Point) => {
  const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
  return Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay));
};
const pathsOf = (m: GameMap) => [m.path, ...(m.alternatePaths || [])];
// Cells the road covers; nothing can be built there.
export const roadCells = (m: GameMap) => Array.from({ length: N }, (_, i) =>
  pathsOf(m).some(path => path.slice(1).some((b, k) => segmentDistance(center(i), path[k], b) < 28)));

export class Game {
  readonly map: GameMap;
  readonly difficulty: number;
  readonly road: boolean[];
  readonly routes: Route[];
  readonly daily: boolean;                          // Endless on the element of the day
  readonly startLives: number;

  grid: (Tower | null)[] = Array(N).fill(null);
  cd: number[] = Array(N).fill(0);                  // per cell: seconds to the next attack
  frost: number[] = Array(N).fill(0);               // per cell: seconds left frozen
  pop: number[] = Array(N).fill(0);                 // per cell, animation only: built or upgraded
  kick: number[] = Array(N).fill(0);                // per cell, animation only: attacked
  enemies: Enemy[] = []; shots: Shot[] = []; walls: Wall[] = []; traps: Trap[] = [];
  gold: number; lives: number; wave = 1; bossKills = 0;
  spawnQueue: string[] = [];
  result: RunResult | null = null;

  // Endless cards
  xp = 0; level = 1; cardsDue = 0; rerolls: number; offer: Offer[] = []; picking = false;
  boon: Boon = { dmg: 1, spd: 1, rng: 0, crit: 0, boss: 0, gold: 0, farm: 0, cap: 0, capOf: {}, taken: {} };

  private profile: Profile;
  private rng: Rng;
  private fx: Effects;
  private spawnT = 0; private spawnIndex = 0; private pause = 0;
  private born: [kind: string, d: number, hpK: number, route: number][] = [];   // split/summoned, join next frame

  // The profile is copied: changing upgrades or the team mid-run has no effect on it.
  constructor({ map, profile, difficulty = 1, rng = Math.random, now = Date.now(), fx = NO_EFFECTS }: GameOptions) {
    this.map = map; this.profile = structuredClone(profile); this.rng = rng; this.fx = fx;
    this.difficulty = canChooseDifficulty(profile, map) && DIFFICULTIES.includes(difficulty) ? difficulty : 1;
    this.road = roadCells(map);
    this.routes = pathsOf(map).map(path => {
      const segments = path.slice(1).map((p, i) => distance(p, path[i]));
      return { path, segments, length: segments.reduce((a, b) => a + b) };
    });
    const up = profile.upgrades;
    this.gold = Math.round((30 + up.gold * 10) * map.goldK);
    this.startLives = this.lives = map.lives + up.lives;
    this.rerolls = up.eReroll;
    this.daily = !map.waves && map.element === dailyElement(now);
    this.newWave();
    if (!map.waves && up.eStart) { this.cardsDue = up.eStart; this.dealCards(); }   // Head Start: before wave 1 spawns
  }

  // ---- Reading the board

  pos(d: number, route = 0): Point {                // distance along a route -> [x, y]
    const { path, segments } = this.routes[route];
    for (let i = 0; i < segments.length; i++) {
      if (d <= segments[i]) { const t = d / segments[i]; return [path[i][0] + (path[i + 1][0] - path[i][0]) * t, path[i][1] + (path[i + 1][1] - path[i][1]) * t]; }
      d -= segments[i];
    }
    return path.at(-1)!;
  }
  enemyPos(e: Enemy) { return this.pos(e.d, e.route); }
  private remainingRoad(e: Enemy) { return this.routes[e.route].length - e.d; }

  upgradeCost(tw: Tower) { return tw.unit.cost * 2 ** tw.lv; }
  sellValue(tw: Tower) { return Math.floor(this.upgradeCost(tw) * 0.7); }
  placed(id: string) { return this.grid.filter(tw => tw?.unit.id === id).length; }
  capOf(u: Unit) { return (u.max ?? RARITY[u.rarity].max) + this.boon.cap + (this.boon.capOf[u.id] || 0); }
  get maxLevel() { return this.map.waves ? MAX_LV : MAX_LV + ENDLESS_EXTRA_LV; }
  get levelCap() { return LV_CAP + this.profile.upgrades.eLv * LV_CAP_STEP; }

  private trait(tw: Tower): TraitStats { return traitStats(this.profile, tw.unit); }
  damageOf(tw: Tower) {
    const up = this.profile.upgrades;
    return Math.round(tw.unit.dmg * DMG_GROWTH ** tw.lv * (1 + up.dmg * 0.1 + cardBonus(this.profile, tw.unit)) * (1 + tw.bf.dmg)
      * (this.trait(tw).dmg || 1) * this.boon.dmg * (this.map.waves ? 1 : 1.05 ** up.eAtk));
  }
  // Support auras grow with levels, stars and Resonance; other units with buffs, traits and cards.
  rangeOf(tw: Tower) {
    const tr = this.trait(tw);
    return tw.unit.range * (tw.unit.buff ? (1 + tw.lv * 0.1 + starsOf(this.profile, tw.unit) * 0.04) * (tr.outgoingBuff ? tr.range! : 1)
      : (1 + tw.bf.rng) * (tr.range || 1) * (1 + this.boon.rng));
  }
  farmOf(tw: Tower) { return Math.round(tw.unit.farm! * (tw.lv + 1) * (1 + cardBonus(this.profile, tw.unit)) * (this.trait(tw).farm || 1) * (1 + this.boon.farm)); }
  cooldownOf(tw: Tower) { return tw.unit.cd * (this.trait(tw).cd || 1) / (1 + tw.bf.spd) / (tw.haste > 0 ? 1 + tw.hasteBonus : 1) / this.boon.spd; }
  private killGold(tw: Tower) { return (this.trait(tw).gold || 0) + (tw.richT > 0 ? tw.richN : 0) + this.boon.gold; }
  private outgoingBuff(tw: Tower) { return this.trait(tw).outgoingBuff || 1; }
  private auraStrength(tw: Tower) { return (1 + tw.lv * 0.25) * this.outgoingBuff(tw); }

  // ---- Waves

  private hpScale() {                               // x1.22 a wave, softened late in Endless
    const { rotate } = this.map, w = this.wave;
    return rotate && w > rotate.soft ? 1.22 ** (rotate.soft - 1) * rotate.growth ** (w - rotate.soft) : 1.22 ** (w - 1);
  }
  private stageOf(wave: number, every: number) {    // Endless: whose enemies this wave uses, and how often stages looped
    const k = (wave - 1) / every | 0;
    return { stage: STAGES[k % STAGES.length], loop: k / STAGES.length | 0 };
  }
  private waveMultipliers() {
    const { rotate, hp, speed } = this.map;
    if (!rotate) return { hp: hp * this.difficulty, speed };
    const { stage, loop } = this.stageOf(this.wave, rotate.every);
    return { hp: hp * stage.hp * rotate.hp ** loop, speed: speed * stage.speed * (1 + rotate.speed * loop) };
  }
  private baseHp() { return 18 * this.hpScale() * this.waveMultipliers().hp; }

  private newWave() {
    const { map, wave } = this, last = wave === map.waves, roles = waveList(wave);
    if (last && map.finalBosses) roles.push(...Array<Role>(map.finalBosses - 1).fill('boss'));
    const rotation = map.rotate && this.stageOf(wave, map.rotate.every);
    const variants = (rotation ? rotation.stage : map).variants, prefix = rotation ? rotation.stage.id + '.' : '';
    const counts: Partial<Record<Role, number>> = {};
    this.spawnQueue = roles.map(role => {
      const variant = variants?.[role];
      if (wave < 3 || !variant) return prefix + role;
      const ordinal = counts[role] = (counts[role] || 0) + 1;
      return prefix + ((ordinal + wave) % 3 === 0 ? variant : role);
    });
    this.spawnT = this.spawnIndex = this.pause = 0;
    const boss = this.spawnQueue.find(k => roleOf(k) === 'boss');
    if (rotation && (wave - 1) % map.rotate!.every === 0) {
      this.fx.banner({ text: rotation.stage.name + (rotation.loop ? ' +' + rotation.loop : ''), color: '#fde047' });
    } else this.fx.banner(last ? { text: 'Final Wave!', color: '#fca5a5' } : boss ? { text: map.enemies[boss].name + '!', color: '#fca5a5' } : { text: 'Wave ' + wave });
    this.fx.sound(boss ? 'boss' : 'wave');
  }
  private spawn(kind: string, d: number, hpK: number, mini: boolean, route: number) {
    const type = this.map.enemies[kind], K = this.waveMultipliers(), hp = Math.max(1, Math.round(18 * this.hpScale() * type.hp * K.hp * hpK));
    this.enemies.push({
      kind, type, role: roleOf(kind), el: this.map.element, d: Math.max(0, d), route, hp, max: hp, v: (38 + this.wave) * type.speed * K.speed,
      slowT: 0, slowK: 1, t: 0, blinkCd: type.blink?.every || 0, shield: type.shield || 0, mini, mad: false, flash: 0, ph: this.rng() * TAU,
    });
  }

  // ---- Player actions

  // False when the cell is taken or road, the unit is at its limit, or gold is short.
  place(cell: number, unitId: string) {
    if (this.result || !(cell in this.grid) || this.road[cell] || this.grid[cell] || !this.profile.team.includes(unitId)) return false;
    const unit = unitById(unitId), [x, y] = center(cell);
    if (this.placed(unitId) >= this.capOf(unit)) { this.fx.floatText(x, y, 'Max ' + this.capOf(unit), '#fca5a5', 13); return false; }
    if (this.gold < unit.cost) { this.fx.floatText(x, y, 'Need ' + unit.cost, '#fca5a5', 13); return false; }
    this.gold -= unit.cost; this.cd[cell] = 0; this.pop[cell] = 1;
    this.grid[cell] = { unit, lv: 0, bf: { dmg: 0, spd: 0, rng: 0 }, buffBy: {}, haste: 0, hasteBonus: 0, richT: 0, richN: 0, sk: 0, wisps: [] };
    this.fx.ring(x, y, '#fff'); this.fx.burst(x, y, unit.aura, 8, 80); this.fx.sound('summon');
    return true;
  }
  canUpgrade(cell: number) {
    const tw = this.grid[cell];
    return Boolean(!this.result && tw && tw.lv < this.maxLevel && this.gold >= this.upgradeCost(tw));
  }
  upgrade(cell: number) {
    if (!this.canUpgrade(cell)) return false;
    const tw = this.grid[cell]!, [x, y] = center(cell), color = tw.unit.aura;
    this.gold -= this.upgradeCost(tw); tw.lv++; this.pop[cell] = 1;
    this.fx.ring(x, y, color); this.fx.burst(x, y, color, 16, 140); this.fx.burst(x, y, '#fff', 8, 90);
    this.fx.floatText(x, y - 24, 'Lv ' + (tw.lv + 1) + '!', color, 16); this.fx.sound('merge');
    return true;
  }
  sell(cell: number) {
    const tw = this.grid[cell];
    if (this.result || !tw) return false;
    const n = this.sellValue(tw), [x, y] = center(cell);
    this.walls = this.walls.filter(w => w.owner !== tw);
    this.traps = this.traps.filter(t => t.owner !== tw);
    this.gold += n; this.grid[cell] = null;
    this.fx.floatText(x, y - 20, '+' + n, '#fde047', 15); this.fx.burst(x, y, '#fef3c7', 8, 80); this.fx.sound('kill');
    return true;
  }
  quit() { this.end(false); }

  // ---- Endless XP and cards

  private gainXp(n: number) {                       // XP past the level cap is dropped
    const cap = this.levelCap, from = this.level;
    if (from >= cap) return;
    this.xp += Math.round(n * (1 + this.profile.upgrades.eXp * 0.1));
    while (this.level < cap && this.xp >= xpNeed(this.level)) { this.xp -= xpNeed(this.level); this.level++; this.cardsDue++; }
    if (this.level > from) { this.fx.floatText(W / 2, H / 2, 'Level ' + this.level + '!', '#c4b5fd', 22); this.fx.sound('star'); }
    if (this.level >= cap) this.xp = 0;
  }
  private dealCards() {
    const { rng } = this, { eLuck, eChoice } = this.profile.upgrades, { team } = this.profile;
    const full = this.grid.every((tw, i) => tw || this.road[i]);   // board full: placement-limit cards would do nothing
    const pool = BOONS.filter(b => !(full && (b.add?.[0] === 'cap' || b.hero)));
    const tiers = CARD_TIERS.map((t, i) => ({ w: i ? t.w * (1 + eLuck * 0.1) : t.w }));
    this.offer = Array.from({ length: 3 + eChoice }, () => ({
      card: pool.splice(rng() * pool.length | 0, 1)[0], tier: pickWeighted(tiers, rng), unit: team[rng() * team.length | 0],
    }));
    this.picking = true; this.fx.sound('star');
  }
  takeCard(index: number) {
    const o = this.offer[index];
    if (!this.picking || this.result || !o) return false;
    const { card, tier, unit } = o, { m } = CARD_TIERS[tier], { boon } = this;
    (boon.taken[card.name] ||= CARD_TIERS.map(() => 0))[tier]++;
    if (card.add) boon[card.add[0]] += card.add[1] * m;
    if (card.mul) boon[card.mul[0]] *= card.mul[1] ** m;
    if (card.hero) boon.capOf[unit] = (boon.capOf[unit] || 0) + card.hero * m;
    if (card.lives) this.lives += card.lives * m;
    if (--this.cardsDue > 0) { this.dealCards(); return true; }
    this.picking = false; this.offer = []; this.fx.sound('merge');
    if (!this.spawnQueue.length && !this.enemies.length) { this.wave++; this.newWave(); }   // Head Start picks don't end a wave
    return true;
  }
  reroll() {
    if (!this.picking || this.result || this.rerolls <= 0) return false;
    this.rerolls--; this.dealCards();
    return true;
  }

  private end(won: boolean) {
    if (this.result) return;
    const { map, wave, bossKills, difficulty } = this, previous = this.profile.stars[map.id] || 0;
    this.lives = Math.max(0, this.lives);
    const cleared = won ? wave : wave - 1;
    const stars = !won ? 0 : this.lives >= this.startLives ? 3 : this.lives * 2 >= this.startLives ? 2 : 1;
    const bonus = won ? map.clear * (previous ? 1 : 2) * difficulty : 0;
    const base = (cleared * GEMS_PER_WAVE + bossKills * GEMS_PER_BOSS) * difficulty + bonus;
    const daily = this.daily ? Math.ceil(base * (DAILY_GEMS - 1)) : 0;
    const scrolls = map.waves ? Number(stars === 3 && previous < 3) : bossKills * (map.scrollsPerBoss || 0);
    this.result = { won, wave, cleared, stars, bonus, daily, gems: base + daily, scrolls };
    this.fx.banner(null); this.fx.sound(won ? 'boss' : 'over');
  }

  // ---- Combat

  private freezeAt(p: Point, r: number, t: number, source: string) {   // towers within r stop for t seconds
    this.fx.ring(...p, '#7dd3fc'); this.fx.burst(...p, '#e0f2fe', 14, 120);
    this.grid.forEach((tw, i) => { if (tw && distance(center(i), p) < r) { this.cd[i] = Math.max(this.cd[i], t); this.frost[i] = t; tw.frozenBy = source; } });
  }
  private strike(tw: Tower, mult = 1, slow?: number): Strike {
    return { dmg: Math.round(this.damageOf(tw) * mult), slow, element: tw.unit.element, gold: this.killGold(tw), color: tw.unit.aura };
  }
  private hit(e: Enemy, s: Strike) {
    if (e.hp <= 0) return;
    const [x, y] = this.enemyPos(e), T = e.type, { fx } = this;
    if (!s.direct && T.dodge && this.rng() < T.dodge) { fx.floatText(x, y - 14, 'Miss', '#e5e7eb', 12); return; }
    if (!s.direct && e.shield > 0) { e.shield--; fx.ring(x, y, '#67e8f9'); fx.floatText(x, y - 14, 'Blocked', '#a5f3fc', 13); return; }
    const k = elementMultiplier(s.element, e.el);
    const dmg = Math.max(1, Math.round(s.dmg * k * (1 - (T.armor || 0)) * (1 + (e.expose?.power || 0)) * (e.role === 'boss' ? 1 + this.boon.boss : 1)));
    e.hp -= dmg; e.flash = 0.1;
    if (s.slow && !T.noSlow) { e.slowT = SLOW_TIME; e.slowK = s.slow; }
    fx.burst(x, y, s.color, 4, 70); fx.sound('hit');
    fx.floatText(x, y - 14, dmg, s.crit ? '#fde047' : k > 1 ? '#fb923c' : k < 1 || T.armor ? '#cbd5e1' : '#fff', s.crit || k > 1 ? 16 : 12);
    if (e.hp > 0) return;

    const g = (e.mini ? 1 : T.gold) + (s.gold || 0) + (e.bounty?.power || 0);
    this.gold += g; fx.sound('kill');
    fx.burst(x, y, T.body, T.size / 3, 130 + T.size); fx.floatText(x, y - 30, '+' + g, '#fde047', 15);
    if (e.role === 'boss') { this.bossKills++; fx.shake(0.4); fx.ring(x, y, '#facc15'); }
    if (!this.map.waves && !e.mini) {
      this.gainXp(xpOf(e.role, this.wave));
      if (e.role === 'boss' && this.wave % BOSS_CARD_EVERY === 0) { this.cardsDue++; fx.floatText(x, y - 48, '+1 card!', '#c4b5fd', 16); }
    }
    if (T.split && !e.mini) for (let n = 0; n < T.split.n; n++) this.born.push([T.split.kind, e.d - n * 12, T.split.hp, e.route]);
    if (T.freeze) this.freezeAt([x, y], T.freeze.r, T.freeze.t, T.name);
    if (e.expose?.burst && !s.sealBlast) {
      const { radius, damage } = e.expose.burst;
      fx.ring(x, y, '#7dd3fc');
      for (const o of this.enemies) if (o.hp > 0 && distance(this.enemyPos(o), [x, y]) <= radius) this.hit(o, { dmg: damage, color: '#7dd3fc', sealBlast: true });
    }
  }

  private setStatus(e: Enemy, key: StatusKey, duration: number, power: number) {   // a weaker one never replaces a stronger
    const active = e[key];
    if (!active || power >= active.power) e[key] = { ...active, remaining: Math.max(duration, active?.remaining || 0), power, tick: active?.tick ?? 1 };
    return e[key]!;
  }
  private stun(e: Enemy, seconds: number, afterSlow?: number) {   // bosses: half as long
    const s = this.setStatus(e, 'stun', seconds * (e.role === 'boss' ? 0.5 : 1), 1);
    if (afterSlow) s.afterSlow = Math.min(s.afterSlow || 1, afterSlow);
  }
  private advanceStatuses(e: Enemy, dt: number) {
    if (e.poison) {
      e.poison.tick -= Math.min(dt, e.poison.remaining);
      if (e.poison.tick <= 1e-9) { e.poison.tick += 1; this.hit(e, { dmg: e.poison.power, color: '#c084fc', direct: true }); }
    }
    for (const key of ['expose', 'stun', 'poison', 'bounty'] as const) {
      const active = e[key];
      if (!active || (active.remaining -= dt) > 1e-9) continue;
      if (active.afterSlow && !e.type.noSlow && (e.slowT <= 0 || e.slowK > active.afterSlow)) { e.slowT = SLOW_TIME; e.slowK = active.afterSlow; }
      delete e[key];
    }
  }

  // Legendary+ skill. Returns false (keeps charging) while no enemy qualifies.
  private cast(tw: Tower, i: number): boolean {
    const { unit } = tw, S = unit.skill!, at = center(i), color = S.col || unit.aura;
    let es = this.enemies.filter(e => e.hp > 0 && (!S.r || distance(this.enemyPos(e), at) < S.r));
    if (S.top) es = es.sort((a, b) => b.hp - a.hp).slice(0, S.top);
    if (!es.length) return false;
    if (unit.moonWeight && !S.walls) {
      if (!this.castMoon(tw, at, es)) return false;
      this.fx.sound('summon'); return true;
    }
    let points = es.map(e => this.enemyPos(e));
    if (S.mult) { const s = this.strike(tw, S.mult, S.slow); for (const e of es) this.hit(e, s); }
    if (S.gold) { const n = S.gold * (tw.lv + 1); this.gold += n; this.fx.floatText(at[0], at[1] - 34, '+' + n, '#fde047', 15); }
    if (S.haste || S.rich) {                        // timed boosts for allies in the aura
      points = [];
      const n = Math.round(S.rich ? S.rich.n * this.auraStrength(tw) * (1 + cardBonus(this.profile, unit)) : 0);
      this.grid.forEach((o, j) => {
        if (!o || j === i || !near(j, at, this.rangeOf(tw))) return;
        if (S.haste) {
          const strength = this.outgoingBuff(tw);
          if (!(o.haste > 0) || strength >= o.hasteBonus) { o.hasteBonus = strength; o.hasteBy = unit.name; }
          o.haste = S.haste;
        }
        if (S.rich) {
          if (!(o.richT > 0) || n >= o.richN) { o.richN = n; o.richBy = unit.name; }
          o.richT = S.rich.t;
        }
        points.push(center(j));
      });
    }
    if (S.wisps) { points = [at]; for (let k = 0; k < S.wisps; k++) tw.wisps.push({ x: at[0], y: at[1], cd: 0, life: S.wispT!, ph: k * 2 }); }
    if (S.walls) {
      for (const w of this.walls) if (w.owner === tw) w.hp = w.max;
      while (this.wallsOf(tw).length < unit.walls! && this.placeWall(tw, i));
      points = this.wallsOf(tw).map(w => this.pos(w.d, w.route));
    }
    this.fx.skill(S.fx, ...at, S.r, points, color); this.fx.sound('summon');
    return true;
  }

  private castMoon(tw: Tower, [cx, cy]: Point, candidates: Enemy[]): boolean {
    const { unit } = tw, S = unit.skill!, lead = candidates.reduce((a, b) => this.remainingRoad(a) <= this.remainingRoad(b) ? a : b);
    const [x, y] = this.enemyPos(lead), dx = x - cx, dy = y - cy, length = Math.hypot(dx, dy) || 1;
    const strike = this.strike(tw, S.mult || 1, S.slow);
    if (S.trap) {
      if (this.traps.some(t => t.owner === tw)) return false;
      const d = Math.min(this.routes[lead.route].length - 1, lead.d + 24);
      this.traps.push({ owner: tw, d, route: lead.route, radius: S.trap, strike, remaining: 7, fx: S.fx, stun: S.stun });
      this.fx.ring(...this.pos(d, lead.route), unit.aura);
      return true;
    }
    let targets = candidates;
    if (S.area) targets = this.enemies.filter(e => e.hp > 0 && distance(this.enemyPos(e), [x, y]) <= S.area!);
    if (S.fan || S.pierce) targets = candidates.filter(e => {
      const [ex, ey] = this.enemyPos(e), ox = ex - cx, oy = ey - cy;
      const along = (dx * ox + dy * oy) / length, off = Math.abs(dx * oy - dy * ox) / length;
      return e === lead || (along > 0 && (S.fan ? along >= Math.hypot(ox, oy) * S.fan : off <= S.pierce!));
    });
    if (S.chain) {
      targets = [lead];
      while (targets.length < S.chain) {
        const from = this.enemyPos(targets.at(-1)!);
        const next = this.enemies.filter(e => e.hp > 0 && !targets.includes(e)).map(e => ({ e, dist: distance(this.enemyPos(e), from) }))
          .filter(o => o.dist <= S.jump!).sort((a, b) => a.dist - b.dist)[0];
        if (!next) break;
        targets.push(next.e);
      }
    }
    for (const e of targets) {
      if (S.expose) {
        const mark = this.setStatus(e, 'expose', S.duration!, S.expose);
        if (S.sealBurst) {
          const damage = Math.round(this.damageOf(tw) * S.sealBurst.mult);
          if (damage >= (mark.burst?.damage || 0)) mark.burst = { radius: S.sealBurst.radius, damage };
        }
      }
      if (S.stun) this.stun(e, S.stun, S.afterSlow);
      if (S.poison) this.setStatus(e, 'poison', S.duration!, Math.max(1, Math.round(this.damageOf(tw) * S.poison)));
      if (S.bounty) this.setStatus(e, 'bounty', S.duration!, S.bounty);
      if (S.mult) this.hit(e, strike);
    }
    const origin: Point = S.area ? [x, y] : [cx, cy];
    this.fx.skill(S.fx, ...origin, S.area || S.r, targets.map(e => this.enemyPos(e)), S.col || unit.aura);
    return true;
  }

  private wallsOf(tw: Tower) { return this.walls.filter(w => w.owner === tw); }
  // Summoner: a wall on the road spot in range closest to the castle, not on top of another wall.
  private placeWall(tw: Tower, i: number) {
    const at = center(i), range = this.rangeOf(tw), mine = (route: number) => this.wallsOf(tw).filter(w => w.route === route).length;
    const order = this.routes.map((_, r) => r).sort((a, b) => mine(a) - mine(b));
    for (const route of order) for (let d = this.routes[route].length - 20; d > 20; d -= 4) {
      const p = this.pos(d, route);
      if (distance(p, at) >= range || this.walls.some(w => w.route === route && Math.abs(w.d - d) <= 30)) continue;
      const hp = this.baseHp() * 4 * (tw.lv + 1) * (tw.unit.wallHp || 1);
      this.walls.push({ d, route, hp, max: hp, owner: tw }); this.fx.burst(...p, '#a16207', 8, 80);
      return true;
    }
    return false;
  }

  // Summoner: wisps fly to the furthest enemy in range and strike it, otherwise orbit their owner.
  private updateWisps(tw: Tower, i: number, dt: number) {
    const at = center(i);
    tw.wisps = tw.wisps.filter(w => (w.life -= dt) > 0);
    while (tw.wisps.filter(w => w.life === Infinity).length < tw.unit.wisps!) tw.wisps.push({ x: at[0], y: at[1], cd: 0, life: Infinity, ph: this.rng() * TAU });
    let target: Enemy | null = null;
    for (const e of this.enemies) if (e.hp > 0 && (!target || this.remainingRoad(e) < this.remainingRoad(target)) && distance(this.enemyPos(e), at) < this.rangeOf(tw)) target = e;
    for (const w of tw.wisps) {
      w.cd -= dt; w.ph += dt * 3;
      const [tx, ty] = target ? this.enemyPos(target) : [at[0] + Math.cos(w.ph) * 18, at[1] - 10 + Math.sin(w.ph) * 8];
      const dx = tx - w.x, dy = ty - w.y, dist = Math.hypot(dx, dy), step = 200 * dt;
      if (dist > step) { w.x += dx / dist * step; w.y += dy / dist * step; } else { w.x = tx; w.y = ty; }
      if (target && target.hp > 0 && dist < 12 && w.cd <= 0) { this.hit(target, this.strike(tw)); w.cd = this.cooldownOf(tw); }
    }
  }

  // Each tower takes the strongest of each buff kind from supports in range (no stacking).
  private applyBuffs() {
    for (const tw of this.grid) if (tw) { tw.bf = { dmg: 0, spd: 0, rng: 0 }; tw.buffBy = {}; }
    this.grid.forEach((s, j) => {
      if (!s?.unit.buff) return;
      const k = this.auraStrength(s), range = this.rangeOf(s);
      this.grid.forEach((tw, i) => {
        if (!tw || i === j || !near(i, center(j), range)) return;
        for (const [stat, v] of Object.entries(s.unit.buff!) as [BuffStat, number][]) if (v * k > tw.bf[stat]) { tw.bf[stat] = v * k; tw.buffBy[stat] = s.unit.name; }
      });
    });
  }

  // ---- One step of the run. Keep dt at 0.1 or less.

  update(dt: number) {
    if (this.result || this.picking) return;
    if (this.spawnQueue.length) {
      if ((this.spawnT -= dt) <= 0) {
        const kind = this.spawnQueue.shift()!;
        this.spawn(kind, 0, 1, false, (this.spawnIndex++ + this.wave - 1) % this.routes.length);
        this.spawnT = roleOf(kind) === 'runner' ? 0.5 : 0.8;
      }
    } else if (!this.enemies.length && (this.pause += dt) > 2) {
      if (this.wave === this.map.waves) return this.end(true);
      if (this.cardsDue) return this.dealCards();
      this.wave++; this.newWave();
    }

    this.traps = this.traps.filter(t => (t.remaining -= dt) > 0);
    for (const e of this.enemies) this.updateEnemy(e, dt);
    for (const w of this.walls) if (w.hp <= 0) { this.fx.burst(...this.pos(w.d, w.route), '#a16207', 12, 120); this.fx.sound('hit'); }
    this.walls = this.walls.filter(w => w.hp > 0);
    for (const e of this.enemies) if (this.remainingRoad(e) <= 0 && e.hp > 0) {
      const n = e.type.leak, [x, y] = this.enemyPos(e);
      this.lives -= n; e.hp = 0;
      this.fx.shake(0.25 + n * 0.1); this.fx.hurt(0.4); this.fx.sound('leak');
      this.fx.floatText(x, y - 30, '-' + n, '#f87171', 18); this.fx.burst(x, y, '#ef4444', 12);
    }

    this.applyBuffs();
    this.grid.forEach((tw, i) => { if (tw) this.updateTower(tw, i, dt); });
    this.updateShots(dt);
    this.enemies = this.enemies.filter(e => e.hp > 0);
    for (const [kind, d, hpK, route] of this.born.splice(0)) this.spawn(kind, d, hpK, true, route);
    for (let i = 0; i < N; i++) {
      this.frost[i] = Math.max(0, this.frost[i] - dt);
      this.pop[i] = Math.max(0, this.pop[i] - dt * 2.5); this.kick[i] = Math.max(0, this.kick[i] - dt * 6);
    }
    if (this.lives <= 0) this.end(false);
  }

  private updateEnemy(e: Enemy, dt: number) {
    if (e.hp <= 0) return;
    const { type: T, route } = e, { fx } = this, stopped = Boolean(e.stun);
    this.advanceStatuses(e, dt);
    if (e.hp <= 0) return;
    const [x, y] = this.enemyPos(e);
    e.t += dt;
    if (T.regen && e.hp < e.max) e.hp = Math.min(e.max, e.hp + e.max * T.regen * dt);
    if (T.enrage && !e.mad && e.hp < e.max * T.enrage.below) { e.mad = true; e.v *= T.enrage.speed; fx.floatText(x, y - 40, 'Enraged!', '#f87171', 16); fx.shake(0.2); }
    if (T.summon && e.t >= T.summon.every) {
      e.t = 0; fx.ring(x, y, T.body); fx.floatText(x, y - 40, 'Summon!', '#fde68a', 14);
      for (let k = 0; k < T.summon.n; k++) this.born.push([T.summon.kind, e.d - 14 - k * 14, T.summon.hp, route]);
    }
    if (T.freezeAura && e.t >= T.freezeAura.every) { e.t = 0; this.freezeAt([x, y], T.freezeAura.r, T.freezeAura.t, T.name); }
    if (T.blink && !stopped && (e.blinkCd -= dt) <= 0 && this.remainingRoad(e) > T.blink.distance + 24) {
      e.blinkCd = T.blink.every;
      fx.ring(x, y, '#c084fc'); e.d += T.blink.distance; fx.ring(...this.enemyPos(e), '#e9d5ff');
    }
    const before = e.d;
    const dash = T.dash && e.t % T.dash.every < T.dash.time ? T.dash.k : 1;
    const step = e.v * (e.slowT > 0 ? e.slowK : 1) * dash * dt;
    if (!stopped) {                                 // the nearest wall ahead stops the enemy, which bites it
      const wall = this.walls.reduce<Wall | null>((b, w) => w.route === route && w.d - 14 >= e.d - 0.5 && w.d - 14 <= e.d + step && (!b || w.d < b.d) ? w : b, null);
      if (wall) { e.d = Math.max(e.d, wall.d - 14); wall.hp -= BITE[e.role] * this.baseHp() * dt; } else e.d += step;
    }
    for (const trap of this.traps) if (trap.route === route && trap.remaining > 0 && before <= trap.d && e.d >= trap.d) {
      trap.remaining = 0;
      const at = this.pos(trap.d, trap.route);
      fx.ring(...at, trap.strike.color); fx.skill(trap.fx, ...at, trap.radius, [at], trap.strike.color);
      for (const o of this.enemies) {
        if (o.hp <= 0 || distance(this.enemyPos(o), at) > trap.radius) continue;
        if (trap.stun) this.stun(o, trap.stun);
        this.hit(o, trap.strike);
      }
    }
    e.flash -= dt; e.slowT -= dt;
  }

  private updateTower(tw: Tower, i: number, dt: number) {
    const { unit } = tw, tr = this.trait(tw), at = center(i);
    tw.haste -= dt; tw.richT -= dt;
    if (this.frost[i] <= 0) {                       // frozen towers' wisps and skills wait too
      if (unit.wisps) this.updateWisps(tw, i, dt);
      if (unit.skill && (tw.sk += dt) >= unit.skill.cd && this.cast(tw, i)) { tw.sk = 0; this.fx.cast(unit); }
    }
    if (unit.buff || unit.wisps || (this.cd[i] -= dt) > 0) return;
    if (unit.walls) { if (this.wallsOf(tw).length < unit.walls) this.placeWall(tw, i); this.cd[i] = unit.cd; return; }
    if (unit.farm) {
      const n = this.farmOf(tw); this.gold += n; this.cd[i] = unit.cd * (tr.cd || 1); this.kick[i] = 1;
      this.fx.floatText(at[0], at[1] - 22, '+' + n, '#fde047', 14); this.fx.sound('kill'); return;
    }
    let target: Enemy | null = null, top = -Infinity;
    for (const e of this.enemies) {
      const score = unit.target === 'strong' ? e.hp : -this.remainingRoad(e);
      if (e.hp > 0 && distance(this.enemyPos(e), at) < this.rangeOf(tw) && score > top) { top = score; target = e; }
    }
    if (!target) return;
    const crit = this.rng() < (tr.crit || 0) + this.boon.crit, s = this.strike(tw, 1, unit.slow);
    this.shots.push({ ...s, dmg: s.dmg * (crit ? 2 : 1), crit, x: at[0], y: at[1] - 6, target, splash: unit.splash, size: 3 + tw.lv * 0.6 + (unit.splash ? 2 : 0), flame: unit.look.flame });
    this.cd[i] = this.cooldownOf(tw); this.kick[i] = 1; this.fx.sound('shoot');
  }

  // Damage lands when the shot arrives, so a shot at an already-dead target fizzles.
  private updateShots(dt: number) {
    for (const s of this.shots) {
      if (s.target.hp <= 0) { s.done = true; continue; }
      const [x, y] = this.enemyPos(s.target), dx = x - s.x, dy = y - s.y, dist = Math.hypot(dx, dy), step = SHOT_SPEED * dt;
      if (dist > step + 6) { s.x += dx / dist * step; s.y += dy / dist * step; continue; }
      s.done = true;
      if (!s.splash) { this.hit(s.target, s); continue; }
      if (s.flame) this.fx.skill('flameHit', x, y, s.splash, [], s.flame); else this.fx.ring(x, y, s.color);
      for (const o of this.enemies) if (o.hp > 0 && distance(this.enemyPos(o), [x, y]) < s.splash) this.hit(o, s);
    }
    this.shots = this.shots.filter(s => !s.done);
  }
}
