import { H, W } from '../../game/config.ts';
import { sceneShape, sceneOval, sceneLine, placeAll, type G, type Rnd } from './helpers.ts';

function floatingShards(g: G) {
  for (const [x, y, s] of [[-20, -10, .7], [2, -13, 1], [25, -22, .5]]) {
    sceneShape(g, '#4b6bb0', [[x - 8 * s, y], [x, y - 20 * s], [x + 9 * s, y], [x, y + 14 * s]]);
    sceneShape(g, '#c0e7fa', [[x, y - 20 * s], [x + 9 * s, y], [x, y + 14 * s]]);
  }
}

function skyDock(g: G) {
  sceneOval(g, '#b3d4ec', 5, 4, 32, 9);
  sceneShape(g, '#ad825e', [[-30, -7], [-12, -16], [24, -16], [36, -7], [23, 1], [-21, 1]]);
  for (const x of [-19, -5, 9, 23]) sceneLine(g, '#765d52', 2, [[x, -11], [x + 4, -3]]);
  sceneLine(g, '#e8edff', 3, [[-20, -9], [-20, -24], [23, -24], [23, -9]]);
  sceneShape(g, '#f8e29c', [[10, -25], [10, -43], [30, -36], [10, -31]]);
}

function lightningTower(g: G) {
  sceneOval(g, '#c3dcf7', 0, 5, 23, 7);
  sceneShape(g, '#8ba1c4', [[-13, 2], [-7, -36], [7, -36], [13, 2]]);
  sceneLine(g, '#e0f2fe', 2, [[-9, -8], [7, -11]]);
  sceneOval(g, '#395488', 0, -37, 13, 5);
  sceneOval(g, '#fef08a', 0, -44, 7, 7);
  sceneLine(g, '#fef9c3', 2.5, [[2, -48], [12, -60], [15, -58], [25, -66]]);
  sceneLine(g, '#fef9c3', 2.5, [[-3, -48], [-10, -55], [-19, -55]]);
}

export function life(g: G, t: number) {
  for (const [i, wingColor] of ['#f8fafc', '#e0f2fe', '#bfdbfe', '#e0f2fe'].entries()) {
    const x = ((t * 22 + 115 - i * 20) % (W + 48)) - 24;
    const y = 174 + i * 7 + Math.sin(t * 1.1 + i) * 5;
    const flap = Math.sin(t * 6 - i * .9) * 6;
    sceneLine(g, '#5673a4', 3.1, [[x - 8, y - flap], [x, y + 1], [x + 7, y - flap * .65]]);
    sceneLine(g, wingColor, 1.7, [[x - 8, y - flap], [x, y + 1], [x + 7, y - flap * .65]]);
  }
}

function skyholdLandmark(g: G) {
  for (const [x, y] of [[-20, 1], [14, 2], [27, 5]]) sceneOval(g, '#dbeafe', x, y, 18, 6);
  for (const [x, h] of [[-20, 28], [0, 46], [20, 32]]) {
    g.fillStyle = '#a5b7df'; g.fillRect(x - 7, -h, 14, h);
    sceneShape(g, '#334f91', [[x - 10, -h], [x, -h - 12], [x + 10, -h]]);
    g.fillStyle = '#e0f2fe'; g.fillRect(x - 2, -h + 7, 4, 9);
  }
  sceneShape(g, '#fef08a', [[0, -52], [10, -51], [4, -46], [9, -45], [-1, -38], [2, -45], [-3, -46]]);
}

export function decor(g: G, rnd: Rnd) {
  for (let i = 0; i < 16; i++) {
    const x = rnd() * W, y = rnd() * H, size = 12 + rnd() * 20;
    sceneOval(g, 'rgba(219,234,254,.24)', x, y, size, size * .23);
    sceneOval(g, 'rgba(219,234,254,.17)', x + size * .35, y - 4, size * .58, size * .23);
  }
  placeAll(g, [[198, 239, 1.34, skyholdLandmark], [53, 157, 0.83, floatingShards], [202, 66, 0.88, skyDock], [83, 371, 1.07, lightningTower]]);
}
