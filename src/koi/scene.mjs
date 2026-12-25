// The pond picture: how big it is, how long it loops, and where each fish swims.
import { POND } from '../content.mjs';
import { C, OUT, esc, rich } from '../theme.mjs';

export const SCENE = {
  width: 880, height: 440, cell: 9, scale: 1.5,
  period: 10, fps: 10,
  // at: middle of the path; turn: its size; twist: how far it leaves an ellipse; back: swims the other way round.
  fish: [
    { L: 262, at: [606, 158], turn: [214, 96], twist: [28, 16], start: 0.6, patches: [[0.1, 0, 0.07, 0.11], [0.34, 0.03, 0.09, 0.1], [0.58, -0.03, 0.08, 0.09]] },
    { L: 236, at: [262, 176], turn: [196, 92], twist: [24, 14], start: 2.6, back: true, patches: [[0.3, 0, 0.1, 0.12], [0.56, 0.02, 0.07, 0.1]], spots: [[0.2, 0.05, 0.022, 0.026], [0.44, -0.05, 0.022, 0.026], [0.5, 0.05, 0.022, 0.026], [0.65, 0, 0.022, 0.026]] },
    { L: 204, at: [470, 126], turn: [312, 74], twist: [34, 12], start: 4.3, depth: 0.78, patches: [[0.11, 0, 0.05, 0.055]] },
    { L: 178, at: [716, 214], turn: [124, 88], twist: [14, 18], start: 5.0, back: true, depth: 0.84, patches: [[0.1, 0, 0.08, 0.11], [0.42, -0.02, 0.1, 0.12]] },
    { L: 108, at: [404, 196], turn: [118, 62], twist: [12, 8], start: 1.1, strokes: 10, depth: 0.64, patches: [[0.4, 0, 0.12, 0.12]] },
  ],
};

export const sceneCss = `
.pond{width:${SCENE.width}px;height:${SCENE.height}px;padding:0}
.pond canvas{position:absolute;inset:0;width:100%;height:100%}
.pond h2{position:absolute;left:0;right:0;bottom:24px;text-align:center;font-size:121px;line-height:.86;letter-spacing:-.045em;color:${C.purple};white-space:nowrap}
.pond .pill{position:absolute;left:26px;top:26px;background:#24104A;font-size:17px}
`;

export const sceneHtml = `<div id="card" class="poster lilac pond"><canvas></canvas>
  <span class="pill" data-words>${esc(POND.tip)} ${OUT}</span><h2><span data-words>${rich(POND.title)}</span></h2></div>`;
