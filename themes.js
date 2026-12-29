// Turns the colours of the street map into the colours of the light or dark theme, dot by dot, so names and edges stay sharp.
const MAP_PAINT = (() => {
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => { a = hex(a); b = hex(b); return a.map((v, i) => v + (b[i] - v) * t); };
  const make = { // street map colour -> theme colour
    light: () => { const g = '#f3f3f1', b = '#e3e3e0', ink = '#2b2c2f'; return { '#f2efe9': g, '#d9d0c9': b, '#c4b6ab': '#c6c6c2', '#b5a595': '#b4b4b0', '#e0dfdf': '#ebebe8', '#d0d0d0': '#d6d6d3', '#ffffff': '#ffffff', '#ededed': '#fafaf9', '#dddde8': '#f7f7f6', '#c9c9d4': '#d2d2cf', '#f7fabf': '#ffffff', '#fcd6a4': '#fbf9f4', '#aad3df': '#c5d6df', '#c8facc': '#dbe5d6', '#cdebb0': '#dbe5d6', '#add19e': '#c8d6c2', '#fa8072': '#b9aca6', '#000000': ink, '#444444': mix(ink, g, .14), '#777777': mix(ink, g, .36), '#999999': mix(ink, g, .5), '#ac39ac': '#77787d', '#c77400': '#7d766c', '#0092da': '#5b7f93', '#4d80b3': '#5b7f93', '#4a52d0': '#5b7f93', '#734a08': '#66625c', '#ffb0b0': '#e0dad7' }; },
    dark: () => { const g = '#17181a', b = '#222427', ink = '#ecece9'; return { '#f2efe9': g, '#d9d0c9': b, '#c4b6ab': '#33363b', '#b5a595': '#3f4248', '#e0dfdf': '#1c1e20', '#d0d0d0': '#292b2f', '#ffffff': '#45484e', '#ededed': '#404349', '#dddde8': '#3d4046', '#c9c9d4': '#32353a', '#f7fabf': '#4a4d53', '#fcd6a4': '#52545a', '#aad3df': '#172a36', '#c8facc': '#1c2820', '#cdebb0': '#1c2820', '#add19e': '#24342a', '#fa8072': '#7d6f69', '#000000': ink, '#444444': mix(ink, g, .1), '#777777': mix(ink, g, .32), '#999999': mix(ink, g, .48), '#ac39ac': '#b9bbc0', '#c77400': '#c4b9a8', '#0092da': '#93b7cb', '#4d80b3': '#93b7cb', '#4a52d0': '#93b7cb', '#734a08': '#b3aca2', '#ffb0b0': '#57504e' }; } };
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
