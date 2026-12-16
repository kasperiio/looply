import { useRef } from 'react';
import { SEGMENT_TRACK, segmentClass } from './styles.js';

/**
 * A set of mutually exclusive choices: a segmented control that is a
 * radiogroup underneath.
 *
 * The options were loose <button>s: a screen reader announced three unrelated
 * buttons with no indication that one was selected or that they belong
 * together. role="radio" plus aria-checked fixes the announcement, but it also
 * promises arrow-key navigation — so this implements the roving tabindex that
 * makes the promise true. One Tab stop enters the group, arrows move within it.
 *
 * Shared by Activity, Surface and Bike so the three cannot drift apart.
 */
export default function OptionGroup({ label, options, selected, onSelect }) {
  const containerRef = useRef(null);

  const move = (delta) => {
    const idx = options.findIndex((o) => o.value === selected);
    const from = idx === -1 ? 0 : idx;
    const next = options[(from + delta + options.length) % options.length];
    onSelect(next.value);
    // Selection follows focus in a radiogroup, so focus has to follow with it.
    containerRef.current
      ?.querySelector(`[data-value="${CSS.escape(next.value)}"]`)
      ?.focus();
  };

  const onKeyDown = (e) => {
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault();
        move(1);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        move(-1);
        break;
      case 'Home':
        e.preventDefault();
        onSelect(options[0].value);
        break;
      case 'End':
        e.preventDefault();
        onSelect(options[options.length - 1].value);
        break;
      default:
        break;
    }
  };

  const selectedOption = options.find((o) => o.value === selected);

  return (
    <div className="space-y-1.5">
      <div
        ref={containerRef}
        role="radiogroup"
        aria-label={label}
        onKeyDown={onKeyDown}
        className={`grid auto-cols-fr grid-flow-col ${SEGMENT_TRACK}`}
      >
        {options.map(({ value, label: optionLabel, description, icon: Icon }) => {
          const isSelected = selected === value;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              // Roving tabindex: only the selected option is in the tab order,
              // so Tab moves past the whole group rather than through it.
              tabIndex={isSelected ? 0 : -1}
              data-value={value}
              onClick={() => onSelect(value)}
              // description was in `title` alone, which never reaches a screen
              // reader reliably and is invisible on touch. It is part of the
              // accessible name here instead.
              aria-label={description ? `${optionLabel} — ${description}` : optionLabel}
              className={`h-9 flex items-center justify-center gap-1.5 rounded-full text-xs font-semibold ${segmentClass(isSelected)}`}
            >
              {Icon && <Icon size={14} aria-hidden="true" />}
              {optionLabel}
            </button>
          );
        })}
      </div>
      {/* The selected option's description, visible: touch has no hover. */}
      {selectedOption?.description && (
        <p className="px-3 text-[11px] text-ink-subtle" aria-hidden="true">
          {selectedOption.description}
        </p>
      )}
    </div>
  );
}
