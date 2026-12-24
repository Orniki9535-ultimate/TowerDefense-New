'use client';
import { useEffect, useRef, useState } from 'react';
import { drawMap } from '../draw/board.ts';
import { ELEMENT_INFO } from '../draw/status.ts';
import { DIFFICULTIES, H, RARITY, TEAM_SIZE, W } from '../game/config.ts';
import { MAPS } from '../game/maps.ts';
import { newProfile, toggleTeam, type Profile } from '../game/progress.ts';
import type { GameMap } from '../game/types.ts';
import { UNITS } from '../game/units.ts';
import { CutsceneSetting } from './cutscene.tsx';
import { Figure } from './figure.tsx';
import { GameScreen } from './game-screen.tsx';

// Try-out mode until the lobby, gacha and accounts land: every stage and hero is open, and nothing is saved.
const tryOutProfile = (): Profile => ({
  ...newProfile(), cards: Object.fromEntries(UNITS.map(u => [u.id, 1])), stars: Object.fromEntries(MAPS.filter(m => m.waves).map(m => [m.id, 1])),
});

function MapPicture({ map }: { map: GameMap }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { const g = ref.current!.getContext('2d')!; g.setTransform(0.75, 0, 0, 0.75, 0, 0); drawMap(g, map); }, [map]);
  return <canvas ref={ref} width={W * 0.75} height={H * 0.75} aria-hidden />;
}

export function Play() {
  const [profile, setProfile] = useState(tryOutProfile);
  const [map, setMap] = useState(MAPS[0]);
  const [difficulty, setDifficulty] = useState(1);
  const [run, setRun] = useState(0);                // 0 = choosing; each new number is a fresh run

  if (run) return <GameScreen key={run} map={map} difficulty={difficulty} profile={profile} onRestart={() => setRun(run + 1)} onExit={() => setRun(0)} />;
  const toggle = (id: string) => { const p = structuredClone(profile); if (toggleTeam(p, id)) setProfile(p); };
  const ready = profile.team.length === TEAM_SIZE;
  return <main>
    <h1>Critter Defense</h1>
    <p>Try-out mode: every stage and hero is open. Progress is not saved.</p>
    <CutsceneSetting />
    <h2>Stage</h2>
    <ul className="maps">{MAPS.map(m => <li key={m.id}><button aria-pressed={m === map} onClick={() => setMap(m)}>
      <MapPicture map={m} /><b>{m.name}</b><small>{m.label} {m.element && ELEMENT_INFO[m.element].icon}</small>
    </button></li>)}</ul>
    <h2>Team ({profile.team.length}/{TEAM_SIZE})</h2>
    <p>Tap a hero to add or remove it.</p>
    {RARITY.map((r, i) => <section key={r.name}>
      <h3 style={{ color: r.color }}>{r.name}</h3>
      <ul className="heroes">{UNITS.filter(u => u.rarity === i).map(u => { const on = profile.team.includes(u.id); return <li key={u.id}>
        <button aria-pressed={on} disabled={!on && ready} title={u.desc} onClick={() => toggle(u.id)}><Figure look={u.look} name="" size={64} /><b>{u.name}</b><small>{u.element && ELEMENT_INFO[u.element].icon} {u.cost} gold</small></button>
      </li>; })}</ul>
    </section>)}
    <footer className="start">
      <span><b>{map.name}</b>{map.waves ? <label> · HP <select value={difficulty} onChange={e => setDifficulty(Number(e.target.value))}>{DIFFICULTIES.map(d => <option key={d} value={d}>×{d}</option>)}</select></label> : ''}</span>
      <button className="primary" disabled={!ready} onClick={() => setRun(Date.now())}>{ready ? 'Play' : `Pick ${TEAM_SIZE - profile.team.length} more`}</button>
    </footer>
  </main>;
}
