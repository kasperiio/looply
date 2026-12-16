/**
 * Looply palettes — the single source for every color in the app.
 *
 * tailwind.config.js turns each key into a CSS variable (`--c-<key>`, as
 * space-separated RGB channels so `/opacity` modifiers work) and a token that
 * reads it, so switching theme is one attribute on <html> and no class names
 * change. Code that styles outside CSS (Leaflet path options, Recharts props:
 * SVG presentation attributes cannot read var()) takes the resolved palette
 * as a prop instead. Rules for using each color: DESIGN.md.
 *
 * Both palettes lean slightly green so the chrome sits in the same family as
 * the lime route instead of beside it.
 */
export const PALETTES = {
  dark: {
    canvas: '#0b0e0c',
    surface: '#111512',
    raised: '#191e1a',
    hover: '#232924',
    line: '#2a302b',
    lineStrong: '#3a423b',

    ink: '#eef2ea',
    inkMuted: '#a8b0a6',
    inkSubtle: '#737c71',
    inkFaint: '#525a51',

    accent: '#a3e635',
    accentBright: '#c2f070',
    accentInk: '#c2f070',
    onAccent: '#0b0e0c',

    info: '#4cc2ee',
    warn: '#f2a93b',
    danger: '#f47c6c',
  },
  light: {
    canvas: '#f3f5f0',
    surface: '#fbfcf9',
    raised: '#eef1ea',
    hover: '#e2e7dc',
    line: '#dce1d6',
    lineStrong: '#c3cabd',

    ink: '#141a15',
    inkMuted: '#475045',
    inkSubtle: '#687265',
    inkFaint: '#949c90',

    // Pure #a3e635 washes out on a pale map and fails as text, so light mode
    // runs a deeper lime for fills and a dark green for accent text.
    accent: '#7cc416',
    accentBright: '#8fd629',
    accentInk: '#3b6809',
    onAccent: '#0f1a04',

    info: '#0b8ac0',
    warn: '#d4850a',
    danger: '#d24a38',
  },
};

/** Shadows are not palette colors but must still differ per theme. */
export const SHADOWS = {
  dark: {
    float: '0 8px 24px rgba(0,0,0,0.5)',
    menu: '0 16px 32px rgba(0,0,0,0.6)',
  },
  light: {
    float: '0 6px 20px rgba(20,26,21,0.12), 0 1px 3px rgba(20,26,21,0.08)',
    menu: '0 16px 32px rgba(20,26,21,0.16)',
  },
};

export const THEME_PREFS = ['system', 'light', 'dark'];

/** camelCase palette key → CSS custom property name. */
export function cssVarName(key) {
  return `--c-${key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`;
}

/** '#rrggbb' → 'r g b', the form `rgb(var(--x) / <alpha>)` needs. */
export function hexToChannels(hex) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}
