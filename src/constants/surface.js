/** Shared surface styling — map, stats timeline, elevation tooltip */

export const VALID_SURFACE_PREFS = ['paved', 'any', 'trail'];

/**
 * Line colors per surface for the active palette. A function, not a constant:
 * Leaflet and the timeline need real hex values, and those differ per theme.
 */
export function surfaceColors(palette) {
  return {
    paved: palette.accent,
    unpaved: palette.warn,
    unknown: palette.inkMuted,
  };
}

export const SURFACE_LABEL = {
  paved: 'Paved',
  unpaved: 'Unpaved',
  unknown: 'Unknown',
};

export const SURFACE_CLASS = {
  paved: 'text-accent-ink',
  unpaved: 'text-warn',
  unknown: 'text-ink-muted',
};

/** Shared with ElevationChart margins — keeps surface timeline aligned with plot area */
export const ELEVATION_CHART_MARGIN = { top: 4, right: 8, left: -16, bottom: 0 };
export const ELEVATION_CHART_Y_AXIS_WIDTH = 48;
export const ELEVATION_CHART_LEFT_GUTTER_PX =
  ELEVATION_CHART_Y_AXIS_WIDTH + ELEVATION_CHART_MARGIN.left;
export const ELEVATION_CHART_RIGHT_GUTTER_PX = ELEVATION_CHART_MARGIN.right;
