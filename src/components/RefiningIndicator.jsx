import { Loader2 } from 'lucide-react';
import { FLOAT_CARD } from './styles.js';

/**
 * Shown once a first usable loop is on the map but better alternatives are
 * still arriving. Deliberately not the full LoadingOverlay: the map already
 * has something worth looking at, so this has to stay out of the way and must
 * never swallow clicks.
 */
export default function RefiningIndicator({ count, label }) {
  return (
    <div className={`absolute top-4 left-1/2 -translate-x-1/2 z-[1000] pointer-events-none
                    flex items-center gap-2 px-4 py-2 rounded-full ${FLOAT_CARD}`}>
      <Loader2 size={14} className="text-accent animate-spin shrink-0" />
      <span className="text-ink text-xs font-semibold whitespace-nowrap">
        {label ?? (count > 0 ? `${count} route${count === 1 ? '' : 's'} — finding more…` : 'Finding more routes…')}
      </span>
    </div>
  );
}
