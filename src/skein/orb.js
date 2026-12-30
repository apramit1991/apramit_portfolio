// The orb: a few hundred translucent shells swept around each other.
// g is a 2D context already centred on the orb; t is time in seconds;
// strength is how much ink shows against the lilac mist (0 to 1).
export function paintOrb(g, t, strength) {
  const mix = (a, b, k) => a + (b - a) * k;
  const step = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
  const inks = [[240, 118, 250], [140, 92, 255], [28, 150, 255], [36, 224, 240], [168, 242, 214], [252, 164, 236]];
  const hue = (h) => { h = ((h % 6) + 6) % 6; const a = inks[Math.floor(h)], b = inks[(Math.floor(h) + 1) % 6], f = h % 1; return [0, 1, 2].map((i) => mix(a[i], b[i], f)); };
  const vivid = strength, mist = [228, 231, 252];
  const shell = (x, y, rx, ry, rot, ink, alpha) => {
    const c = ink.map((v, i) => mix(mist[i], v, vivid));
    g.beginPath();
    g.ellipse(x, y, rx, ry, rot, 0, 6.2832);
    g.fillStyle = 'rgba(' + c.map(Math.round) + ',' + alpha.toFixed(3) + ')';
    g.fill();
  };
  g.globalCompositeOperation = 'source-over';
  for (let j = 0; j < 70; j++) {
    const u = j / 69, turn = -t * 0.4 + u * 3.4 + 2;
    const c = hue(u * 4 + t * 0.3).map((v) => mix(v, 255, 0.62));
    shell(Math.cos(turn) * 26 * u, Math.sin(turn) * 26 * u, mix(214, 150, u), mix(204, 132, u), turn, c, 0.022);
  }
  const N = 190, warm = 0.5 + 0.5 * Math.sin(t * 0.7);
  for (let j = 0; j < N; j++) {
    const u = j / (N - 1);
    const size = mix(182, 26, Math.pow(u, 0.95)) * (1 + 0.05 * Math.sin(t * 0.9 + u * 7));
    const turn = t * 0.7 + u * 5 + 0.9 * Math.sin(t * 0.37 + u * 3.2);
    const away = 6 + (60 + 20 * Math.sin(t * 0.53)) * Math.sin(Math.PI * Math.pow(u, 0.85));
    const flat = 0.86 + 0.13 * Math.sin(t * 0.61 + u * 5.5);
    const pale = 0.55 * (1 - step(0.05, 0.36, u)), deep = step(0.46, 0.8, u) * 0.94;
    const core = [mix(0, 40, warm), mix(92, 24, warm), 255], h = hue(u * 7 - t * 0.42);
    const c = h.map((v, i) => mix(mix(v, 255, pale), core[i], deep));
    shell(Math.cos(turn) * away, Math.sin(turn) * away, size, size * flat, turn * 0.7, c, mix(0.016, 0.1, step(0, 0.65, u)));
    if (j % 3 === 0 && u > 0.2) {
      g.strokeStyle = 'rgba(255,255,255,' + (0.2 * Math.sin(Math.PI * u)).toFixed(3) + ')';
      g.stroke();
    }
  }
  g.globalCompositeOperation = 'screen';
  for (let j = 0; j < 60; j++) {
    const u = j / 59, turn = t * 0.95 + u * 2.4 + 3.6, away = 34 + 26 * Math.sin(Math.PI * u + t * 0.3);
    const size = mix(78, 20, u);
    shell(Math.cos(turn) * away, Math.sin(turn) * away, size, size * 0.74, turn, hue(3.2 + u * 2.4 + t * 0.2), 0.02);
    if (j % 4 === 0) { g.strokeStyle = 'rgba(190,236,255,0.10)'; g.stroke(); }
  }
  g.globalCompositeOperation = 'source-over';
}
