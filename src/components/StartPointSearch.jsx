import { MapPin, Search, Loader2 } from 'lucide-react';
import { usePlaceSearch } from '../hooks/usePlaceSearch.js';
import { formatPlace } from '../utils/nominatim.js';
import { SECTION_LABEL } from './styles.js';

export default function StartPointSearch({ startLabel, onStartSearch }) {
  const {
    query,
    results,
    searching,
    showResults,
    handleQueryChange,
    setQuery,
    clearResults,
  } = usePlaceSearch(startLabel);

  const handleSelect = (r, place) => {
    setQuery(place.label);
    clearResults();
    onStartSearch(parseFloat(r.lat), parseFloat(r.lon), place.label);
  };

  return (
    <div className="space-y-2.5">
      <label htmlFor="looply-start" className={SECTION_LABEL}>
        Start
      </label>
      <div className="relative">
        <div className="relative">
          <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-subtle pointer-events-none" />
          <input
            id="looply-start"
            type="text"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search a place or tap the map"
            className="w-full h-11 bg-surface-raised border border-transparent rounded-xl pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-faint hover:bg-surface-hover focus:outline-none focus:border-line-strong focus:bg-surface-hover transition-colors"
          />
          {searching && (
            <Loader2 size={12} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-subtle animate-spin" />
          )}
        </div>
        {showResults && results.length > 0 && (
          <div className="absolute z-50 top-full mt-1.5 w-full bg-surface-raised rounded-xl overflow-hidden shadow-menu max-h-56 overflow-y-auto py-1">
            {results.map((r, i) => {
              const place = formatPlace(r);
              return (
                <button
                  key={r.place_id ?? i}
                  type="button"
                  onClick={() => handleSelect(r, place)}
                  className="group w-full flex items-start gap-2.5 text-left px-3 py-2 hover:bg-surface-hover transition-colors"
                >
                  <MapPin size={12} className="mt-0.5 shrink-0 text-ink-faint group-hover:text-ink-muted transition-colors" />
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-ink truncate">
                      {place.primary}
                    </span>
                    {place.secondary && (
                      <span className="block text-[11px] text-ink-subtle truncate mt-0.5">
                        {place.secondary}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
