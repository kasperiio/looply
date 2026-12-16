/**
 * Class strings shared by more than one control, so selected/unselected
 * states cannot drift apart between option tiles, presets and toggles.
 * Rules behind them: DESIGN.md.
 */

export const SECTION_LABEL =
  'block text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-subtle';

const PRESS = 'transition-[background-color,color,transform] duration-150 active:scale-[0.97]';

/**
 * One segment of a segmented track (`bg-surface-raised` pill around it).
 * Selected inverts to ink, not lime: lime is kept for "on" and "go"
 * (switches, slider fill, the primary action, the route), see DESIGN.md.
 */
export function segmentClass(selected) {
  return `${PRESS} ${
    selected ? 'bg-ink text-canvas shadow-sm' : 'text-ink-muted hover:text-ink hover:bg-surface-hover'
  }`;
}

/** Container of a segmented control. */
export const SEGMENT_TRACK = 'p-1 rounded-full bg-surface-raised';

/** Round single-icon button (steppers, route prev/next). */
export const ICON_BUTTON =
  `${PRESS} shrink-0 flex items-center justify-center rounded-full bg-surface-raised text-ink-muted hover:bg-surface-hover hover:text-ink disabled:opacity-30 disabled:cursor-not-allowed disabled:active:scale-100`;

/** The one primary action on a screen. */
export const PRIMARY_BUTTON =
  `${PRESS} rounded-full bg-accent hover:bg-accent-bright text-accent-on font-bold disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100`;

/** Card floating over the map. */
export const FLOAT_CARD = 'bg-surface/90 backdrop-blur-md shadow-float';
