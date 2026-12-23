import { H, W } from '../../game/config.ts';
import { sceneShape, sceneOval, sceneLine, placeAll, type G, type Rnd } from './helpers.ts';

function rootArch(g: G) {
  sceneLine(g, '#372b2c', 12, [[-25, 5], [-20, -20], [-9, -36], [6, -40], [20, -25], [25, 4]]);
  sceneLine(g, '#798547', 5, [[-22, -11], [-16, -27], [-7, -36], [7, -41], [19, -31]]);
  sceneLine(g, '#74604c', 4, [[-19, -21], [-29, -30], [-32, -43]]);
  sceneLine(g, '#74604c', 4, [[19, -24], [30, -33], [31, -43]]);
}

function sporePool(g: G) {
  sceneOval(g, '#2b3035', 0, -3, 32, 14);
  sceneOval(g, '#837051', 0, -4, 27, 11);
  sceneOval(g, '#a3c663', 0, -6, 22, 8);
  sceneOval(g, '#d9f99d', -6, -8, 10, 2);
  for (const [x, y] of [[-22, -17], [15, -23], [25, -12]]) sceneOval(g, '#e9f8aa', x, y, 2.5, 2.5);
}

function fernBed(g: G) {
  sceneOval(g, '#273c32', 0, 3, 27, 9);
  for (const [x, y] of [[-27, -18], [-14, -31], [0, -36], [14, -27], [27, -15]]) {
    sceneShape(g, '#759751', [[0, 4], [x * .65 - 4, y * .7], [x, y], [x * .65 + 4, y * .7]]);
    sceneLine(g, '#b4c87c', 1.4, [[0, 3], [x * .85, y * .85]]);
  }
}

export function life(g: G, t: number) {
  for (const [anchor, y, phase, color] of [[258, 214, 0, '#e879a6'], [117, 267, 2, '#fbbf74'], [293, 300, 4, '#a3e635']] as [number, number, number, string][]) {
    const x = anchor + Math.sin(t * .7 + phase) * 13;
    const bob = Math.sin(t * 3 + phase) * 4;
    const wing = 1.2 + Math.abs(Math.sin(t * 12 + phase)) * 4;
    sceneOval(g, color, x - wing, y + bob - 2, wing, 2.7);
    sceneOval(g, color, x + wing, y + bob - 2, wing, 2.7);
    sceneOval(g, '#36263a', x, y + bob, 1.1, 3.5);
  }
  const x = 65 + Math.sin(t * .52) * 22;
  const step = Math.sin(t * 13) * 2;
  for (const offset of [-3, 0, 3]) sceneLine(g, '#29241e', 1.1, [[x + offset - step, 351], [x + offset, 347], [x + offset + step, 343]]);
  sceneOval(g, '#e56a55', x, 347, 5, 3.4);
  sceneLine(g, '#4a2931', 1, [[x - 3, 347], [x + 3, 347]]);
}

function sporewoodLandmark(g: G) {
  for (const [x, y, s] of [[-18, 3, .55], [8, 0, 1], [24, 4, .38]]) {
    sceneOval(g, '#c4b5a5', x, y - 10 * s, 6 * s, 14 * s);
    sceneOval(g, '#5b216a', x, y - 26 * s, 21 * s, 12 * s);
    sceneOval(g, '#d94680', x, y - 31 * s, 16 * s, 10 * s);
    sceneOval(g, '#fce7f3', x - 7 * s, y - 34 * s, 3 * s, 2 * s);
    sceneOval(g, '#fce7f3', x + 5 * s, y - 29 * s, 4 * s, 2 * s);
  }
}

export function decor(g: G, rnd: Rnd) {
  for (let i = 0; i < 42; i++) {
    const x = rnd() * W, y = rnd() * H, r = 4 + rnd() * 10;
    sceneOval(g, 'rgba(144,169,82,.22)', x, y, r, r * .42);
  }
  placeAll(g, [[282, 157, 1.45, sporewoodLandmark], [82, 146, 0.92, rootArch], [146, 254, 0.9, sporePool], [295, 322, 0.87, fernBed]]);
}
