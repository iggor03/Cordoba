// The theme of this city: its colours and its small logo. NEW FOR EVERY CITY, see "Themes" in MANUAL.md. Nothing else in the app knows them.
// Córdoba: brick red and cream from the arches of the Mezquita, whitewashed walls, the green of the orange trees, the river.
const CITY_THEME = {
  name: 'Córdoba',                         // both texts are translated in part @info of the language files
  note: 'Colours of the Mezquita arches',
  dark: false,                             // true if the background is dark
  page: {                                  // the panel, tabs and buttons
    back: '#fdf5e6', soft: '#f5e6c9', line: '#e6d0a8', text: '#3b1710', quiet: '#74503f',
    main: '#a83a25', onMain: '#fff7e8',    // buttons, links, pins
    bar: '#8e2f1e', onBar: '#fbe6c8',      // the row of tabs and the message box
    seen: '#f0a028', onSeen: '#2d1503',    // visited: always a clear orange or yellow
    closed: '#b3261e'
  },
  route: { line: '#8e2f1e', edge: '#fff7e8', later: '#c08a78' },
  map: {                                   // the street map is painted with these
    ground: '#f8eed9', building: '#ead6b4', wall: '#cbab80', street: '#fffdf7', road: '#ffeebb', bigRoad: '#ffd9a0',
    water: '#92c0c4', grass: '#d3dba4', wood: '#b3c386', sign: '#8a4a20', shop: '#a3305f', transport: '#2c7186', text: '#4f1f14'
  },
  // about 64 by 64, own drawing, no text, readable at 48 pixels
  logo: `<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#fbf1de"/><path fill="#a83a25" d="M49.5 31.0L57.0 31.0A25 25 0 0 0 56.0 24.0L48.8 26.1A17.5 17.5 0 0 1 49.5 31.0Z"/><path fill="#f0cf9b" d="M48.8 26.1L56.0 24.0A25 25 0 0 0 53.0 17.5L46.7 21.5A17.5 17.5 0 0 1 48.8 26.1Z"/><path fill="#a83a25" d="M46.7 21.5L53.0 17.5A25 25 0 0 0 48.4 12.1L43.5 17.8A17.5 17.5 0 0 1 46.7 21.5Z"/><path fill="#f0cf9b" d="M43.5 17.8L48.4 12.1A25 25 0 0 0 42.4 8.3L39.3 15.1A17.5 17.5 0 0 1 43.5 17.8Z"/><path fill="#a83a25" d="M39.3 15.1L42.4 8.3A25 25 0 0 0 35.6 6.3L34.5 13.7A17.5 17.5 0 0 1 39.3 15.1Z"/><path fill="#f0cf9b" d="M34.5 13.7L35.6 6.3A25 25 0 0 0 28.4 6.3L29.5 13.7A17.5 17.5 0 0 1 34.5 13.7Z"/><path fill="#a83a25" d="M29.5 13.7L28.4 6.3A25 25 0 0 0 21.6 8.3L24.7 15.1A17.5 17.5 0 0 1 29.5 13.7Z"/><path fill="#f0cf9b" d="M24.7 15.1L21.6 8.3A25 25 0 0 0 15.6 12.1L20.5 17.8A17.5 17.5 0 0 1 24.7 15.1Z"/><path fill="#a83a25" d="M20.5 17.8L15.6 12.1A25 25 0 0 0 11.0 17.5L17.3 21.5A17.5 17.5 0 0 1 20.5 17.8Z"/><path fill="#f0cf9b" d="M17.3 21.5L11.0 17.5A25 25 0 0 0 8.0 24.0L15.2 26.1A17.5 17.5 0 0 1 17.3 21.5Z"/><path fill="#a83a25" d="M15.2 26.1L8.0 24.0A25 25 0 0 0 7.0 31.0L14.5 31.0A17.5 17.5 0 0 1 15.2 26.1Z"/><path fill="#a83a25" d="M39.3 37.4L45.1 40.1A14.5 14.5 0 0 0 46.5 33.9L40.0 33.9A8 8 0 0 1 39.3 37.4Z"/><path fill="#f0cf9b" d="M40.0 33.9L46.5 33.9A14.5 14.5 0 0 0 45.0 27.6L39.2 30.5A8 8 0 0 1 40.0 33.9Z"/><path fill="#a83a25" d="M39.2 30.5L45.0 27.6A14.5 14.5 0 0 0 41.0 22.6L37.0 27.7A8 8 0 0 1 39.2 30.5Z"/><path fill="#f0cf9b" d="M37.0 27.7L41.0 22.6A14.5 14.5 0 0 0 35.2 19.9L33.8 26.2A8 8 0 0 1 37.0 27.7Z"/><path fill="#a83a25" d="M33.8 26.2L35.2 19.9A14.5 14.5 0 0 0 28.8 19.9L30.2 26.2A8 8 0 0 1 33.8 26.2Z"/><path fill="#f0cf9b" d="M30.2 26.2L28.8 19.9A14.5 14.5 0 0 0 23.0 22.6L27.0 27.7A8 8 0 0 1 30.2 26.2Z"/><path fill="#a83a25" d="M27.0 27.7L23.0 22.6A14.5 14.5 0 0 0 19.0 27.6L24.8 30.5A8 8 0 0 1 27.0 27.7Z"/><path fill="#f0cf9b" d="M24.8 30.5L19.0 27.6A14.5 14.5 0 0 0 17.5 33.9L24.0 33.9A8 8 0 0 1 24.8 30.5Z"/><path fill="#a83a25" d="M24.0 33.9L17.5 33.9A14.5 14.5 0 0 0 18.9 40.1L24.7 37.4A8 8 0 0 1 24.0 33.9Z"/><path fill="#7a5a44" d="M7 31h7.5v25H7zM49.5 31H57v25h-7.5z"/><path fill="#c99a5b" d="M5.5 29h10.5v4H5.5zM48 29h10.5v4H48z"/><path fill="#a83a25" d="M5 56h54v3H5z"/></svg>`
};
