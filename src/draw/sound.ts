// Synthesized sound effects (Web Audio, no files). Browsers only allow audio after a tap, so call unlockAudio() from one.
import type { Sound } from '../game/game.ts';

let ac: AudioContext | null = null;
export function unlockAudio() {
  ac ??= new AudioContext();
  if (ac.state === 'suspended') void ac.resume();
}
function tone(freq: number, dur: number, type: OscillatorType = 'square', vol = 0.06, slide = 1, at = 0) {
  if (!ac) return;
  const t = ac.currentTime + at, o = ac.createOscillator(), gain = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide !== 1) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
  gain.gain.setValueAtTime(vol, t); gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(gain).connect(ac.destination); o.start(t); o.stop(t + dur);
}
const SOUNDS: Record<Sound, () => void> = {
  shoot: () => tone(900, 0.05, 'triangle', 0.025, 0.6),
  hit: () => tone(240, 0.05, 'square', 0.02, 0.5),
  kill: () => { tone(520, 0.07, 'square', 0.04, 1.6); tone(900, 0.06, 'triangle', 0.03, 1, 0.05); },
  summon: () => tone(600, 0.14, 'sine', 0.08, 1.6),
  merge: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.12, 'triangle', 0.06, 1, i * 0.06)),
  leak: () => tone(180, 0.3, 'sawtooth', 0.07, 0.4),
  wave: () => { tone(392, 0.12, 'triangle', 0.06); tone(523, 0.18, 'triangle', 0.06, 1, 0.1); },
  boss: () => { tone(110, 0.5, 'sawtooth', 0.08, 0.7); tone(98, 0.6, 'sawtooth', 0.07, 0.7, 0.35); },
  star: () => tone(1046, 0.16, 'triangle', 0.07, 1.5),
  over: () => [392, 330, 262].forEach((f, i) => tone(f, 0.25, 'triangle', 0.07, 1, i * 0.2)),
};
const last: Partial<Record<Sound, number>> = {};
export function playSound(name: Sound) {            // throttled, so 16 heroes firing don't turn into noise
  const t = performance.now();
  if (t - (last[name] || -60) < 60) return;
  last[name] = t; SOUNDS[name]();
}
