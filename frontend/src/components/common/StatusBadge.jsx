const STATUS_STYLES = {
  CRITICAL: {
    container: 'bg-critical-container text-on-critical-container',
    dot: 'bg-critical',
    label: 'CRITICAL',
  },
  WARNING: {
    container: 'bg-warning-container text-on-warning-container',
    dot: 'bg-warning',
    label: 'WARNING',
  },
  INFO: {
    container: 'bg-accent-container text-on-accent-container',
    dot: 'bg-accent',
    label: 'INFO',
  },
  SAFE: {
    container: 'bg-safe-container text-on-safe-container',
    dot: 'bg-safe',
    label: 'SAFE',
  },
  UNKNOWN: {
    container: 'bg-surface-muted text-on-surface-muted',
    dot: 'bg-slate-500',
    label: 'UNCLASSIFIED',
  },
};

export default function StatusBadge({ status }) {
  const key = String(status || 'UNKNOWN').toUpperCase();
  const style = STATUS_STYLES[key] || STATUS_STYLES.UNKNOWN;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm font-label text-label-sm uppercase whitespace-nowrap ${style.container}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.dot}`} aria-hidden="true" />
      <span>{style.label}</span>
    </span>
  );
}
