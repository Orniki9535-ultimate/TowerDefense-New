// Painted backdrops, one per map, plus the small things that move in some of them.
import { H, TAU, W } from '../game/config.ts';

type G = CanvasRenderingContext2D;
type Rnd = () => number;
type Draw = (g: G) => void;

export function sceneShape(g: G, color: string, points: number[][]) {
  g.fillStyle = color; g.beginPath(); g.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) g.lineTo(x, y);
  g.closePath(); g.fill();
}
export function sceneOval(g: G, color: string, x: number, y: number, rx: number, ry: number) {
  g.fillStyle = color; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill();
}
export function sceneLine(g: G, color: string, width: number, points: number[][]) {
  g.strokeStyle = color; g.lineWidth = width; g.lineCap = g.lineJoin = 'round';
  g.beginPath(); g.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) g.lineTo(x, y);
  g.stroke();
}
const scatter = (rnd: Rnd, n: number, f: (x: number, y: number, rnd: Rnd) => void) => { for (let i = 0; i < n; i++) f(rnd() * W, rnd() * H, rnd); };
const glowDot = (g: G, x: number, y: number, r: number, inner: string, outer: string) => {
  const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, inner); gr.addColorStop(1, outer);
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
};
const wiggle = (rnd: Rnd, x: number, y: number, n: number, dx: number, dy?: number) => {
  const p = [[x, y]];
  for (let k = 0; k < n; k++) p.push([x += rnd() * dx * 2 - dx, y += dy ? rnd() * dy : rnd() * dx * 2 - dx]);
  return p;
};
const placeAll = (g: G, items: [number, number, number, Draw][]) => {
  for (const [x, y, scale, draw] of items) { g.save(); g.translate(x, y); g.scale(scale, scale); draw(g); g.restore(); }
};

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

