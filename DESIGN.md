---
version: 1
name: Looply
description: |
  A map-first route tool, dark by default with a light theme. The map and the route line are the content;
  the chrome recedes into tinted near-black so the lime loop is the brightest
  thing on screen. One accent, used only where it means something. Rounded,
  thumb-sized controls, because Looply is mostly used on a phone before a run.

colors:              # source of truth: src/constants/theme.js (PALETTES.dark shown;
                     # PALETTES.light has the same keys)
  canvas: "#0b0e0c"        # page and map backdrop
  surface: "#111512"       # sidebar, bottom bar
  raised: "#191e1a"        # controls and cards sitting on a surface
  hover: "#232924"         # hover / pressed fill
  line: "#2a302b"          # hairline dividers, input borders
  line-strong: "#3a423b"   # focused or emphasised borders
  ink: "#eef2ea"           # primary text, key numbers
  ink-muted: "#a8b0a6"     # secondary text, unselected labels
  ink-subtle: "#737c71"    # section labels, captions, icons at rest
  ink-faint: "#525a51"     # hints, disabled
  accent: "#a3e635"        # Looply lime — route, primary action, active state
  accent-bright: "#c2f070" # hover fill of the primary action
  accent-ink: "#c2f070"    # accent-colored text (selected tiles, paved label)
  on-accent: "#0b0e0c"     # text and icons on an accent fill
  info: "#4cc2ee"          # waypoints, area search
  warn: "#f2a93b"          # unpaved surface
  danger: "#f47c6c"        # errors, destructive hover

typography:
  family: Inter, system-ui, sans-serif
  section-label: { size: 11px, weight: 600, transform: uppercase, tracking: 0.08em, color: ink-subtle }
  body: { size: 13px, weight: 500, color: ink-muted }
  caption: { size: 11px, weight: 400, color: ink-faint }
  numeral-xl: { size: 30px, weight: 700, tracking: -0.02em, numerals: tabular, color: ink }
  numeral: { size: 15px, weight: 700, numerals: tabular, color: ink }
  button: { size: 14px, weight: 700 }

radius:
  pill: 9999px   # primary action, segmented controls, toasts, chips
  tile: 12px     # stat cards, inputs
  card: 16px     # grouped settings card, cards floating over the map

elevation:           # per theme, src/constants/theme.js SHADOWS
  float: "0 8px 24px rgba(0,0,0,0.5)"   # anything over the map
  menu: "0 16px 32px rgba(0,0,0,0.6)"   # dropdowns
---

# Looply design language

Influenced by Spotify's player UI, which pushes the interface back so the
content stands out. Looply's palette is its own. The rules below cover how
color, shape and type are used.

## 1. Atmosphere

- **The route is the content.** The map is the album art. Nothing in the UI
  should compete with the lime loop for attention.
- **Tinted near-black.** The neutrals lean slightly green (`#0b0e0c` →
  `#232924`), not the flat greys of a generic dark theme. The chrome then
  reads as part of the same material as the map and the route.
- **Depth comes from tone, not lines.** The sidebar is a step lighter than the
  canvas, and controls are a step lighter than the sidebar. Borders are
  hairlines, used only where tone alone is not enough: inputs, the bottom bar
  edge, and cards over the bright parts of the map.

## 2. Color roles

| Role | Token | Use |
|---|---|---|
| Page / map | `canvas` | `html`, Leaflet container |
| Panel | `surface` | sidebar, bottom stats bar |
| Control | `raised` | segmented tracks, the settings card, stat cards, inputs, secondary buttons |
| Interaction | `hover` | hover and pressed fill on any `raised` element |
| Text | `ink` / `ink-muted` / `ink-subtle` / `ink-faint` | primary → hint |

### The accent rule

Lime (`accent`) is **functional only**. It may appear on:

1. the route and the start marker on the map,
2. the one primary action on screen (Generate Route, Use my location),
3. an "on" state: a switch that is on (and its row icon), the filled part of
   a slider, the focus ring.

It does **not** go on decorative icons, section labels, or ordinary numbers.
If lime is used everywhere, it stops showing what is selected.

**Selection is not "on".** A chosen segment (Running, 10K, Any) inverts to
an `ink` fill with `canvas` text, the way a pressed key looks. Lime there
would put four lime blobs in the sidebar and drown the one that matters,
Generate Route.

`info`, `warn` and `danger` are semantic and are used only for their meaning:
waypoints and area search, unpaved surface, and errors.

### Light theme

Same keys, same rules, inverted tone ladder: `canvas` `#f3f5f0` sits under a
brighter `surface` `#fbfcf9`, and controls step *down* into `raised`
`#eef1ea`. Two values change because the dark ones would fail:

- **Deeper lime** (`#7cc416`) for fills and the route: `#a3e635` washes out
  on a pale map.
- **Accent text is dark green** (`accent-ink` `#3b6809`): lime text on a light
  tint is unreadable. Always use `text-accent-ink`, never `text-accent`, for
  words.

The map swaps CARTO Dark Matter for Positron, the equally quiet light style.

### How theming works

`tailwind.config.js` writes each palette key as a CSS variable
(`--c-accent: 163 230 53`) on `:root` and `:root[data-theme="light"]`, and
every token reads its variable. Switching theme is one attribute on
`<html>`, so class names never change per theme. SVG attributes cannot read
`var()`, so Leaflet path options and Recharts props take the resolved
`palette` as a prop from `App`.

The preference (`system` / `light` / `dark`) is stored on the device, not in
the URL: a shared route opens in the recipient's own theme.

## 3. Shape

- **Pills** for the primary action, toasts and floating status chips. The
  primary button is a full-width pill, 48px tall, pinned to the bottom of the
  sidebar so scrolling the settings never hides it.
- **Segmented controls** for every one-of-N choice (activity, surface, bike,
  distance presets): a `raised` pill track with pill segments inside. The
  selected option's description sits under the track in `ink-subtle`.
- **One grouped card** for route tweaks (well-lit, quiet & green, terrain):
  16px radius, `raised`, rows split by `line` hairlines, each row led by a
  32px round icon chip. Related switches belong in one list, not in separate
  floating tiles.
- **Circles** for single-icon actions: the distance steppers and the route
  prev/next buttons.
- **12px tiles** for stat cards and inputs.
- **16px floating cards** over the map, with `shadow-float` and no border.
- Touch targets are at least 44px on anything you tap repeatedly.

## 4. Type

- Section labels are small uppercase with wide tracking (`section-label`), the
  quiet way to divide the sidebar without rules or boxes. Sections are 24px
  apart; that spacing, not dividers, separates them.
- Key numbers (target distance, route distance, ascent) are bold tabular `ink`.
  Size, not color, makes them stand out.
- Units sit beside numbers in `ink-subtle`, one size down.

## 5. Motion

- Color and transform transitions of 150 ms. Pressing a button scales it to
  97% (`active:scale-[0.97]`) so a tap feels like it registered.
- `prefers-reduced-motion` turns all of it off (handled in `index.css`).

## 6. Don'ts

- No raw hex values in components. Use a Tailwind token; where Tailwind
  can't reach, use the `palette` prop (SVG attributes) or `rgb(var(--c-…))`
  (inline HTML styles).
- No `gray-*`, `lime-*` or `sky-*` Tailwind classes. They bypass the palette.
- No accent-colored borders around unselected things.
- No second accent color.
