import {
  Zap, Bike, Footprints,
  Sun, Trees, Mountain,
  Loader2, X, Github, Moon, Monitor,
} from 'lucide-react';
import { VALID_SURFACE_PREFS } from '../constants/surface.js';
import DistanceControl from './DistanceControl.jsx';
import LooplyMark from './LooplyMark.jsx';
import Toggle from './Toggle.jsx';
import OptionGroup from './OptionGroup.jsx';
import StartPointSearch from './StartPointSearch.jsx';
import { terrainLabel } from '../constants/terrain.js';
import { PRIMARY_BUTTON, SECTION_LABEL } from './styles.js';
import { THEME_PREFS } from '../constants/theme.js';

const THEME_UI = {
  system: { icon: Monitor, label: 'System' },
  light: { icon: Sun, label: 'Light' },
  dark: { icon: Moon, label: 'Dark' },
};

const HEADER_BUTTON =
  'w-9 h-9 flex items-center justify-center rounded-full text-ink-subtle hover:text-ink hover:bg-surface-hover transition-colors';

const SURFACE_OPTIONS = [
  { value: 'paved', label: 'Road', description: 'Asphalt & paved surfaces' },
  { value: 'any', label: 'Any', description: 'Mix of whatever is nearby' },
  { value: 'trail', label: 'Unpaved', description: 'Dirt, gravel & footpaths' },
].filter((o) => VALID_SURFACE_PREFS.includes(o.value));

const BIKE_TYPE_OPTIONS = [
  { value: 'road', label: 'Road', description: 'Fast riding on asphalt' },
  { value: 'gravel', label: 'Gravel', description: 'Forest roads & smooth gravel' },
  { value: 'mtb', label: 'MTB', description: 'Singletrack & technical trails' },
];

const ACTIVITY_OPTIONS = [
  { value: 'running', label: 'Running', icon: Footprints },
  { value: 'cycling', label: 'Cycling', icon: Bike },
];

export default function Sidebar({
  startLabel,
  distance,
  mode,
  bikeType,
  surfacePref,
  wellLit,
  scenic,
  elevationBias,
  onStartSearch,
  onDistanceChange,
  onModeChange,
  onBikeTypeChange,
  onSurfaceChange,
  onLitToggle,
  onScenicToggle,
  onElevationChange,
  onGenerate,
  loading,
  onClose,
  themePref = 'system',
  onThemeChange,
}) {
  const nextTheme = THEME_PREFS[(THEME_PREFS.indexOf(themePref) + 1) % THEME_PREFS.length];
  const ThemeIcon = THEME_UI[themePref].icon;

  return (
    <div className="flex flex-col h-full">
      <div className="shrink-0 flex items-center gap-2.5 px-4 pt-5 pb-4">
        <LooplyMark size={28} className="text-accent shrink-0" />
        <div className="flex-1 min-w-0">
          <h1 className="text-ink font-bold text-xl tracking-tight leading-none">Looply</h1>
          <p className="text-[10px] text-ink-faint mt-1 tabular-nums">v{import.meta.env.VITE_APP_VERSION}</p>
        </div>

        {onThemeChange && (
          <button
            type="button"
            onClick={() => onThemeChange(nextTheme)}
            className={HEADER_BUTTON}
            aria-label={`Theme: ${THEME_UI[themePref].label}. Switch to ${THEME_UI[nextTheme].label}`}
            title={`Theme: ${THEME_UI[themePref].label}`}
          >
            <ThemeIcon size={16} />
          </button>
        )}

        <a
          href="https://github.com/kasperiio/looply"
          target="_blank"
          rel="noopener noreferrer"
          className={HEADER_BUTTON}
          aria-label="GitHub"
        >
          <Github size={16} />
        </a>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className={`md:hidden ${HEADER_BUTTON}`}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="quiet-scroll flex-1 min-h-0 overflow-y-auto px-4 pb-4 space-y-6">
        <StartPointSearch startLabel={startLabel} onStartSearch={onStartSearch} />

        <section className="space-y-2.5">
          <span className={SECTION_LABEL}>Activity</span>
          <OptionGroup
            label="Activity"
            options={ACTIVITY_OPTIONS}
            selected={mode}
            onSelect={onModeChange}
          />
        </section>

        <DistanceControl distance={distance} mode={mode} onChange={onDistanceChange} />

        {mode === 'cycling' ? (
          <section className="space-y-2.5">
            <span className={SECTION_LABEL}>Bike</span>
            <OptionGroup
              label="Bike type"
              options={BIKE_TYPE_OPTIONS}
              selected={bikeType}
              onSelect={onBikeTypeChange}
            />
          </section>
        ) : (
          <section className="space-y-2.5">
            <span className={SECTION_LABEL}>Surface</span>
            <OptionGroup
              label="Surface preference"
              options={SURFACE_OPTIONS}
              selected={surfacePref}
              onSelect={onSurfaceChange}
            />
          </section>
        )}

        <section className="space-y-2.5">
          <span className={SECTION_LABEL}>Route style</span>
          {/* One grouped card instead of three floating tiles: these are
              tweaks to the same route, so they read as one list. */}
          <div className="rounded-2xl bg-surface-raised overflow-hidden divide-y divide-line">
            <Toggle
              label="Well-lit roads"
              icon={Sun}
              checked={wellLit}
              onChange={onLitToggle}
              description="Prefer lit streets after dark"
            />
            <Toggle
              label="Quiet & green"
              icon={Trees}
              checked={scenic}
              onChange={onScenicToggle}
              description="Parks over busy roads"
            />
            <div className="px-3 pt-3 pb-2">
              <label htmlFor="looply-terrain" className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="w-8 h-8 shrink-0 flex items-center justify-center rounded-full bg-surface-hover text-ink-subtle"
                >
                  <Mountain size={15} />
                </span>
                <span className="flex-1 text-[13px] font-semibold text-ink">Terrain</span>
                <span className="text-xs font-semibold text-ink-muted">{terrainLabel(elevationBias)}</span>
              </label>
              <input
                id="looply-terrain"
                type="range"
                min={0}
                max={100}
                step={1}
                value={elevationBias}
                /* "50" means nothing spoken aloud; "Mixed" is the actual setting. */
                aria-valuetext={terrainLabel(elevationBias)}
                onChange={(e) => onElevationChange(parseInt(e.target.value, 10))}
                className="looply-range w-full mt-1"
                style={{ '--fill': `${elevationBias}%` }}
              />
              <div className="flex justify-between text-[11px] text-ink-faint -mt-0.5">
                <span>Flat</span>
                <span>Hilly</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Pinned: on a phone the settings scroll, and the one action they all
          lead to should never scroll away with them. */}
      <div className="shrink-0 px-4 pt-3 pb-4 border-t border-line">
        <button
          type="button"
          onClick={() => onGenerate()}
          disabled={loading}
          className={`w-full h-12 text-sm flex items-center justify-center gap-2 ${PRIMARY_BUTTON}`}
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Zap size={16} fill="currentColor" />}
          {loading ? 'Generating…' : 'Generate Route'}
        </button>
      </div>
    </div>
  );
}
