import { sceneOval, sceneLine, scatter, glowDot, type G, type Rnd } from './helpers.ts';

export function decor(g: G, rnd: Rnd) {
  scatter(rnd, 6, (x, y) => glowDot(g, x, y, 40, 'rgba(147,51,234,.3)', 'rgba(0,0,0,0)'));   // mist
  scatter(rnd, 60, (x, y, r) => sceneOval(g, r() < .5 ? '#a78bfa' : '#f0abfc', x, y, .6 + r(), .6 + r()));
  g.shadowColor = '#a855f7'; g.shadowBlur = 12;
  scatter(rnd, 4, (x, y, r) => { g.save(); g.translate(x, y); g.rotate(r() * 3); sceneOval(g, '#000', 0, 0, 16, 5); g.restore(); });   // void rifts
  g.shadowBlur = 0;
  scatter(rnd, 6, (x, y) => {                                 // dead trees
    sceneLine(g, '#1a0b2e', 3, [[x, y], [x, y - 22]]);
    sceneLine(g, '#1a0b2e', 2, [[x, y - 12], [x - 8, y - 20]]); sceneLine(g, '#1a0b2e', 2, [[x, y - 16], [x + 7, y - 26]]);
  });
  g.shadowColor = '#f472b6'; g.shadowBlur = 6;
  scatter(rnd, 7, (x, y) => { sceneOval(g, '#fde047', x - 4, y, 2.2, 1.4); sceneOval(g, '#fde047', x + 4, y, 2.2, 1.4); });   // eyes in the dark
  g.shadowBlur = 0;
}
