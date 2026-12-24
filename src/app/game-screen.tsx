'use client';
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { BoardView, heroStatuses } from '../draw/board.ts';
import { EffectLayer } from '../draw/effects.ts';
import { playSound, unlockAudio } from '../draw/sound.ts';
import { ELEMENT_INFO, ENEMY_STATUSES, HERO_STATUSES, STATUS, type StatusId } from '../draw/status.ts';
import {
  BEATS, CARD_TIERS, CELL, COLS, DAILY_GEMS, GEMS_PER_BOSS, GEMS_PER_WAVE, H, N, RARITY, ROWS, W, roleOf, xpNeed, type BoonStat,
} from '../game/config.ts';
import { Game, type Offer, type Tower } from '../game/game.ts';
import type { Profile } from '../game/progress.ts';
import type { GameMap, Unit } from '../game/types.ts';
import { unitById } from '../game/units.ts';
import { claimCutscene, store, stored } from './cutscene-rule.ts';
import { Cutscene, CutsceneSetting, preloadCutscenes } from './cutscene.tsx';
import { Figure } from './figure.tsx';

const SPEEDS = [1, 1.5, 2];
const percent = (v: number) => '+' + Math.round(v * 100) + '%';

const CARD_ICONS: Record<string, string> = {
  'Sharp Blades': '⚔️', 'Quick Hands': '⚡', 'Eagle Eyes': '🎯', 'Lucky Strike': '🍀', 'Boss Slayer': '👑', 'Bounty Hunter': '💰',
  'Golden Harvest': '🌾', 'Bigger Team': '👥', Specialist: '⭐', 'Second Wind': '❤️',
};
const BOON_TEXT: Record<BoonStat, (v: number) => string> = {
  dmg: v => `${percent(v)} damage`, spd: v => `${percent(v)} attack speed`, rng: v => `${percent(v)} range`, crit: v => `${percent(v)} crit chance (×2 hit)`,
  boss: v => `${percent(v)} damage to bosses`, gold: v => `+${v} gold per kill`, farm: v => `${percent(v)} gold from gold makers`, cap: v => `+${v} placement limit for every hero`,
};
function cardText({ card, tier, unit }: Offer) {
  const { m } = CARD_TIERS[tier];
  if (card.add) return BOON_TEXT[card.add[0]](card.add[1] * m);
  if (card.mul) return BOON_TEXT[card.mul[0]](card.mul[1] ** m - 1) + ' (multiplies)';
  return card.hero ? `${unitById(unit).name}: +${card.hero * m} placement limit` : `+${card.lives! * m} lives`;
}
function traits(u: Unit) {                          // what sets a hero apart, beyond the numbers
  return [
    u.element && `${ELEMENT_INFO[u.element].icon} Beats ${ELEMENT_INFO[BEATS[u.element]].name}`, u.splash && 'Hits an area', u.slow && `Slows ${Math.round((1 - u.slow) * 100)}%`,
    u.target && 'Aims at most HP', u.walls && `${u.walls} walls`, u.wisps && `${u.wisps} helpers`,
  ].filter(Boolean).join(' · ');
}

function StatusIcon({ id }: { id: StatusId }) {
  const { path, color, name } = STATUS[id];
  return <svg className="status" viewBox="0 0 24 24" role="img" aria-label={name}><title>{name}</title><circle cx="12" cy="12" r="12" fill="#211b30" /><path d={path} transform="translate(3 3) scale(.75)" fill={color} fillRule="evenodd" /></svg>;
}
function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (!ref.current!.open) ref.current!.showModal(); }, []);
  return <dialog ref={ref} aria-label={title} onClose={onClose}>
    <header><h2>{title}</h2><button onClick={() => ref.current!.close()}>Close</button></header>{children}
  </dialog>;
}

type Panel = 'quit' | 'heroes' | 'cards' | 'help' | null;

