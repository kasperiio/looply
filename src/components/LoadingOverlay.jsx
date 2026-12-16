import LooplyMark from './LooplyMark.jsx';
import { FLOAT_CARD } from './styles.js';

export default function LoadingOverlay({ message = 'Finding your route…' }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center z-[500] pointer-events-none">
      <div className={`${FLOAT_CARD} rounded-full pl-5 pr-6 py-3.5 flex items-center gap-3`}>
        <LooplyMark size={20} className="text-accent animate-spin shrink-0" />
        <span className="text-ink text-sm font-semibold">{message}</span>
      </div>
    </div>
  );
}
