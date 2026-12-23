import { H, W } from '../../game/config.ts';
import { sceneShape, sceneOval, sceneLine, placeAll, type G, type Rnd } from './helpers.ts';

function graveyard(g: G) {
  for (const [x, y, h] of [[-22, -5, 14], [0, 4, 20], [24, -10, 12], [13, -24, 10]]) {
    sceneOval(g, '#252439', x + 4, y + 3, 12, 4);
    g.fillStyle = '#817990'; g.fillRect(x - 5, y - h, 10, h);
    sceneOval(g, '#817990', x, y - h, 5, 5);
    sceneLine(g, '#b9aed1', 1.5, [[x - 2, y - h + 3], [x + 2, y - h + 3]]);
  }
}

function moonGate(g: G) {
  for (const x of [-20, 20]) {
    g.fillStyle = '#8e83a6'; g.fillRect(x - 5, -30, 10, 33);
    sceneShape(g, '#a89cba', [[x - 7, -30], [x, -41], [x + 7, -30]]);
  }
  sceneLine(g, '#332b48', 5, [[-19, -18], [-9, -32], [0, -36], [9, -32], [19, -18]]);
  for (const x of [-11, -4, 4, 11]) sceneLine(g, '#4e405e', 2, [[x, -26], [x, 0]]);
  sceneOval(g, '#ddd6fe', 0, -38, 5, 5);
}

function deadTree(g: G) {
  sceneLine(g, '#262132', 8, [[0, 5], [-4, -18], [2, -32], [-3, -48]]);
  sceneLine(g, '#302a3a', 5, [[-2, -19], [-18, -25], [-24, -39]]);
  sceneLine(g, '#302a3a', 4, [[0, -29], [15, -35], [22, -45]]);
  sceneLine(g, '#302a3a', 3, [[16, -35], [25, -33]]);
  sceneOval(g, '#bba6d6', -18, -11, 2.5, 3);
}

export function life(g: G, t: number) {
  for (const [x, y, phase] of [[70, 221, 1], [234, 189, 3.8], [261, 318, 6]]) {
    const drift = Math.sin(t * .55 + phase) * 9;
    sceneOval(g, 'rgba(27,22,43,.32)', x + drift, y, 24, 9);
    sceneOval(g, 'rgba(164,141,195,.14)', x - drift, y + 5, 26, 6);
    const open = Math.max(0, Math.cos(t * .83 + phase));
    if (open < .15) continue;
    g.globalAlpha = open * .85;
    for (const side of [-1, 1]) {
      const eye = x + side * 4 + drift * .3;
      sceneOval(g, '#d8b4fe', eye, y - 2, 2.4, 1.5 * open);
      sceneOval(g, '#fff1ff', eye, y - 2, .9, .8 * open);
    }
    g.globalAlpha = 1;
  }
}

function mooncryptLandmark(g: G) {
  g.fillStyle = '#736b8f'; g.fillRect(-21, -32, 42, 35);
  sceneShape(g, '#352e4f', [[-27, -30], [0, -51], [27, -30]]);
  sceneOval(g, '#ddd6fe', 0, -38, 6, 6);
  sceneOval(g, '#352e4f', 3, -40, 5, 5);
  sceneOval(g, '#29213d', 0, -10, 8, 13);
  g.fillRect(-8, -10, 16, 13);
  for (const x of [-29, 27]) {
    g.fillStyle = '#9c94b1'; g.fillRect(x - 3, -9, 7, 13);
    sceneOval(g, '#9c94b1', x, -9, 3.5, 4);
  }
}

export function decor(g: G, rnd: Rnd) {
  for (let i = 0; i < 22; i++) {
    const x = rnd() * W, y = rnd() * H;
    sceneLine(g, 'rgba(26,21,39,.30)', 1.5, [[x, y], [x + 9, y - 5], [x + 13, y + 2], [x + 23, y + 6]]);
  }
  placeAll(g, [[240, 363, 1.27, mooncryptLandmark], [63, 285, 1, graveyard], [192, 216, 1.05, moonGate], [306, 94, 0.86, deadTree]]);
}
