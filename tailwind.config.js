import plugin from 'tailwindcss/plugin';
import { PALETTES, SHADOWS, cssVarName, hexToChannels } from './src/constants/theme.js';

const token = (key) => `rgb(var(${cssVarName(key)}) / <alpha-value>)`;

function themeVars(name) {
  const vars = {};
  for (const [key, hex] of Object.entries(PALETTES[name])) {
    vars[cssVarName(key)] = hexToChannels(hex);
  }
  vars['--shadow-float'] = SHADOWS[name].float;
  vars['--shadow-menu'] = SHADOWS[name].menu;
  vars['color-scheme'] = name;
  return vars;
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Token names and their usage rules: DESIGN.md.
      colors: {
        canvas: token('canvas'),
        surface: {
          DEFAULT: token('surface'),
          raised: token('raised'),
          hover: token('hover'),
        },
        line: {
          DEFAULT: token('line'),
          strong: token('lineStrong'),
        },
        ink: {
          DEFAULT: token('ink'),
          muted: token('inkMuted'),
          subtle: token('inkSubtle'),
          faint: token('inkFaint'),
        },
        accent: {
          DEFAULT: token('accent'),
          bright: token('accentBright'),
          ink: token('accentInk'),
          on: token('onAccent'),
        },
        info: token('info'),
        warn: token('warn'),
        danger: token('danger'),
      },
      boxShadow: {
        float: 'var(--shadow-float)',
        menu: 'var(--shadow-menu)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    // Dark is the default so a page with no data-theme yet (first paint,
    // before the inline script in index.html runs) still looks like Looply.
    plugin(({ addBase }) => {
      addBase({
        ':root': themeVars('dark'),
        ':root[data-theme="light"]': themeVars('light'),
      });
    }),
  ],
}
