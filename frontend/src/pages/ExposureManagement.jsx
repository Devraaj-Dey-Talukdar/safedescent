import StatusBadge from '../components/common/StatusBadge.jsx';

export default function ExposureManagementPage({
  workers = [],
  exposureLimitMinutes = 30,
  onSelectWorker,
}) {
  return (
    <div className="flex flex-col gap-5">
      <div className="bg-surface-card rounded p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">
              Prototype Exposure Timers
            </h2>
            <p className="font-body text-body-md text-on-surface-muted mt-1">
              Prototype confined-space shift counters. Not a certified occupational exposure
              measurement.
            </p>
          </div>
          <span className="px-3 py-1 rounded bg-warning text-on-warning font-label text-label-sm uppercase shadow-btn-sm whitespace-nowrap">
            PROTOTYPE LIMIT · {exposureLimitMinutes} MIN
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {workers.map((worker) => {
            const exposure = worker.exposure ?? {
              elapsed: null,
              remaining: null,
              limit: exposureLimitMinutes,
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
              <article
                key={worker.id}
                onClick={() => onSelectWorker?.(worker.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectWorker?.(worker.id);
                  }
                }}
                className="bg-surface-secondary border border-outline-subtle rounded p-4 flex flex-col gap-3 cursor-pointer hover:bg-surface-card-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-mono-md text-on-surface tabular-nums">
                      {worker.id}
                    </span>
                    <span className="text-body-sm text-on-surface-muted">({worker.zone})</span>
                  </div>
                  <StatusBadge status={worker.status} />
                </div>

                <div className="grid grid-cols-3 gap-2 text-body-sm">
                  <div>
                    <div className="font-label text-label-sm text-on-surface-muted uppercase">
                      Elapsed
                    </div>
                    <div className={`font-mono text-mono-md tabular-nums ${valueColor}`}>
                      {hasExposureReading ? `${exposure.elapsed} min` : '—'}
                    </div>
                  </div>
                  <div>
                    <div className="font-label text-label-sm text-on-surface-muted uppercase">
                      Remaining
                    </div>
                    <div className="font-mono text-mono-md text-on-surface tabular-nums">
                      {hasExposureReading ? `${exposure.remaining} min` : '—'}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-label text-label-sm text-on-surface-muted uppercase">
                      Used
                    </div>
                    <div className={`font-mono text-mono-md tabular-nums ${valueColor}`}>
                      {hasExposureReading ? `${exposure.percent}%` : '—'}
                    </div>
                  </div>
                </div>

                <div
                  className="w-full h-2.5 rounded-full bg-surface-muted border border-outline overflow-hidden"
                  role="progressbar"
                  aria-valuenow={hasExposureReading ? exposure.percent : 0}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Prototype exposure counter for ${worker.id}`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                    style={{ width: `${hasExposureReading ? exposure.percent : 0}%` }}
                  />
                </div>
              </article>
            );
          })}
        </div>

        <p className="font-body text-body-sm text-on-surface-muted mt-4 pt-3 border-t border-outline-subtle">
          Prototype disclaimer: Exposure counters must not be used to
          authorize confined-space entry or determine safe occupational duration.
        </p>
      </div>
    </div>
  );
}