export function GameScreen({ map, difficulty, profile, onRestart, onExit }: {
  map: GameMap; difficulty: number; profile: Profile; onRestart: () => void; onExit: () => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [{ game, fx }] = useState(() => { const fx = new EffectLayer(); fx.muted = stored('muted') === '1'; return { fx, game: new Game({ map, profile, difficulty, fx }) }; });
  const [pick, setPick] = useState(profile.team[0]);
  const [selected, setSelected] = useState(-1);
  const [cursor, setCursor] = useState(-1);         // keyboard position on the board
  const [paused, setPaused] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [muted, setMuted] = useState(fx.muted);
  const [speed, setSpeed] = useState(() => { const s = Number(stored('speed')); return SPEEDS.includes(s) ? s : 1; });
  const [films, setFilms] = useState<Unit[]>([]);   // cutscenes waiting to play; the first is on screen
  const filmDone = useCallback(() => setFilms(f => f.slice(1)), []);
  const [, refresh] = useState(0);
  const redraw = () => refresh(n => n + 1);

  // The loop reads the latest settings without restarting.
  const live = useRef({ frozen: false, speed, selected, cursor });
  useEffect(() => { live.current = { frozen: paused || panel !== null || films.length > 0, speed, selected, cursor }; });

  useEffect(() => {
    const shown = new Set<string>();
    preloadCutscenes(profile.team);
    fx.onCast = unit => { if (claimCutscene(unit.id, shown)) { live.current.frozen = true; setFilms(f => [...f, unit]); } };
    return () => { fx.onCast = () => {}; };
  }, [fx, profile]);

  useEffect(() => {
    const view = new BoardView(canvas.current!, game, fx);
    let frame = 0, last = performance.now(), shown = 0, hiddenAt = 0;
    const run = (seconds: number, step: number) => { for (; seconds > 0 && !game.result && !game.picking && !live.current.frozen; seconds -= step) game.update(Math.min(seconds, step)); };
    const loop = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.1), { frozen, speed, selected, cursor } = live.current;
      last = t;
      if (!frozen) { run(dt * speed, 0.05); fx.update(dt * speed); }
      view.resize(); view.draw(frozen ? 0 : dt, selected, cursor);
      if (t - shown > 100) { shown = t; refresh(n => n + 1); }
      frame = requestAnimationFrame(loop);
    };
    // Phones freeze the page when the screen turns off: on return, play the missed time at once, silently.
    // ponytail: capped at 2.5 h of play so a tab left overnight doesn't hang
    const onVisibility = () => {
      if (document.hidden) { hiddenAt = Date.now(); return; }
      if (!hiddenAt || live.current.frozen) return;
      fx.off = true; run(Math.min((Date.now() - hiddenAt) / 1000, 9000) * live.current.speed, 0.1); fx.off = false;
    };
    frame = requestAnimationFrame(loop);
    document.addEventListener('visibilitychange', onVisibility);
    return () => { cancelAnimationFrame(frame); document.removeEventListener('visibilitychange', onVisibility); };
  }, [game, fx]);

  const { result } = game, over = result !== null;
  const tower = selected >= 0 ? game.grid[selected] : null;
  const waveNow = useRef({ wave: 0, total: 1 });     // enemies when the wave started; splits can add more
  const left = game.spawnQueue.length + game.enemies.length;
  if (waveNow.current.wave !== game.wave) waveNow.current = { wave: game.wave, total: Math.max(1, left) };

  // Tap a hero to select it, or empty ground to build the picked one. While one is selected, any tap closes it.
  function tap(cell: number) {
    if (over) return;
    if (paused) return setPaused(false);
    if (tower || cell < 0) return setSelected(-1);
    if (game.grid[cell]) setSelected(cell); else game.place(cell, pick);
    redraw();
  }
  function onPointerDown(e: PointerEvent<HTMLCanvasElement>) {
    const r = e.currentTarget.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * W / CELL), y = Math.floor((e.clientY - r.top) / r.height * H / CELL);
    setCursor(-1);
    tap(x >= 0 && y >= 0 && x < COLS && y < ROWS ? y * COLS + x : -1);
  }
  function onKeyDown(e: KeyboardEvent) {
    const move = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -COLS, ArrowDown: COLS }[e.key];
    if (move) {
      const from = cursor < 0 ? N >> 1 : cursor, to = from + move;
      if (to >= 0 && to < N && (Math.abs(move) > 1 || Math.floor(to / COLS) === Math.floor(from / COLS))) setCursor(to);
    } else if ((e.key === 'Enter' || e.key === ' ') && cursor >= 0) tap(cursor);
    else if (e.key === 'Escape') setSelected(-1);
    else return;
    e.preventDefault();
  }
  const act = (f: () => void) => () => { f(); redraw(); };
  const upgradeLabel = (tw: Tower) => tw.lv >= game.maxLevel ? 'Max level' : <>Upgrade <Gold n={game.upgradeCost(tw)} /></>;
  const sell = (cell: number) => { game.sell(cell); setSelected(-1); };
  const picked = unitById(pick), taken = Object.entries(game.boon.taken);

  return <div className="game" onPointerDown={unlockAudio}>
    <header className="hud">
      <span className="stat">🚩 <b>{game.wave}{map.waves ? '/' + map.waves : ''}</b></span>
      <span className="stat"><Gold n={game.gold} /></span>
      <span className="stat">❤️ <b>{Math.max(0, game.lives)}</b></span>
      <span className="controls">
        <button aria-label={paused ? 'Resume' : 'Pause'} disabled={over} onClick={() => setPaused(!paused)}>{paused ? '▶' : '⏸'}</button>
        <button aria-label={`Game speed ×${speed}`} onClick={() => { const s = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]; setSpeed(s); store('speed', String(s)); }}>×{speed}</button>
        <button aria-label={muted ? 'Turn sound on' : 'Turn sound off'} onClick={() => { fx.muted = !muted; setMuted(!muted); store('muted', muted ? '0' : '1'); }}>{muted ? '🔇' : '🔊'}</button>
        {!map.waves && <button aria-label="Cards taken" onClick={() => setPanel('cards')}>🎴</button>}
        <button aria-label="Heroes on the board" disabled={over} onClick={() => { setSelected(-1); setPanel('heroes'); }}>📋</button>
        <button aria-label="Help" onClick={() => setPanel('help')}>?</button>
        <button aria-label="End run" disabled={over} onClick={() => setPanel('quit')}>✕</button>
      </span>
    </header>
    <div className="bars">
      <Meter k={1 - left / waveNow.current.total} className={[...game.spawnQueue, ...game.enemies.map(e => e.kind)].some(k => roleOf(k) === 'boss') ? 'boss' : ''}>{left ? left + ' left' : 'Clear!'}</Meter>
      {!map.waves && <Meter k={game.level >= game.levelCap ? 1 : game.xp / xpNeed(game.level)} className="xp">Lv {game.level}/{game.levelCap}{game.cardsDue && !game.picking ? ` · 🎴×${game.cardsDue}` : ''}</Meter>}
    </div>

    <div className="board">
      <canvas ref={canvas} tabIndex={0} onPointerDown={onPointerDown} onKeyDown={onKeyDown} onBlur={() => setCursor(-1)}
        role="application" aria-label={`${map.name}. Arrow keys move, Enter builds ${picked.name} or selects a hero.`} />
      {paused && !over && <button className="overlay paused" onClick={() => setPaused(false)}><b>Paused</b>Tap to resume</button>}
      {game.picking && !over && <div className="overlay"><div className="card" role="dialog" aria-label="Choose a card">
        <h2>Choose a card{game.cardsDue > 1 ? ` (${game.cardsDue} left)` : ''}</h2>
        <div className="offers">{game.offer.map((o, i) => <button key={o.card.name} style={{ borderColor: RARITY[o.tier].color }} onClick={act(() => game.takeCard(i))}>
          <em style={{ color: RARITY[o.tier].color }}>{RARITY[o.tier].name}</em><span>{CARD_ICONS[o.card.name]}</span><b>{o.card.name}</b><small>{cardText(o)}</small>
        </button>)}</div>
        {profile.upgrades.eReroll > 0 && <button disabled={!game.rerolls} onClick={act(() => game.reroll())}>🎲 Reroll ({game.rerolls})</button>}
      </div></div>}
      {films[0] && !over && <Cutscene key={films[0].id} unit={films[0]} onDone={filmDone} />}
      {result && <Result game={game} muted={muted} onRestart={onRestart} onExit={onExit} />}
    </div>

    <div className="dock">
      {tower && !over ? <section className="hero" aria-label={tower.unit.name}>
        <Figure look={tower.unit.look} name={tower.unit.name} size={64} />
        <div className="about">
          <b style={{ color: RARITY[tower.unit.rarity].color }}>{tower.unit.name}</b> <small>Lv {tower.lv + 1}</small>
          <p>{tower.unit.farm ? `+${game.farmOf(tower)} gold every ${+game.cooldownOf(tower).toFixed(2)}s` : <>
            {tower.unit.buff || tower.unit.walls ? '' : <>⚔️ {game.damageOf(tower).toLocaleString('en-US')} · ⏱ {+game.cooldownOf(tower).toFixed(2)}s · </>}🎯 {Math.round(game.rangeOf(tower))}</>}
            {' '}{heroStatuses(tower, game.frost[selected]).map(id => <StatusIcon key={id} id={id} />)}</p>
          <small>{tower.unit.skill ? <><b>{tower.unit.skill.name}</b> · {tower.unit.skill.desc}</> : tower.unit.desc}</small>
        </div>
        <div className="actions">
          <button className="primary" disabled={!game.canUpgrade(selected)} onClick={act(() => game.upgrade(selected))}>{upgradeLabel(tower)}</button>
          <button onClick={act(() => sell(selected))}>Sell <Gold n={game.sellValue(tower)} /></button>
          <button onClick={() => setSelected(-1)}>Close</button>
        </div>
      </section> : <>
        <div className="team">{profile.team.map(unitById).map(u => {
          const count = game.placed(u.id), cap = game.capOf(u);
          return <button key={u.id} aria-pressed={u.id === pick} className={game.gold < u.cost || count >= cap ? 'poor' : ''} style={{ borderColor: RARITY[u.rarity].color }} onClick={() => setPick(u.id)}>
            <Figure look={u.look} name={u.name} size={48} /><Gold n={u.cost} /><small>{count}/{cap}</small>
          </button>;
        })}</div>
        <p className="hint"><b style={{ color: RARITY[picked.rarity].color }}>{picked.name}</b> · {picked.desc}{traits(picked) && <small>{traits(picked)}</small>}</p>
      </>}
    </div>

    {panel === 'quit' && <Dialog title="End this run?" onClose={() => setPanel(null)}>
      <p>You still get gems for the waves you cleared.</p>
      <div className="row"><button className="primary" onClick={() => { game.quit(); setPanel(null); }}>End run</button><button onClick={() => setPanel(null)}>Keep playing</button></div>
    </Dialog>}
    {panel === 'heroes' && <Dialog title="On the board" onClose={() => setPanel(null)}>
      <p><Gold n={game.gold} /></p>
      {game.grid.some(Boolean) ? <ul className="rows">{game.grid.map((tw, i) => tw && <li key={i}>
        <Figure look={tw.unit.look} name="" size={44} /><span><b>{tw.unit.name}</b><small>Lv {tw.lv + 1}</small></span>
        <button className="primary" disabled={!game.canUpgrade(i)} onClick={act(() => game.upgrade(i))}>{upgradeLabel(tw)}</button><button onClick={act(() => sell(i))}>Sell <Gold n={game.sellValue(tw)} /></button>
      </li>)}</ul> : <p>No heroes yet. Pick one and tap the grass.</p>}
    </Dialog>}
    {panel === 'cards' && <Dialog title="Cards taken" onClose={() => setPanel(null)}>
      {taken.length ? <>
        <ul className="rows">{taken.map(([name, tiers]) => <li key={name}><span>{CARD_ICONS[name]} <b>{name}</b></span><small>{tiers.map((n, t) => n ? <em key={t} style={{ color: RARITY[t].color }}>{RARITY[t].name} ×{n} </em> : null)}</small></li>)}</ul>
        <h3>Total</h3>
        <p>{[
          ...(Object.keys(BOON_TEXT) as BoonStat[]).map(s => { const v = game.boon[s] - (s === 'dmg' || s === 'spd' ? 1 : 0); return v > 0 && BOON_TEXT[s](v); }),
          ...Object.entries(game.boon.capOf).map(([id, n]) => `${unitById(id).name}: +${n} placement limit`),
        ].filter(Boolean).join(' · ') || 'Extra lives only'}</p>
      </> : <p>None yet. Level up, or beat a 10th-wave boss.</p>}
    </Dialog>}
    {panel === 'help' && <Dialog title="How to play" onClose={() => setPanel(null)}>
      <CutsceneSetting />
      <p>Pick a hero, then tap the grass to build it. Tap a hero on the board to upgrade or sell it. Don’t let enemies reach the castle.</p>
      <h3>Elements</h3>
      <p>{(['light', 'dark', 'fire', 'ice', 'thunder', 'light'] as const).map(e => ELEMENT_INFO[e].icon + ' ' + ELEMENT_INFO[e].name).join(' › ')}</p>
      <p>Each deals ×1.5 damage to the next one, and ×0.75 to the one before it.</p>
      {([['On your heroes', HERO_STATUSES], ['On enemies', ENEMY_STATUSES]] as const).map(([title, ids]) => <section key={title}><h3>{title}</h3>
        <ul className="rows">{ids.map(id => <li key={id}><StatusIcon id={id} /><span><b>{STATUS[id].name}</b><small>{STATUS[id].info}</small></span></li>)}</ul></section>)}
    </Dialog>}
  </div>;
}

