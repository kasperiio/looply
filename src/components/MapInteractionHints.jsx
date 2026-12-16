import { X } from 'lucide-react';
import { FLOAT_CARD, SECTION_LABEL } from './styles.js';

export default function MapInteractionHints({ onDismiss }) {
  return (
    <div className="absolute top-4 right-4 z-[900] max-w-xs">
      <div className={`${FLOAT_CARD} rounded-2xl p-4`}>
        <div className="flex items-start justify-between gap-2">
          <p className={SECTION_LABEL}>Map tips</p>
          <button
            type="button"
            onClick={onDismiss}
            className="-mt-1 -mr-1 w-6 h-6 flex items-center justify-center rounded-full text-ink-subtle hover:text-ink hover:bg-surface-hover transition-colors"
            aria-label="Close map tips"
          >
            <X size={14} />
          </button>
        </div>
        <ul className="mt-2.5 space-y-1.5 text-xs text-ink-muted leading-snug">
          <li>Drag a waypoint to reshape the route.</li>
          <li>Double-click the route to add a waypoint.</li>
          <li>Pan the map to search a different area.</li>
        </ul>
      </div>
    </div>
  );
}
