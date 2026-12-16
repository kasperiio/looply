import { AlertCircle, X } from 'lucide-react';
import { FLOAT_CARD } from './styles.js';

export default function MapStatusToast({ message, variant = 'error', onDismiss }) {
  if (!message) return null;

  const isSuccess = variant === 'success' || message.startsWith('✓');

  return (
    <div
      className={`absolute top-4 left-1/2 -translate-x-1/2 z-[1000] flex items-center gap-2 pl-4 pr-3 py-2.5 rounded-full text-[13px] font-medium max-w-sm text-ink ${FLOAT_CARD}`}
    >
      <AlertCircle size={15} className={`shrink-0 ${isSuccess ? 'text-accent' : 'text-danger'}`} />
      <span>{message}</span>
      <button type="button" onClick={onDismiss} className="ml-1 w-6 h-6 flex items-center justify-center rounded-full text-ink-subtle hover:text-ink hover:bg-surface-hover" aria-label="Dismiss">
        <X size={13} />
      </button>
    </div>
  );
}
