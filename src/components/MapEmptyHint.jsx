import { Crosshair, Loader2 } from 'lucide-react';
import { FLOAT_CARD, PRIMARY_BUTTON } from './styles.js';

export default function MapEmptyHint({ hasStartPoint, onUseMyLocation, locating }) {
  return (
    // The wrapper stays click-through so it never blocks the map underneath;
    // only the card itself takes pointer events, and only when it has a button.
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[500] pointer-events-none px-4">
      <div
        className={`${FLOAT_CARD} rounded-2xl px-6 py-4 text-center ${
          hasStartPoint ? '' : 'pointer-events-auto'
        }`}
      >
        <p className="text-ink text-[15px] font-bold leading-snug">
          {hasStartPoint ? 'Hit Generate Route to create a loop' : 'Where do you want to start?'}
        </p>

        {hasStartPoint ? (
          <p className="text-ink-subtle text-xs mt-1">Or adjust settings in the sidebar first</p>
        ) : (
          <>
            {/* The permission prompt is only ever raised by this button, so the
                browser dialog always arrives with a reason in front of it. */}
            <button
              type="button"
              onClick={onUseMyLocation}
              disabled={locating}
              className={`mt-3 inline-flex items-center gap-2 h-10 px-5 text-[13px] ${PRIMARY_BUTTON}`}
            >
              {locating ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Crosshair size={14} />
              )}
              {locating ? 'Locating…' : 'Use my location'}
            </button>
            <p className="text-ink-subtle text-xs mt-2.5">
              Or click the map, or search an address
            </p>
          </>
        )}
      </div>
    </div>
  );
}
