'use client';
import { useEffect, useRef, useState } from 'react';
import { H, W } from '../game/config.ts';
import type { Unit } from '../game/types.ts';
import { CUTSCENE_MODES, readMode, writeMode, type CutsceneMode } from './cutscene-rule.ts';

// The drawing code is only fetched once a run starts.
const load = () => import('../draw/cutscene/scenes.ts');
export const preloadCutscenes = (ids: string[]) => { load().then(m => m.preload(ids), () => { /* offline: runs just have no cutscenes */ }); };

// Plays one hero's ultimate over the board, then calls onDone. Tap, Escape or Skip ends it early.
export function Cutscene({ unit, onDone }: { unit: Unit; onDone: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null), skip = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let frame = 0, gone = false;
    const before = document.activeElement as HTMLElement | null, end = () => { if (!gone) { gone = true; onDone(); } };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); end(); } };
    skip.current!.focus({ preventScroll: true }); addEventListener('keydown', onKey);
    load().then(({ film, length, still }) => {
      if (gone) return;
      const canvas = ref.current!, g = canvas.getContext('2d')!, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      canvas.width = Math.round(canvas.clientWidth * Math.min(devicePixelRatio || 1, 2)); canvas.height = Math.round(canvas.width * H / W);
      let t = 0, last = performance.now();
      const loop = (now: number) => {
        // A slow frame stretches the film instead of skipping part of it. The first frame's time can be before `last`.
        t += Math.max(0, Math.min((now - last) / 1000, 0.05)); last = now;
        if (t >= length(unit)) return end();
        const s = canvas.width / W; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H);
        g.save(); film(g, unit, calm ? still(unit) : t); g.restore();
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
    }).catch(end);
    return () => { gone = true; cancelAnimationFrame(frame); removeEventListener('keydown', onKey); if (before?.isConnected) before.focus({ preventScroll: true }); };
  }, [unit, onDone]);
  return <div className="cutscene" role="dialog" aria-label={`${unit.name}: ${unit.skill!.name}`} onClick={onDone}>
    <canvas ref={ref} aria-hidden /><button ref={skip}>Skip</button>
  </div>;
}

export function CutsceneSetting() {
  const [mode, setMode] = useState<CutsceneMode>('run');
  useEffect(() => setMode(readMode()), []);         // after mount, so the server's page matches
  return <label className="setting">Ultimate cutscenes <select value={mode} onChange={e => { const m = e.target.value as CutsceneMode; writeMode(m); setMode(m); }}>
    {Object.entries(CUTSCENE_MODES).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
  </select></label>;
}
