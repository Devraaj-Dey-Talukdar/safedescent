import EmptyState from '../common/EmptyState.jsx';
import ProvenanceBadge from '../common/ProvenanceBadge.jsx';
import StatusBadge from '../common/StatusBadge.jsx';
import { formatValue } from '../../utils/formatters.js';

export default function WorkerGrid({ workers = [], onSelectWorker }) {
  if (!workers.length) {
    return (
      <EmptyState
        icon="group_off"
        title="No workers available"
        description="No wearable telemetry records are loaded for the current demo scenario."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {workers.map((worker) => (
        <article
          key={worker.id}
          role="button"
          tabIndex={0}
          onClick={() => onSelectWorker(worker.id)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectWorker(worker.id);
            }
          }}
          aria-label={`Inspect worker ${worker.id} in ${worker.zone}`}
          className="bg-surface-card rounded p-4 shadow-card flex flex-col gap-2.5 cursor-pointer hover:bg-surface-card-hover transition-colors border border-transparent hover:border-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-mono-md text-on-surface tabular-nums">{worker.id}</span>
            <StatusBadge status={worker.status} />
          </div>

          <div className="flex items-center justify-between gap-2 text-body-sm text-on-surface-muted">
            <span className="truncate">
              {worker.zone} · {worker.deviceId}
            </span>
            <ProvenanceBadge source={worker.zoneSource} variant="text" />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-outline-subtle font-mono text-mono-sm text-on-surface-secondary">
            <div>
              MQ-2:{' '}
              <span className="text-on-surface tabular-nums">
                {formatValue(worker.sensors?.mq2Raw)}
              </span>
            </div>
            <div>
              Temp:{' '}
              <span className="text-on-surface tabular-nums">
                {formatValue(worker.sensors?.temperatureC, '°C')}
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
