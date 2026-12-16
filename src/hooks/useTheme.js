import { useEffect, useState } from 'react';
import { PALETTES, THEME_PREFS } from '../constants/theme.js';

// Kept in localStorage, not urlState: it is a device preference, and a shared
// route link should open in the recipient's own theme.
const KEY = 'looply.theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

function readPref() {
  try {
    const v = localStorage.getItem(KEY);
    return THEME_PREFS.includes(v) ? v : 'system';
  } catch {
    return 'system';
  }
}

function systemTheme() {
  return window.matchMedia?.(DARK_QUERY).matches === false ? 'light' : 'dark';
}

/**
 * Theme preference ('system' | 'light' | 'dark') and the theme it resolves
 * to. Applies the result to <html data-theme>, which the CSS variables key
 * off; index.html sets the same attribute before first paint so there is no
 * flash, using the same storage key and fallback.
 */
export function useTheme() {
  const [pref, setPref] = useState(readPref);
  const [system, setSystem] = useState(systemTheme);

  useEffect(() => {
    const mq = window.matchMedia?.(DARK_QUERY);
    if (!mq) return undefined;
    const onChange = () => setSystem(mq.matches ? 'dark' : 'light');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const theme = pref === 'system' ? system : pref;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    // Browser chrome (mobile address bar, PWA title bar) follows the canvas.
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', PALETTES[theme].canvas);
  }, [theme]);

  const changePref = (next) => {
    setPref(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Private mode / storage disabled: the choice lasts for this visit only.
    }
  };

  return { pref, theme, palette: PALETTES[theme], setPref: changePref };
}