function drawReefFish(g: G, t: number) {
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

function drawFoundryWorkers(g: G, t: number) {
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

function drawForestSprites(g: G, t: number) {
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

function drawEyesInFog(g: G, t: number) {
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

function drawSkyBirds(g: G, t: number) {
  for (const [i, wingColor] of ['#f8fafc', '#e0f2fe', '#bfdbfe', '#e0f2fe'].entries()) {
    const x = ((t * 22 + 115 - i * 20) % (W + 48)) - 24;
    const y = 174 + i * 7 + Math.sin(t * 1.1 + i) * 5;
    const flap = Math.sin(t * 6 - i * .9) * 6;
    sceneLine(g, '#5673a4', 3.1, [[x - 8, y - flap], [x, y + 1], [x + 7, y - flap * .65]]);
    sceneLine(g, wingColor, 1.7, [[x - 8, y - flap], [x, y + 1], [x + 7, y - flap * .65]]);
  }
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

function skyholdLandmark(g: G) {
  for (const [x, y] of [[-20, 1], [14, 2], [27, 5]]) sceneOval(g, '#dbeafe', x, y, 18, 6);
  for (const [x, h] of [[-20, 28], [0, 46], [20, 32]]) {
    g.fillStyle = '#a5b7df'; g.fillRect(x - 7, -h, 14, h);
    sceneShape(g, '#334f91', [[x - 10, -h], [x, -h - 12], [x + 10, -h]]);
    g.fillStyle = '#e0f2fe'; g.fillRect(x - 2, -h + 7, 4, 9);
  }
  sceneShape(g, '#fef08a', [[0, -52], [10, -51], [4, -46], [9, -45], [-1, -38], [2, -45], [-3, -46]]);
}

// Static scenery under the road. `rnd` is seeded, so a map always looks the same.
export const DECOR: Record<string, (g: G, rnd: Rnd) => void> = {
  meadow(g, rnd) {
    g.strokeStyle = 'rgba(40,90,30,.35)'; g.lineWidth = 1.4; g.lineCap = 'round';
    for (let i = 0; i < 140; i++) {                           // grass tufts
      const x = rnd() * W, y = rnd() * H;
      g.beginPath(); g.moveTo(x - 3, y); g.lineTo(x - 4, y - 5); g.moveTo(x, y); g.lineTo(x, y - 7); g.moveTo(x + 3, y); g.lineTo(x + 4, y - 5); g.stroke();
    }
    for (let i = 0; i < 26; i++) {                            // flowers
      const x = rnd() * W, y = rnd() * H;
      g.fillStyle = ['#fff', '#fde68a', '#f9a8d4'][i % 3];
      for (let a = 0; a < 5; a++) { g.beginPath(); g.arc(x + Math.cos(a * 1.26) * 2.4, y + Math.sin(a * 1.26) * 2.4, 1.7, 0, TAU); g.fill(); }
      g.fillStyle = '#f59e0b'; g.beginPath(); g.arc(x, y, 1.3, 0, TAU); g.fill();
    }
  },
  desert(g, rnd) {
    g.strokeStyle = 'rgba(160,100,40,.28)'; g.lineWidth = 1.5;
    for (let i = 0; i < 45; i++) {                            // dune ripples
      const x = rnd() * W, y = rnd() * H;
      g.beginPath(); g.arc(x, y + 12, 10 + rnd() * 8, Math.PI * 1.2, Math.PI * 1.8); g.stroke();
    }
    g.fillStyle = '#b77d42';
    for (let i = 0; i < 20; i++) { g.beginPath(); g.ellipse(rnd() * W, rnd() * H, 2 + rnd() * 2.5, 1.6 + rnd() * 1.5, 0, 0, TAU); g.fill(); }
    g.strokeStyle = '#2f6b30'; g.lineWidth = 1.4;
    for (let i = 0; i < 8; i++) {                             // little cacti
      const x = rnd() * W, y = rnd() * H;
      g.fillStyle = '#5aa354';
      for (const [rx, ry, rw, rh] of [[-3, -14, 6, 17], [-8, -9, 4, 7], [4, -11, 4, 7]]) { g.beginPath(); g.roundRect(x + rx, y + ry, rw, rh, 2); g.fill(); g.stroke(); }
    }
  },
  volcano(g, rnd) {
    g.fillStyle = '#3b2e2c';
    for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(rnd() * W, rnd() * H, 3 + rnd() * 5, 2 + rnd() * 3, rnd() * 3, 0, TAU); g.fill(); }
    g.strokeStyle = '#f97316'; g.lineWidth = 2; g.shadowColor = '#fbbf24'; g.shadowBlur = 8;
    for (let i = 0; i < 14; i++) {                            // lava cracks
      let x = rnd() * W, y = rnd() * H; g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 4; k++) g.lineTo(x += rnd() * 22 - 11, y += rnd() * 22 - 11);
      g.stroke();
    }
    for (let i = 0; i < 4; i++) {                             // lava pools
      const x = rnd() * W, y = rnd() * H, gr = g.createRadialGradient(x, y, 1, x, y, 12);
      gr.addColorStop(0, '#fde047'); gr.addColorStop(0.6, '#f97316'); gr.addColorStop(1, 'rgba(220,38,38,0)');
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, 12, 8, 0, 0, TAU); g.fill();
    }
    g.shadowBlur = 0;
  },
  snow(g, rnd) {
    g.fillStyle = 'rgba(255,255,255,.65)';
    for (let i = 0; i < 16; i++) { g.beginPath(); g.ellipse(rnd() * W, rnd() * H, 10 + rnd() * 10, 4 + rnd() * 3, 0, 0, TAU); g.fill(); }
    g.fillStyle = '#fff';
    for (let i = 0; i < 60; i++) { g.beginPath(); g.arc(rnd() * W, rnd() * H, 0.6 + rnd(), 0, TAU); g.fill(); }
    g.strokeStyle = '#173d33'; g.lineWidth = 1.2;
    for (let i = 0; i < 9; i++) {                             // pines with snowy tips
      const x = rnd() * W, y = rnd() * H;
      g.fillStyle = '#7c4a2a'; g.fillRect(x - 1.5, y - 2, 3, 5);
      for (let k = 0; k < 3; k++) {
        const ty = y - 4 - k * 6, w = 9 - k * 2.5;
        g.fillStyle = '#2f7a5f'; g.beginPath(); g.moveTo(x - w, ty); g.lineTo(x, ty - 9); g.lineTo(x + w, ty); g.closePath(); g.fill(); g.stroke();
      }
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x - 2.5, y - 20); g.lineTo(x, y - 25); g.lineTo(x + 2.5, y - 20); g.fill();
    }
  },
  sunken(g, rnd) {
    for (let i = 0; i < 24; i++) {
      const x = rnd() * W, y = rnd() * H, length = 12 + rnd() * 24;
      sceneLine(g, 'rgba(165,243,252,.18)', 1.4, [[x, y], [x + length * .4, y - 3], [x + length, y]]);
    }
    placeAll(g, [[234, 330, 1.3, sunkenTemple], [145, 155, 0.85, coralReef], [178, 63, 0.95, shipwreck], [48, 305, 0.75, fallenColumns]]);
  },
  clockwork(g, rnd) {
    for (let y = 15; y < H; y += 22) {
      sceneLine(g, 'rgba(35,26,25,.24)', 1.4, [[0, y], [W, y]]);
      for (let x = (y % 4) * 10; x < W; x += 40) sceneLine(g, 'rgba(35,26,25,.22)', 1, [[x, y], [x, y + 22]]);
    }
    placeAll(g, [[67, 185, 1.2, foundry], [276, 211, 1, smeltingVat], [115, 310, 0.8, coalCart], [100, 85, 0.9, pipeRack]]);
  },
  sporewood(g, rnd) {
    for (let i = 0; i < 42; i++) {
      const x = rnd() * W, y = rnd() * H, r = 4 + rnd() * 10;
      sceneOval(g, 'rgba(144,169,82,.22)', x, y, r, r * .42);
    }
    placeAll(g, [[282, 157, 1.45, sporewoodLandmark], [82, 146, 0.92, rootArch], [146, 254, 0.9, sporePool], [295, 322, 0.87, fernBed]]);
  },
  mooncrypt(g, rnd) {
    for (let i = 0; i < 22; i++) {
      const x = rnd() * W, y = rnd() * H;
      sceneLine(g, 'rgba(26,21,39,.30)', 1.5, [[x, y], [x + 9, y - 5], [x + 13, y + 2], [x + 23, y + 6]]);
    }
    placeAll(g, [[240, 363, 1.27, mooncryptLandmark], [63, 285, 1, graveyard], [192, 216, 1.05, moonGate], [306, 94, 0.86, deadTree]]);
  },
  skyhold(g, rnd) {
    for (let i = 0; i < 16; i++) {
      const x = rnd() * W, y = rnd() * H, size = 12 + rnd() * 20;
      sceneOval(g, 'rgba(219,234,254,.24)', x, y, size, size * .23);
      sceneOval(g, 'rgba(219,234,254,.17)', x + size * .35, y - 4, size * .58, size * .23);
    }
    placeAll(g, [[198, 239, 1.34, skyholdLandmark], [53, 157, 0.83, floatingShards], [202, 66, 0.88, skyDock], [83, 371, 1.07, lightningTower]]);
  },
  'moon-sanctuary'(g, rnd) {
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
  },
  'endless-fire'(g, rnd) {
    scatter(rnd, 24, (x, y, r) => sceneShape(g, r() < .5 ? '#2b1410' : '#3f1d14', [[x, y], [x + 6 + r() * 6, y - 4], [x + 10, y + 5], [x + 2, y + 8]]));   // obsidian
    g.shadowColor = '#f97316'; g.shadowBlur = 10;
    scatter(rnd, 5, (x, y) => { const p = wiggle(rnd, x, y, 5, 18, 26); sceneLine(g, '#ea580c', 6, p); sceneLine(g, '#fde047', 2, p); });   // lava rivers
    scatter(rnd, 5, (x, y) => glowDot(g, x, y, 14, '#fde047', 'rgba(220,38,38,0)'));   // lava pools
    scatter(rnd, 9, (x, y) => {                                 // little flames
      for (const [c, s] of [['#f97316', 1], ['#fde047', .55]] as [string, number][]) {
        g.fillStyle = c; g.beginPath(); g.moveTo(x, y - 10 * s); g.quadraticCurveTo(x + 7 * s, y, x, y + 5 * s); g.quadraticCurveTo(x - 7 * s, y, x, y - 10 * s); g.fill();
      }
    });
    g.shadowBlur = 0;
  },
  'endless-ice'(g, rnd) {
    scatter(rnd, 5, (x, y) => {                                 // frozen ponds
      const gr = g.createLinearGradient(x - 20, y - 10, x + 20, y + 10); gr.addColorStop(0, '#a5f3fc'); gr.addColorStop(1, '#38bdf8');
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, 22, 11, 0, 0, TAU); g.fill();
      sceneLine(g, 'rgba(255,255,255,.8)', 2, [[x - 12, y - 3], [x - 2, y - 6]]);
    });
    scatter(rnd, 12, (x, y) => sceneLine(g, 'rgba(255,255,255,.7)', 1.2, wiggle(rnd, x, y, 4, 12)));   // cracks
    scatter(rnd, 7, (x, y) => {                                 // crystal clusters
      for (const [dx, h] of [[-7, 14], [0, 22], [7, 12]]) {
        sceneShape(g, '#67e8f9', [[x + dx, y - h], [x + dx + 4, y - h / 2], [x + dx, y], [x + dx - 4, y - h / 2]]);
        sceneShape(g, '#ecfeff', [[x + dx, y - h], [x + dx + 4, y - h / 2], [x + dx, y - h / 2]]);
      }
    });
    scatter(rnd, 50, (x, y) => sceneOval(g, '#fff', x, y, 1, 1));
  },
  'endless-thunder'(g, rnd) {
    scatter(rnd, 8, (x, y) => { for (let k = 0; k < 4; k++) sceneOval(g, 'rgba(30,27,75,.45)', x + k * 9, y + (k % 2) * 4, 12, 9); });   // storm shadows
    scatter(rnd, 16, (x, y, r) => { const s = 8 + r() * 10; sceneShape(g, '#2e2e48', [[x - s, y], [x, y - s * 1.6], [x + s, y]]); sceneShape(g, '#45456a', [[x, y - s * 1.6], [x + s, y], [x + s * .3, y]]); });   // crags
    g.shadowColor = '#fde047'; g.shadowBlur = 8;
    scatter(rnd, 6, (x, y) => sceneLine(g, '#facc15', 2, [[x, y], [x + 6, y + 10], [x - 2, y + 12], [x + 5, y + 24]]));   // lightning scars
    scatter(rnd, 6, (x, y) => sceneShape(g, '#fef08a', [[x, y - 9], [x + 5, y], [x, y + 9], [x - 5, y]]));   // tesla crystals
    g.shadowBlur = 0;
  },
  'endless-light'(g, rnd) {
    g.fillStyle = 'rgba(255,255,255,.22)';                    // sun rays from the sanctum
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; g.beginPath(); g.moveTo(180, 220); g.arc(180, 220, 320, a, a + .14); g.fill(); }
    scatter(rnd, 6, (x, y) => {                                 // golden rune circles
      g.strokeStyle = 'rgba(217,119,6,.55)'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 12, 0, TAU); g.stroke();
      g.beginPath(); for (let k = 0; k < 5; k++) { const a = k * 4 / 5 * Math.PI - Math.PI / 2; g.lineTo(x + Math.cos(a) * 12, y + Math.sin(a) * 12); } g.closePath(); g.stroke();
    });
    scatter(rnd, 6, (x, y) => {                                 // marble pillars
      sceneOval(g, 'rgba(146,64,14,.2)', x, y + 2, 9, 3);
      g.fillStyle = '#fff'; g.fillRect(x - 5, y - 20, 10, 20); g.fillStyle = '#e7e5e4'; g.fillRect(x + 1, y - 20, 4, 20);
      g.fillStyle = '#fde68a'; g.fillRect(x - 7, y - 23, 14, 4);
    });
    scatter(rnd, 5, (x, y) => { for (let k = 0; k < 3; k++) sceneOval(g, 'rgba(255,255,255,.8)', x + k * 10, y - (k % 2) * 5, 10, 7); });   // clouds
    scatter(rnd, 18, (x, y) => { for (let k = 0; k < 4; k++) sceneOval(g, '#fff', x + Math.cos(k * 1.57) * 2.5, y + Math.sin(k * 1.57) * 2.5, 2, 2); sceneOval(g, '#f59e0b', x, y, 1.4, 1.4); });   // flowers
  },
  'endless-dark'(g, rnd) {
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
  },
};

// Ambient motion, `t` in seconds.
export const LIFE: Record<string, (g: G, t: number) => void> = {
  sunken: drawReefFish,
  clockwork: drawFoundryWorkers,
  sporewood: drawForestSprites,
  mooncrypt: drawEyesInFog,
  skyhold: drawSkyBirds,
};
