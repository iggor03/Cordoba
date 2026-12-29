// Turns the colours of the street map into the colours of the Dark theme or the city's own theme, dot by dot, so names and edges stay sharp.
const MAP_PAINT = (() => {
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => { a = hex(a); b = hex(b); return a.map((v, i) => v + (b[i] - v) * t); };
  const make = { // street map colour -> theme colour
    dark: () => { const g = '#162031', b = '#1f2b40', ink = '#e3ecfa'; return { '#f2efe9': g, '#d9d0c9': b, '#c4b6ab': '#30405b', '#b5a595': '#3d4f6e', '#e0dfdf': '#1a2538', '#d0d0d0': '#26344c', '#ffffff': '#42557a', '#ededed': '#3d4f72', '#dddde8': '#3a4b6c', '#c9c9d4': '#2f3e59', '#f7fabf': '#4d6189', '#fcd6a4': '#6a6a80', '#aad3df': '#17487a', '#bed3dc': '#17487a', '#cfdde2': '#1b4169', '#c8facc': '#1d4a40', '#cdebb0': '#1d4a40', '#add19e': '#235a4a', '#fa8072': '#a4685f', '#000000': ink, '#444444': mix(ink, g, .1), '#777777': mix(ink, g, .32), '#999999': mix(ink, g, .48), '#ac39ac': '#e79bd8', '#c77400': '#f2b469', '#0092da': '#7cc4ff', '#4d80b3': '#86bdf0', '#4a52d0': '#9db4ff', '#734a08': '#dcb27c', '#ffb0b0': '#7c5a66' }; },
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
  return { table, run(k, d) { const T = table(k); for (let i = 0; i < d.length; i += 4) { const j = ((d[i] * 63 / 255 + .5 | 0) << 12 | (d[i + 1] * 63 / 255 + .5 | 0) << 6 | (d[i + 2] * 63 / 255 + .5 | 0)) * 3; d[i] = T[j]; d[i + 1] = T[j + 1]; d[i + 2] = T[j + 2]; } } };
})();
