const BADGE_STYLES = {
  LIVE: 'bg-safe text-on-safe',
  REAL: 'bg-safe text-on-safe',
  DEMO: 'bg-accent text-on-accent',
  SIMULATED: 'bg-warning text-on-warning',
  BLE: 'bg-accent-deep text-on-accent',
  UNKNOWN: 'bg-btn-slate text-on-accent',
};

const TEXT_STYLES = {
  LIVE: 'text-safe',
  REAL: 'text-safe',
  DEMO: 'text-accent',
  SIMULATED: 'text-warning-text',
  BLE: 'text-accent-deep',
  UNKNOWN: 'text-on-surface-muted',
};

/**
 * Displays explicit data provenance (DEMO, SIMULATED, LIVE, BLE, UNKNOWN).
 * Mock readings must never be labeled REAL/LIVE until actual hardware telemetry is connected.
 */
export default function ProvenanceBadge({ source, variant = 'pill', className = '' }) {
  const label = String(source || 'UNKNOWN').toUpperCase();

  if (variant === 'text') {
    const colorClass = TEXT_STYLES[label] || TEXT_STYLES.UNKNOWN;
    return <span className={`font-label text-label-sm uppercase ${colorClass} ${className}`}>{label}</span>;
  }

  const colorClass = BADGE_STYLES[label] || BADGE_STYLES.UNKNOWN;
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-sm font-label text-label-sm uppercase whitespace-nowrap ${colorClass} ${className}`}
    >
      {label}
    </span>
  );
}
