// Turns the colours of the street map into the colours of the Dark theme or the city's own theme, dot by dot.
const MAP_PAINT = (() => {
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => { a = hex(a); b = hex(b); return a.map((v, i) => v + (b[i] - v) * t); };
  const make = { // street map colour -> theme colour
    dark: () => { const g = '#1b2740', ink = '#e3ecfa'; return { '#f2efe9': '#1b2740', '#d9d0c9': '#263552', '#c4b6ab': '#2f4062', '#b5a595': '#394c72', '#e0dfdf': '#222f4b', '#d0d0d0': '#2a3a59', '#ffffff': '#0f1726', '#ededed': '#172238', '#dddde8': '#18233a', '#c9c9d4': '#2b3b5b', '#f7fabf': '#2c3850', '#fcd6a4': '#4a4a5e', '#aad3df': '#17487a', '#bed3dc': '#17487a', '#cfdde2': '#1b4169', '#c8facc': '#1d4a40', '#cdebb0': '#1d4a40', '#add19e': '#235a4a', '#fa8072': '#4a4660', '#000000': ink, '#444444': mix(ink, g, .1), '#777777': mix(ink, g, .32), '#999999': mix(ink, g, .48), '#ac39ac': '#e79bd8', '#c77400': '#f2b469', '#0092da': '#7cc4ff', '#4d80b3': '#86bdf0', '#4a52d0': '#9db4ff', '#734a08': '#dcb27c', '#ffb0b0': '#33364f' }; },
    // the city's own theme, from the few colours in city-theme.js
    city: () => { const m = CITY_THEME.map, g = m.ground; return { '#f2efe9': g, '#d9d0c9': m.building, '#c4b6ab': m.wall, '#b5a595': m.wall, '#e0dfdf': mix(g, m.building, .4), '#d0d0d0': mix(g, m.building, .9), '#ffffff': m.street, '#ededed': mix(m.street, g, .2), '#dddde8': mix(m.street, g, .4), '#c9c9d4': mix(m.building, m.wall, .3), '#f7fabf': m.road, '#fcd6a4': m.bigRoad, '#aad3df': m.water, '#bed3dc': m.water, '#cfdde2': mix(m.water, g, .25), '#c8facc': m.grass, '#cdebb0': m.grass, '#add19e': m.wood, '#fa8072': mix(m.wall, m.sign, .4), '#000000': m.text, '#444444': mix(m.text, g, .14), '#777777': mix(m.text, g, .36), '#999999': mix(m.text, g, .5), '#ac39ac': m.shop, '#c77400': m.sign, '#0092da': m.transport, '#4d80b3': m.transport, '#4a52d0': m.transport, '#734a08': m.sign, '#ffb0b0': mix(g, m.shop, .25) }; } };
  const done = {};
  const table = k => done[k] || (done[k] = (() => {
    const e = Object.entries(make[k]()).map(([f, t]) => [hex(f), typeof t === 'string' ? hex(t) : t]), T = new Uint8Array(64 * 64 * 64 * 3); let o = 0;
    for (let r = 0; r < 64; r++) for (let g = 0; g < 64; g++) for (let b = 0; b < 64; b++) {
      const R = r * 255 / 63, G = g * 255 / 63, B = b * 255 / 63; let w = 0, x = 0, y = 0, z = 0;
      for (const [f, t] of e) { const d = (R - f[0]) ** 2 + (G - f[1]) ** 2 + (B - f[2]) ** 2 + 6, q = 1 / (d * d); w += q; x += q * t[0]; y += q * t[1]; z += q * t[2]; }
      T[o++] = x / w; T[o++] = y / w; T[o++] = z / w;
    } return T; })());
  // Dark is smooth on purpose: colours that are close on the street map stay close here, so the soft edges of letters and buildings stay soft.
  // Brightness only goes one way: white streets darkest, then ground, buildings, walls, and black letters lightest. Otherwise every letter gets a jagged ring.
  // First a line of greys, from black to white. Then each coloured entry pulls the colours around it to its own.
  const lum = c => .3 * c[0] + .59 * c[1] + .11 * c[2], GREYS = ['#000000', '#444444', '#777777', '#999999', '#c4b6ab', '#d9d0c9', '#f2efe9', '#ffffff'], REACH = 2 * 34 ** 2;
  let dark = null;
  const near = (a, b) => Math.exp(-((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2) / REACH);
  const smooth = () => dark || (dark = (() => {
    const all = make.dark(), rgb = t => typeof t === 'string' ? hex(t) : t, line = GREYS.map(f => [lum(hex(f)), rgb(all[f])]);
    const grey = c => { const l = lum(c); let n = 1; while (n < line.length - 1 && l > line[n][0]) n++; const [a, p] = line[n - 1], [b, q] = line[n], t = Math.max(0, Math.min(1, (l - a) / (b - a))); return p.map((v, i) => v + (q[i] - v) * t); };
    const from = Object.keys(all).map(hex), N = from.length, M = from.map((a, r) => { const g = grey(a), t = rgb(all[Object.keys(all)[r]]); return [...from.map((b, c) => near(a, b) + (r === c ? .01 : 0)), ...t.map((v, i) => v - g[i])]; });
    for (let c = 0; c < N; c++) { let p = c; for (let r = c; r < N; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; [M[c], M[p]] = [M[p], M[c]]; for (let r = 0; r < N; r++) if (r !== c) { const f = M[r][c] / M[c][c]; if (f) for (let x = c; x < N + 3; x++) M[r][x] -= f * M[c][x]; } }
    const pull = M.map((r, c) => [0, 1, 2].map(i => r[N + i] / r[c]));
    return c => { const o = grey(c); for (let n = 0; n < N; n++) { const w = near(c, from[n]), p = pull[n]; o[0] += w * p[0]; o[1] += w * p[1]; o[2] += w * p[2]; } return o.map(v => Math.max(0, Math.min(255, Math.round(v)))); };
  })());
  const key = new Int32Array(65536).fill(-1), val = new Uint8Array(65536 * 3); // colours already worked out
  const runDark = d => { const f = smooth();
    for (let i = 0; i < d.length; i += 4) { const c = d[i] << 16 | d[i + 1] << 8 | d[i + 2], h = Math.imul(c, 0x9E3779B1) >>> 16, j = h * 3;
      if (key[h] !== c) { const o = f([d[i], d[i + 1], d[i + 2]]); key[h] = c; val[j] = o[0]; val[j + 1] = o[1]; val[j + 2] = o[2]; }
      d[i] = val[j]; d[i + 1] = val[j + 1]; d[i + 2] = val[j + 2]; } };
  return { table, run(k, d) { if (k === 'dark') return runDark(d); const T = table(k); for (let i = 0; i < d.length; i += 4) { const j = ((d[i] * 63 / 255 + .5 | 0) << 12 | (d[i + 1] * 63 / 255 + .5 | 0) << 6 | (d[i + 2] * 63 / 255 + .5 | 0)) * 3; d[i] = T[j]; d[i + 1] = T[j + 1]; d[i + 2] = T[j + 2]; } } };
})();