const Gold = ({ n }: { n: number }) => <span className="gold"><i aria-hidden />{n.toLocaleString('en-US')}<span className="sr"> gold</span></span>;
const Meter = ({ k, className, children }: { k: number; className: string; children: ReactNode }) =>
  <div className={'meter ' + className}><i style={{ width: Math.max(0, Math.min(1, k)) * 100 + '%' }} /><span>{children}</span></div>;

function Result({ game, muted, onRestart, onExit }: { game: Game; muted: boolean; onRestart: () => void; onExit: () => void }) {
  const r = game.result!, k = game.difficulty;
  useEffect(() => {
    if (muted) return;
    const timers = Array.from({ length: r.stars }, (_, i) => setTimeout(() => playSound('star'), 600 + i * 350));
    return () => timers.forEach(clearTimeout);
  }, [r, muted]);
  const rows: [string, number][] = [
    [`Waves cleared ${r.cleared} × ${GEMS_PER_WAVE * k}`, r.cleared * GEMS_PER_WAVE * k], [`Bosses ${game.bossKills} × ${GEMS_PER_BOSS * k}`, game.bossKills * GEMS_PER_BOSS * k],
    ['Clear bonus', r.bonus], [`Element of the day ×${DAILY_GEMS}`, r.daily], ['Trait Scrolls', r.scrolls],
  ];
  return <div className="overlay"><div className="card" role="dialog" aria-label="Result">
    <h2>{r.won ? 'Stage clear!' : 'Game over'}</h2>
    {r.won && <p className="stars" aria-label={`${r.stars} of 3 stars`}>{[1, 2, 3].map(n => <span key={n} className={n <= r.stars ? 'got' : ''}>★</span>)}</p>}
    <p className="gems">+{r.gems} 💎</p>
    <ul className="rows">{rows.filter(([, v]) => v > 0).map(([label, v]) => <li key={label}><span>{label}</span><b>+{v}</b></li>)}</ul>
    <div className="row"><button className="primary" onClick={onRestart}>Play again</button><button onClick={onExit}>Back</button></div>
  </div></div>;
}
