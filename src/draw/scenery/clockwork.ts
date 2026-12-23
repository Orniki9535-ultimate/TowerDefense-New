import { H, TAU, W } from '../../game/config.ts';
import { sceneShape, sceneOval, sceneLine, placeAll, type G } from './helpers.ts';

function foundry(g: G) {
  g.fillStyle = '#382d26'; g.fillRect(-29, -29, 58, 32); g.fillRect(13, -54, 10, 36);
  sceneShape(g, '#b45309', [[-31, -28], [-20, -45], [-8, -28], [3, -45], [15, -28], [29, -28]]);
  const teeth = Array.from({ length: 24 }, (_, i) => {
    const a = i * TAU / 24, r = i % 3 === 0 ? 13 : 10;
    return [-8 + Math.cos(a) * r, -10 + Math.sin(a) * r];
  });
  sceneShape(g, '#f59e0b', teeth);
  sceneOval(g, '#382d26', -8, -10, 5, 5);
  g.fillStyle = '#fde68a'; g.fillRect(12, -16, 10, 5);
}

function smeltingVat(g: G) {
  sceneShape(g, '#413330', [[-27, -22], [27, -22], [17, 8], [-17, 8]]);
  sceneOval(g, '#783b25', 0, -22, 27, 11);
  sceneOval(g, '#fb923c', 0, -22, 21, 7);
  sceneLine(g, '#fde68a', 2, [[-13, -22], [-7, -25], [3, -21], [12, -24]]);
  sceneLine(g, '#eab676', 4, [[-20, -9], [0, -4], [20, -9]]);
}

function coalCart(g: G) {
  sceneLine(g, '#a78a75', 3, [[-29, 8], [31, 8]]);
  sceneShape(g, '#28252a', [[-23, -14], [-15, -25], [-3, -18], [8, -26], [23, -13]]);
  sceneShape(g, '#986446', [[-24, -15], [24, -15], [16, 1], [-16, 1]]);
  for (const x of [-13, 13]) sceneOval(g, '#342927', x, 4, 5, 5);
}

function pipeRack(g: G) {
  sceneLine(g, '#44312a', 11, [[-22, 3], [-22, -24], [15, -24], [15, -3], [26, -3]]);
  sceneLine(g, '#c98554', 6, [[-22, 3], [-22, -24], [15, -24], [15, -3], [26, -3]]);
  sceneOval(g, '#563a30', -2, -24, 10, 10);
  sceneOval(g, '#f4c181', -2, -24, 6, 6);
}

export function life(g: G, t: number) {
  for (const [start, y, stride, coat] of [[88, 203, 34, '#d97706'], [253, 235, 20, '#a8a29e']] as [number, number, number, string][]) {
    const phase = t * .58 + start;
    const x = start + Math.sin(phase) * stride;
    const facing = Math.cos(phase) >= 0 ? 1 : -1;
    const step = Math.sin(t * 9 + start) * 2.6;
    sceneOval(g, 'rgba(26,22,21,.4)', x, y + 1, 7, 2);
    sceneLine(g, '#242329', 2, [[x - step, y], [x, y - 5], [x + step, y]]);
    sceneLine(g, coat, 5, [[x, y - 5], [x, y - 11]]);
    sceneLine(g, '#5b3f34', 2, [[x, y - 9], [x + facing * 4, y - 6]]);
    sceneOval(g, '#e8b885', x, y - 13, 2.5, 2.6);
    sceneOval(g, '#fde047', x, y - 15, 3.8, 1.5);
  }
}

export function decor(g: G) {
  for (let y = 15; y < H; y += 22) {
    sceneLine(g, 'rgba(35,26,25,.24)', 1.4, [[0, y], [W, y]]);
    for (let x = (y % 4) * 10; x < W; x += 40) sceneLine(g, 'rgba(35,26,25,.22)', 1, [[x, y], [x, y + 22]]);
  }
  placeAll(g, [[67, 185, 1.2, foundry], [276, 211, 1, smeltingVat], [115, 310, 0.8, coalCart], [100, 85, 0.9, pipeRack]]);
}
