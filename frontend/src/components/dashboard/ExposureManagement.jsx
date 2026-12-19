import ProvenanceBadge from '../common/ProvenanceBadge.jsx';

export default function ExposureManagement({ worker, limitMinutes = 30 }) {
  const exposure = worker?.exposure ?? {
    elapsed: null,
    remaining: null,
    limit: limitMinutes,
    percent: null,
    available: false,
  };
  const hasExposureReading = exposure.available !== false && Number.isFinite(exposure.elapsed);

  const barColor =
    exposure.percent >= 80
      ? 'bg-critical'
      : exposure.percent >= 55
        ? 'bg-warning'
        : 'bg-safe';

  const valueColor = !hasExposureReading
    ? 'text-on-surface-muted'
    : exposure.percent >= 80
      ? 'text-critical'
      : exposure.percent >= 55
        ? 'text-warning-text'
        : 'text-safe';

  return (
    <section className="bg-surface-card rounded p-4 xl:p-5 shadow-card flex flex-col gap-4 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="material-symbols-outlined text-warning shrink-0" aria-hidden="true">
            timer
          </span>
          <h2 className="font-headline text-headline-sm text-on-surface uppercase tracking-wide">
            EXPOSURE MANAGEMENT
          </h2>
        </div>
        <ProvenanceBadge source={worker?.mode === 'LIVE' ? 'LIVE' : 'DEMO'} />
      </div>

      <div className="grid grid-cols-3 gap-2 xl:gap-3 bg-surface-secondary border border-outline-subtle rounded p-2.5 xl:p-3.5 min-w-0">
        <div>
          <div className="font-label text-label-sm text-on-surface-muted uppercase">Worker ID</div>
          <div className="font-mono text-mono-md text-on-surface mt-0.5 tabular-nums">
            {worker?.id ?? '—'}
          </div>
        </div>
        <div>
          <div className="font-label text-label-sm text-on-surface-muted uppercase">Elapsed</div>
          <div className={`font-mono text-mono-md mt-0.5 tabular-nums ${valueColor}`}>
            {hasExposureReading ? `${exposure.elapsed} min` : '—'}
          </div>
        </div>
        <div>
          <div className="font-label text-label-sm text-on-surface-muted uppercase">Remaining</div>
          <div className="font-mono text-mono-md text-on-surface mt-0.5 tabular-nums">
            {hasExposureReading ? `${exposure.remaining} min` : '—'}
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5 gap-2">
          <span className="font-body text-body-sm text-on-surface-secondary">
            Configured Limit:{' '}
            <strong className="font-mono text-on-surface">{exposure.limit} minutes</strong>
          </span>
          <span className={`font-mono text-mono-sm tabular-nums ${valueColor}`}>
            {hasExposureReading ? `${exposure.percent}% used` : 'No exposure reading'}
          </span>
        </div>
        <div
          className="w-full h-2.5 rounded-full bg-surface-muted border border-outline overflow-hidden"
          role="progressbar"
          aria-valuenow={hasExposureReading ? exposure.percent : 0}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Demo exposure progress for ${worker?.id ?? 'worker'}`}
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${barColor}`}
            style={{ width: `${hasExposureReading ? exposure.percent : 0}%` }}
          />
        </div>
        <p className="font-body text-body-sm text-on-surface-muted mt-2">
          {hasExposureReading
            ? 'Prototype timer — not a certified occupational exposure measurement.'
            : 'No exposure duration supplied. A blank reading is not treated as zero exposure.'}
        </p>
      </div>
    </section>
  );
}
