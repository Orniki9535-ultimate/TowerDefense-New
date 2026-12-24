// When an ultimate gets its cutscene: the first cast of each hero in a run, however many copies stand on the board.
export const CUTSCENE_MODES = { run: 'Every run', day: 'First time each day', off: 'Never' };
export type CutsceneMode = keyof typeof CUTSCENE_MODES;

export const stored = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
export const store = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* private mode: just not remembered */ } };

export const readMode = (): CutsceneMode => { const m = stored('cutscenes'); return m && Object.hasOwn(CUTSCENE_MODES, m) ? m as CutsceneMode : 'run'; };
export const writeMode = (m: CutsceneMode) => store('cutscenes', m);

const readSeen = (): Record<string, string> => { try { const v = JSON.parse(stored('cutscenesSeen') || '{}'); return v && typeof v === 'object' ? v : {}; } catch { return {}; } };

// True when this cast should play one, and remembers that it did. `shown` holds the heroes already seen this run.
export function claimCutscene(id: string, shown: Set<string>, now = new Date()): boolean {
  const mode = readMode(), today = now.toLocaleDateString('en-CA'), seen = readSeen();      // the player's own calendar day
  if (mode === 'off' || shown.has(id) || (mode === 'day' && seen[id] === today)) return false;
  shown.add(id); store('cutscenesSeen', JSON.stringify({ ...seen, [id]: today }));
  return true;
}
