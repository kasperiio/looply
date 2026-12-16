import { Route, TrendingUp, ChevronLeft, ChevronRight, Download, Trash2, Layers, ArrowRightLeft } from 'lucide-react';
import { ICON_BUTTON } from './styles.js';

const ACTION_BUTTON =
  'flex items-center gap-1.5 px-2 sm:px-3 rounded-xl bg-surface-raised text-ink-muted hover:bg-surface-hover hover:text-ink text-xs font-semibold transition-[background-color,color,transform] duration-150 active:scale-[0.97]';

function StatCard({ icon: Icon, label, value, className = '' }) {
  return (
    // The value is the whole point of the card, so it never shrinks below its
    // own width: the icon is what gives way first. Between the md breakpoint
    // (where the sidebar becomes pinned) and lg there is very little room, and
    // the icon returning only at lg is what keeps "10.14 km" from becoming
    // "10…".
    <div className={`flex items-center gap-2.5 bg-surface-raised rounded-xl px-2.5 sm:px-3 py-2 flex-1 min-w-0 ${className}`}>
      <Icon
        size={14}
        className="hidden sm:max-md:block lg:block shrink-0 text-ink-subtle"
      />
      <div className="min-w-0">
        <p className="text-ink-subtle text-[10px] font-semibold sm:uppercase sm:tracking-[0.08em] leading-none mb-1 truncate">{label}</p>
        <p className="font-bold text-[15px] text-ink leading-none whitespace-nowrap tabular-nums">
          {value}
        </p>
      </div>
    </div>
  );
}

/**
 * Route switcher card — only rendered when there are multiple alternatives.
 * Sits in the same flex row as the stat cards.
 */
function RouteNav({ routeIdx, routeCount, onPrev, onNext }) {
  if (routeCount <= 1) return null;
  return (
    <div className="flex items-center justify-between gap-1 bg-surface-raised rounded-xl px-1 sm:px-1.5 py-1.5 flex-1 min-w-0">
      <button
        onClick={onPrev}
        className={`w-6 h-6 sm:w-7 sm:h-7 bg-surface-hover ${ICON_BUTTON}`}
        aria-label="Previous route"
      >
        <ChevronLeft size={14} />
      </button>
      <div className="text-center">
        <p className="text-ink-subtle text-[10px] font-semibold sm:uppercase sm:tracking-[0.08em] leading-none mb-1">Route</p>
        <p className="font-bold text-[15px] text-ink leading-none tabular-nums whitespace-nowrap">
          {routeIdx + 1}&thinsp;/&thinsp;{routeCount}
        </p>
      </div>
      <button
        onClick={onNext}
        className={`w-6 h-6 sm:w-7 sm:h-7 bg-surface-hover ${ICON_BUTTON}`}
        aria-label="Next route"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
}

function surfaceSummary(surface) {
  if (!surface) return null;
  const paved = Math.round((surface.paved ?? 0) * 100);
  const unpaved = Math.round((surface.unpaved ?? 0) * 100);
  if (paved === 0 && unpaved === 0) return null;
  return paved >= unpaved ? `${paved}% paved` : `${unpaved}% unpaved`;
}

export default function StatsBar({
  distance, ascent, surface,
  routeIdx, routeCount, onPrev, onNext,
  onReverse, onExportGpx, onClear,
}) {
  const hasData = distance > 0;
  const surfaceText = surfaceSummary(surface);

  return (
    <div className="space-y-1.5">
      <div className="flex gap-1.5 sm:gap-2">
        <StatCard
          icon={Route}
          label="Distance"
          value={hasData ? `${distance.toFixed(2)} km` : '—'}
        />
        <StatCard
          icon={TrendingUp}
          label="Ascent"
          value={hasData ? `${Math.round(ascent)} m` : '—'}
        />
        {/* Distance and ascent are what people act on; surface is context, so
            it steps aside in the narrow band above md where the pinned sidebar
            leaves the bar too little room for three stats. */}
        {surfaceText && (
          <StatCard
            icon={Layers}
            label="Surface"
            value={surfaceText}
            className="hidden sm:max-md:flex lg:flex"
          />
        )}
        <RouteNav
          routeIdx={routeIdx}
          routeCount={routeCount}
          onPrev={onPrev}
          onNext={onNext}
        />
        <div className="flex items-stretch gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onReverse}
            title="Run this loop the other way"
            aria-label="Reverse route direction"
            className={ACTION_BUTTON}
          >
            <ArrowRightLeft size={13} />
          </button>
          <button
            type="button"
            onClick={onExportGpx}
            title="Download GPX of this route"
            aria-label="Download GPX of this route"
            className={ACTION_BUTTON}
          >
            <Download size={13} />
            <span className="hidden md:inline">GPX</span>
          </button>
          <button
            type="button"
            onClick={onClear}
            title="Clear route"
            aria-label="Clear route"
            className={`${ACTION_BUTTON} hover:!text-danger`}
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
