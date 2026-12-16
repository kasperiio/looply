import { X } from 'lucide-react';
import { FLOAT_CARD } from './styles.js';

export default function SearchAreaBanner({ showSearchButton, areaPoint, onSearchInArea, onClearArea }) {
  if (showSearchButton) {
    return (
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[650]">
        <button
          type="button"
          onClick={onSearchInArea}
          className={`h-10 px-5 rounded-full text-info text-[13px] font-bold hover:bg-surface-hover transition-[background-color,transform] duration-150 active:scale-[0.97] ${FLOAT_CARD}`}
        >
          Search in this area
        </button>
      </div>
    );
  }

  if (!areaPoint) return null;

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[640]">
      <div className={`flex items-center gap-2 pl-4 pr-2 py-1.5 rounded-full text-info text-xs font-semibold ${FLOAT_CARD}`}>
        <span>Including selected area</span>
        <button
          type="button"
          onClick={onClearArea}
          className="w-6 h-6 flex items-center justify-center rounded-full text-ink-subtle hover:text-ink hover:bg-surface-hover transition-colors"
          aria-label="Clear selected area"
        >
          <X size={12} />
        </button>
      </div>
    </div>
  );
}
