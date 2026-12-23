import { H, W } from '../../game/config.ts';
import { sceneShape, sceneOval, sceneLine, placeAll, type G, type Rnd } from './helpers.ts';

function sunkenTemple(g: G) {
  sceneOval(g, '#123c4f', 0, 7, 39, 9);
  for (const x of [-22, 0, 22]) {
    g.fillStyle = '#83c5bc'; g.fillRect(x - 4, -32, 8, 33);
    g.fillStyle = '#387b7f'; g.fillRect(x, -32, 4, 33);
  }
  sceneShape(g, '#b4ddd0', [[-34, -31], [0, -54], [34, -31]]);
  sceneOval(g, '#0e7490', 0, -37, 5, 5);
  sceneShape(g, '#f5a3a8', [[25, 7], [22, -10], [27, -6], [31, -17], [35, -12], [31, 8]]);
  sceneOval(g, '#a5f3fc', -30, -18, 2, 3);
}

function coralReef(g: G) {
  sceneOval(g, '#193b55', 0, 4, 27, 7);
  sceneLine(g, '#fb7185', 5, [[-5, 4], [-7, -15], [-17, -24], [-18, -33]]);
  sceneLine(g, '#fda4af', 4, [[-7, -14], [-2, -23], [-2, -36]]);
  sceneLine(g, '#5eead4', 5, [[11, 4], [14, -13], [24, -19], [28, -29]]);
  sceneLine(g, '#2dd4bf', 4, [[14, -13], [9, -26], [14, -34]]);
}

function shipwreck(g: G) {
  sceneShape(g, '#704f49', [[-33, -14], [-13, -9], [-7, -13], [2, -6], [31, -18], [19, 3], [-22, 3]]);
  sceneLine(g, '#b98762', 3, [[-24, -6], [-12, -2], [13, -3], [25, -11]]);
  sceneLine(g, '#a57c66', 4, [[3, -5], [-2, -34], [-10, -42]]);
  sceneShape(g, '#679a9e', [[-3, -31], [19, -22], [7, -20], [12, -16], [0, -19]]);
}

function fallenColumns(g: G) {
  sceneOval(g, '#17394a', 0, 2, 23, 8);
  sceneShape(g, '#6eaeaa', [[-18, -3], [8, -18], [17, -9], [-9, 7]]);
  sceneLine(g, '#b8ded1', 2, [[-16, -3], [8, -17]]);
  sceneShape(g, '#407a7e', [[-9, -10], [-4, -12], [-1, -9], [3, -13], [7, -6], [1, -1]]);
}

export function life(g: G, t: number) {
  for (const [i, color] of ['#fde68a', '#a5f3fc', '#fda4af', '#67e8f9'].entries()) {
    const phase = t * .55 - i * .23;
    const facing = Math.cos(phase) >= 0 ? 1 : -1;
    const x = 202 + Math.sin(phase) * 48;
    const y = 270 + i % 2 * 10 + Math.sin(t * 2 + i) * 3;
    const tail = x - 9 * facing;
    sceneShape(g, color, [[x - 3 * facing, y], [tail, y - 3], [tail + Math.sin(t * 12 + i) * 2, y + 3]]);
    sceneOval(g, color, x, y, 5, 2.7);
    sceneOval(g, '#164e63', x + 2.5 * facing, y - .5, .8, .8);
  }
}

export function decor(g: G, rnd: Rnd) {
  for (let i = 0; i < 24; i++) {
    const x = rnd() * W, y = rnd() * H, length = 12 + rnd() * 24;
    sceneLine(g, 'rgba(165,243,252,.18)', 1.4, [[x, y], [x + length * .4, y - 3], [x + length, y]]);
  }
  placeAll(g, [[234, 330, 1.3, sunkenTemple], [145, 155, 0.85, coralReef], [178, 63, 0.95, shipwreck], [48, 305, 0.75, fallenColumns]]);
}
