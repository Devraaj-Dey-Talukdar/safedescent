import WorkerGrid from '../components/workers/WorkerGrid.jsx';
import { pad2 } from '../utils/formatters.js';

export default function WorkersPage({ workers = [], onSelectWorker }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="bg-surface-card rounded p-5 shadow-card flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">
            Confined-Space Worker Roster
          </h2>
          <p className="font-body text-body-md text-on-surface-muted mt-1">
            Select any worker to inspect wearable device ID, sensor telemetry, and recent alerts.
          </p>
        </div>
        <span className="px-3 py-1 rounded bg-accent text-on-accent font-label text-label-sm uppercase shadow-btn-sm whitespace-nowrap">
          {pad2(workers.length)} MONITORED (DEMO)
        </span>
      </div>

      <WorkerGrid workers={workers} onSelectWorker={onSelectWorker} />
    </div>
  );
}
