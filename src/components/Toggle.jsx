import { useId } from 'react';

/** A settings row with a switch; meant to sit inside a grouped card. */
export default function Toggle({ label, icon: Icon, checked, onChange, description }) {
  const descriptionId = useId();

  return (
    // role="switch" + aria-checked: as a plain button this announced only its
    // label, with no way to tell whether the preference was on or off.
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-describedby={description ? descriptionId : undefined}
      onClick={() => onChange(!checked)}
      className="w-full min-h-[52px] flex items-center gap-3 px-3 py-2.5 text-left hover:bg-surface-hover transition-colors"
    >
      <span
        aria-hidden="true"
        className={`w-8 h-8 shrink-0 flex items-center justify-center rounded-full transition-colors ${
          checked ? 'bg-accent/15 text-accent-ink' : 'bg-surface-hover text-ink-subtle'
        }`}
      >
        <Icon size={15} />
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-[13px] font-semibold leading-tight text-ink">{label}</span>
        {description && (
          <span id={descriptionId} className="block text-[11px] text-ink-subtle mt-0.5 truncate">
            {description}
          </span>
        )}
      </span>
      <span
        aria-hidden="true"
        className={`w-9 h-5 p-0.5 rounded-full transition-colors shrink-0 ${checked ? 'bg-accent' : 'bg-line-strong'}`}
      >
        <span className={`block w-4 h-4 rounded-full shadow transition-transform ${checked ? 'translate-x-4 bg-surface' : 'bg-ink-muted'}`} />
      </span>
    </button>
  );
}
