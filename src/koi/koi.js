// The koi from rvaclassic.xyz/#pond, drawn the same way: a chain of 20 points per fish, read as a
// grid of coloured cells with a glyph in each. On the site they swim freely. Here every fish follows
// a closed path and every rhythm fits the loop, so the last frame runs into the first.
// Runs in the browser page that render.mjs opens: window.koi.setup(...), then window.koi.draw(t).
(() => {
  const { PI, abs, min, max, round, floor, ceil, sin, cos, atan2, hypot, sqrt, imul } = Math;
  const TAU = 2 * PI;
  const JOINTS = 20;
  const RAMP = ["'", '~', 'v', 'w', 'n', 'm', 'W'];
  const INK = {
    bg: [237, 230, 247], skin: [108, 52, 162], spot: [32, 13, 58], fin: [150, 112, 196], eye: [24, 10, 44],
    glint: [244, 240, 250], shade: [70, 40, 120],
    patch: [[128, 28, 18], [168, 40, 24], [210, 70, 46], [228, 102, 64], [238, 138, 98], [244, 172, 136]],
  };

  const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const rgb = (c) => `rgb(${c.map((v) => v | 0).join(',')})`;
  const hash = (a, b, c) => {
    let h = imul(a, 0x165667b1) ^ imul(b, 0x27d4eb2f) ^ imul(c, 0x55fdc781);
    h ^= h >>> 13; h = imul(h, 0x4bf19f61); h ^= h >>> 16;
    return h >>> 0;
  };
  const rnd = (a, b, c) => hash(a, b, c) / 4294967296;
  const noise = (x, y, s) => {
    const i = floor(x); const j = floor(y); const u = smooth(0, 1, x - i); const v = smooth(0, 1, y - j);
    const a = rnd(i, j, s); const b = rnd(i + 1, j, s); const c = rnd(i, j + 1, s); const d = rnd(i + 1, j + 1, s);
    return a + (b - a) * u + (c - a + (a - b - c + d) * u) * v;
  };
  const heat = (t) => { const q = clamp(t) * 5; const i = min(4, q | 0); return mix(INK.patch[i], INK.patch[i + 1], q - i); };
  // Half the width of the body at a point along it, 0 at the nose and 1 at the tail.
  const girth = (u) => {
    if (u < 0.12) return 0.11 * sin((u / 0.12) * (PI / 2)) ** 0.55;
    if (u < 0.3) return 0.11 + 0.025 * smooth(0.12, 0.3, u);
    return 0.033 + 0.102 * (1 - smooth(0.3, 0.74, u));
  };
  const slash = (a) => {
    const t = ((a % PI) + PI) % PI;
    if (t < PI / 8 || t > (7 * PI) / 8) return '-';
    if (t < (3 * PI) / 8) return '\\';
    return t < (5 * PI) / 8 ? '|' : '/';
  };

  let g; let W; let H; let cw; let ch; let cols; let rows; let period; let fish = []; let dim; let busy; let shade; let cells;

  // A closed path as evenly spaced points: x and y are each a sum of whole turns.
  function track({ at: [cx, cy], turn: [a, b], twist: [c, d], start = 0, back = false }) {
    const points = [];
    let length = 0;
    for (let i = 0; i <= 720; i += 1) {
      const q = (i / 720) * TAU * (back ? -1 : 1) + start;
      const p = [cx + a * cos(q) + c * cos(2 * q + 0.7), cy + b * sin(q) + d * sin(2 * q)];
      if (i) length += hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]);
      points.push([...p, length]);
    }
    return {
      length,
      place(distance) {
        const s = ((distance % length) + length) % length;
        let lo = 0; let hi = 720;
        while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (points[mid][2] <= s) lo = mid; else hi = mid; }
        const t = (s - points[lo][2]) / (points[hi][2] - points[lo][2] || 1);
        return [points[lo][0] + (points[hi][0] - points[lo][0]) * t, points[lo][1] + (points[hi][1] - points[lo][1]) * t];
      },
    };
  }

  function body(f, now) {
    const { L, path } = f;
    const turns = (n, offset = 0) => (TAU * n * now) / period + offset; // n whole turns per loop
    const head = (path.length * now) / period;
    const spine = Array.from({ length: JOINTS }, (_, i) => path.place(head - (i * L) / 19));
    const bend = 0.2 + 1.1 * f.beat;
    const X = []; const Y = []; const TX = []; const TY = [];
    for (let i = 0; i < JOINTS; i += 1) {
      const p = spine[max(0, i - 1)]; const q = spine[min(19, i + 1)];
      const n = hypot(p[0] - q[0], p[1] - q[1]) || 1; const a = i / 19;
      const s = 0.04 * L * (0.05 + 0.95 * a ** 2.2) * bend * sin(turns(f.strokes, f.id) - 4.6 * a);
      X.push(spine[i][0] - ((p[1] - q[1]) / n) * s); Y.push(spine[i][1] + ((p[0] - q[0]) / n) * s);
    }
    for (let i = 0; i < JOINTS; i += 1) {
      const p = max(0, i - 1); const q = min(19, i + 1); const n = hypot(X[p] - X[q], Y[p] - Y[q]) || 1;
      TX.push((X[p] - X[q]) / n); TY.push((Y[p] - Y[q]) / n);
    }

    const base = 1 - 0.25 * f.beat; const flap = 0.18 * (1 - f.beat) * sin(turns(4, f.id));
    const fins = [];
    for (const s of [-1, 1]) {
      const flare = base - s * flap;
      for (const [u, ra, rb, an] of [[0.19, 0.066 * flare, 0.04, 0.85 + 0.5 * (flare - 1)], [0.47, 0.036, 0.018, 0.75]]) {
        const i = (u * 19) | 0; const t = u * 19 - i; const [tx, ty] = [TX[i], TY[i]]; const [nx, ny] = [-ty * s, tx * s];
        const w = (0.85 * girth(u) + 0.4 * ra) * L;
        fins.push([X[i] + (X[i + 1] - X[i]) * t + nx * w, Y[i] + (Y[i + 1] - Y[i]) * t + ny * w,
          -tx * cos(an) + nx * sin(an), -ty * cos(an) + ny * sin(an), ra * L * 1.35, rb * L * 1.2]);
      }
    }

    // What is at a point: 0 water, 1 body, 2 eye, 3 fin, 4 barbel.
    const FAR = (0.26 * L) ** 2; const diagonal = hypot(cw, ch);
    const probe = (px, py) => {
      let b = 0; let near = 1e9;
      for (let i = 0; i < JOINTS; i += 1) { const d = (X[i] - px) ** 2 + (Y[i] - py) ** 2; if (d < near) { near = d; b = i; } }
      if (near > FAR) return null;
      let d2 = 1e9; let u = 0; let sx = 0; let sy = 0;
      for (let i = max(0, b - 1); i <= min(18, b); i += 1) {
        const ex = X[i + 1] - X[i]; const ey = Y[i + 1] - Y[i];
        let t = ((px - X[i]) * ex + (py - Y[i]) * ey) / (ex * ex + ey * ey || 1);
        if (i) t = max(0, t); if (i < 18) t = min(1, t);
        const c = clamp(t); const qx = px - X[i] - ex * c; const qy = py - Y[i] - ey * c; const d = qx * qx + qy * qy;
        if (d < d2) { d2 = d; u = (i + t) / 19; sx = qx; sy = qy; }
      }
      const [tx, ty] = [TX[b], TY[b]]; const v = (-ty * sx + tx * sy) / L; const av = abs(v); const d = sqrt(d2);
      const hit = { r: 0, u, v, d, tx, ty, edge: 0 };
      if (u < 0) { if (-u < 0.05 && abs(av - (0.045 - 0.7 * u)) < 0.016) hit.r = 4; hit.edge = 1e9; return hit; }
      const F = girth(u);
      if (u <= 0.74 && av <= F) { hit.r = u > 0.055 && u < 0.1 && av / F > 0.5 && av / F < 0.85 ? 2 : 1; return hit; }
      const tail = (0.03 + 0.15 * smooth(0.7, 1, u) ** 0.8) * base;
      if (u > 0.68 && u <= 1 && av <= tail && u <= 0.86 + (av / tail) * 0.14) { hit.r = 3; return hit; }
      hit.edge = u > 0.64 ? 0 : d - F * L;
      for (const [fx, fy, ax, ay, ra, rb] of fins) {
        const qx = px - fx; const qy = py - fy;
        if (((qx * ax + qy * ay) / ra) ** 2 + ((qx * ay - qy * ax) / rb) ** 2 < 1) { hit.r = 3; return hit; }
        hit.edge = min(hit.edge, hypot(qx, qy) - ra);
      }
      return hit;
    };

    const strength = 0.96 * (0.72 + 0.28 * f.depth); const pad = 0.2 * L;
    const x0 = max(0, floor((min(...X) - pad) / cw)); const x1 = min(cols - 1, ceil((max(...X) + pad) / cw));
    const y0 = max(0, floor((min(...Y) - pad) / ch)); const y1 = min(rows - 1, ceil((max(...Y) + pad) / ch));
    const down = [round((0.07 * L * f.depth) / cw) + 1, round((0.05 * L * f.depth) / ch) + 1];
    for (let j = y0; j <= y1; j += 1) {
      for (let i = x0; i <= x1; i += 1) {
        let hit = probe((i + 0.5) * cw, (j + 0.5) * ch);
        if (!hit || (!hit.r && hit.edge > 0.72 * diagonal)) continue;
        let cover = 1;
        const deep = hit.r === 1 && girth(hit.u) * L - hit.d > 0.35 * diagonal && hit.u > 0.04 && hit.u < 0.72;
        if (!deep) {
          let n = hit.r ? 1 : 0;
          for (const [a, b] of [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]]) {
            const q = probe((i + a) * cw, (j + b) * ch);
            if (q?.r) { n += 1; if (!hit.r) hit = q; }
          }
          cover = n / 5;
        }
        if (!hit.r) continue;
        paint(f, hit, i, j, { cover, strength, down, turns });
      }
    }
  }

  function paint(f, { r, u, v, tx, ty }, i, j, { cover, strength, down, turns }) {
    const at = j * cols + i; const D = dim[at]; const h0 = hash(i, j, f.id);
    let tile = null; let ta = 0; let glyph = ''; let gc = null; let ga = 1;
    if (r === 4) { glyph = slash(atan2(ty, tx) + (v > 0 ? -0.6 : 0.6)); gc = INK.fin; ga = strength * 0.9; }
    else if (r === 3) { tile = mix(INK.bg, INK.fin, 0.55); ta = 0.62 * strength * cover; if (h0 & 1) { glyph = '.'; gc = INK.skin; ga = strength * cover * 0.8; } }
    else if (r === 2) { tile = INK.eye; ta = strength; glyph = 'o'; gc = INK.glint; }
    else {
      const ac = clamp(abs(v) / (girth(u) || 1));
      const light = clamp(0.22 + 0.5 * sqrt(1 - ac * ac) + 0.18 * (v > 0 ? 1 : -1) * (0.6 * ty - 0.8 * tx) * ac);
      const grain = (noise(14 * u + f.id, 30 * v, f.id + 3) - 0.5) * 0.6;
      const on = ([s, v0, rs, rv]) => ((u - s) / rs) ** 2 + ((v - v0) / rv) ** 2 < 1 + grain;
      const bare = u > 0.74 || ac > 0.9;
      let skin = false;
      if (!bare && f.spots.some(on)) tile = mix(INK.bg, INK.spot, 1 - 0.16 * light);
      else if (!bare && f.patches.some(on)) {
        const sheen = (max(0, sin(11 * u - turns(3, -f.id)) - 0.7) / 0.3) * 0.35;
        tile = heat(0.15 + 0.8 * light + (rnd(f.id, 7, 1) - 0.5) * 0.12 + (noise(9 * u, 22 * v, f.id) - 0.5) * 0.16 + sheen);
      } else { skin = true; tile = mix(INK.bg, INK.skin, 1 - 0.16 * light); }
      const dark = tile.map((c) => c * 0.45);
      if (cover >= 0.8) {
        ta = strength; glyph = RAMP[clamp(round((1 - light) * 4) + ((h0 >> 4) % 3), 0, 6)]; gc = dark; ga = skin ? 0.6 : 1;
        const s = (j + down[1]) * cols + i + down[0];
        if (i + down[0] < cols && j + down[1] < rows) shade[s] = 1;
      } else { ta = strength * cover * 0.55; if ((h0 & 7) === 0) { glyph = '.'; gc = dark; ga = 0.8; } }
    }
    busy[at] = 1;
    cells.push({ i, j, tile, ta: ta * D, glyph, gc, ga: ga * D });
  }

  const letter = (c, i, j) => g.fillText(c, i * cw + cw / 2, j * ch + ch / 2 + 1);

  window.koi = {
    setup(canvas, options) {
      ({ width: W, height: H, cell: cw, period } = options);
      ch = cw + 2; cols = ceil(W / cw); rows = ceil(H / ch);
      canvas.width = round(W * options.scale); canvas.height = round(H * options.scale);
      g = canvas.getContext('2d'); g.scale(options.scale, options.scale);
      g.font = `600 ${round(0.72 * ch)}px Menlo, "DejaVu Sans Mono", monospace`; g.textAlign = 'center'; g.textBaseline = 'middle';
      fish = options.fish.map((f, i) => ({ id: i + 1, beat: 0.6, strokes: 8, depth: 0.9, patches: [], spots: [], ...f, path: track(f) }));
      // The fish fade beneath the words, as they do on the site.
      dim = new Float32Array(cols * rows).fill(1);
      const reach = 4 * cw;
      for (const r of options.words) {
        for (let j = 0; j < rows; j += 1) {
          for (let i = 0; i < cols; i += 1) {
            const x = (i + 0.5) * cw; const y = (j + 0.5) * ch;
            const d = hypot(x - clamp(x, r.left, r.right), y - clamp(y, r.top, r.bottom));
            dim[j * cols + i] = min(dim[j * cols + i], 0.15 + 0.85 * smooth(0, reach, d));
          }
        }
      }
    },
    draw(now) {
      g.clearRect(0, 0, W, H);
      cells = []; busy = new Uint8Array(cols * rows); shade = new Uint8Array(cols * rows);
      [...fish].sort((a, b) => a.depth - b.depth).forEach((f) => body(f, now));
      g.fillStyle = rgb(INK.shade);
      shade.forEach((on, k) => { if (on && !busy[k]) { g.globalAlpha = 0.32 * dim[k]; letter(':', k % cols, (k / cols) | 0); } });
      for (const c of cells) {
        if (c.tile) { g.globalAlpha = c.ta; g.fillStyle = rgb(c.tile); g.fillRect(c.i * cw + 1, c.j * ch + 1, cw - 1, ch - 1); }
        if (c.glyph) { g.globalAlpha = c.ga; g.fillStyle = rgb(c.gc); letter(c.glyph, c.i, c.j); }
      }
      g.globalAlpha = 1;
    },
  };
})();
