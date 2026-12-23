import { H, W } from '../../game/config.ts';
import { sceneShape, sceneOval, sceneLine, type G, type Rnd } from './helpers.ts';

export function decor(g: G, rnd: Rnd) {
  for (let i = 0; i < 38; i++) sceneOval(g, 'rgba(196,181,253,.19)', rnd() * W, rnd() * H, 2.5, 1.2);
  // Moon gate, stone lanterns and flowering trees between the two roads.
  sceneOval(g, '#ddd6fe', 180, 100, 32, 32);
  sceneOval(g, '#403b62', 193, 89, 29, 29);
  g.fillStyle = '#a54865'; g.fillRect(146, 158, 8, 48); g.fillRect(206, 158, 8, 48);
  sceneShape(g, '#e58095', [[128, 146], [153, 151], [208, 151], [232, 146], [222, 160], [138, 160]]);
  sceneLine(g, '#ca607d', 5, [[139, 174], [221, 174]]);
  for (const [x, y] of [[72, 110], [288, 110], [154, 300], [206, 300]]) {
    sceneLine(g, '#635371', 4, [[x, y], [x, y - 20]]);
    sceneShape(g, '#9c8aad', [[x - 9, y - 20], [x, y - 29], [x + 9, y - 20]]);
    sceneOval(g, '#fde68a', x, y - 16, 4, 5);
  }
  for (const [x, y] of [[139, 268], [219, 258]]) {
    sceneLine(g, '#6b455c', 6, [[x, y], [x - 3, y - 24], [x + 9, y - 35]]);
    for (const [dx, dy] of [[-10, -23], [2, -31], [11, -38], [15, -22]]) sceneOval(g, '#bf688e', x + dx, y + dy, 11, 7);
  }
}
