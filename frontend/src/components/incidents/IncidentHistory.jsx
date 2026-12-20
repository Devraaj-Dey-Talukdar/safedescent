import ProvenanceBadge from '../common/ProvenanceBadge.jsx';
import StatusBadge from '../common/StatusBadge.jsx';

export default function IncidentHistory({ incidents = [], onSelectWorker, onAcknowledge, isLiveConnection = false }) {
  return (
    <div className="bg-surface-card rounded shadow-card overflow-hidden">
      <div className="px-5 py-4 border-b border-outline-subtle flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">
            {isLiveConnection ? 'Incident History Log' : 'Demo Incident History Log'}
          </h2>
          <p className="font-body text-body-sm text-on-surface-muted mt-0.5">
            {isLiveConnection
              ? 'Events received from the FastAPI prototype backend.'
              : 'Simulated events conforming to the shared event contract; acknowledgements are local.'}
          </p>
        </div>
        <span className="px-2.5 py-1 rounded bg-btn-slate text-on-accent font-label text-label-sm uppercase whitespace-nowrap">
          {isLiveConnection ? 'BACKEND EVENTS' : 'LOCAL DEMO EVENTS'}
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-surface-muted border-b border-outline">
            <tr>
              <th
                scope="col"
                className="px-4 py-3 font-label text-label-md text-on-surface-muted uppercase"
              >
                Timestamp
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-label text-label-md text-on-surface-muted uppercase"
              >
                Worker
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-label text-label-md text-on-surface-muted uppercase"
              >
                Zone
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-label text-label-md text-on-surface-muted uppercase"
              >
                Event Type
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-label text-label-md text-on-surface-muted uppercase"
              >
                Severity
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-label text-label-md text-on-surface-muted uppercase"
              >
                Source
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-label text-label-md text-on-surface-muted uppercase"
              >
                Status
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right font-label text-label-md text-on-surface-muted uppercase"
              >
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-subtle">
            {incidents.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-8 text-center text-body-md text-on-surface-muted"
                >
                  No incident records available.
                </td>
              </tr>
            ) : (
              incidents.map((item) => (
                <tr key={item.id} className="hover:bg-surface-card-hover transition-colors">
                  <td className="px-4 py-3 font-mono text-mono-md text-on-surface-muted tabular-nums whitespace-nowrap">
                    {item.time}
                  </td>
                  <td className="px-4 py-3 font-mono text-mono-md text-on-surface whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onSelectWorker?.(item.workerId)}
                      className="text-accent hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                    >
                      {item.workerId}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-body-md text-on-surface-secondary whitespace-nowrap">
                    {item.zone}
                  </td>
                  <td className="px-4 py-3 font-mono text-mono-sm text-on-surface whitespace-nowrap">
                    {item.eventType}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={item.severity} />
                  </td>
                  <td className="px-4 py-3">
                    <ProvenanceBadge source={item.source} />
                  </td>
                  <td className="px-4 py-3 font-label text-label-sm text-on-surface-secondary whitespace-nowrap">
                    {item.statusLabel}
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    {item.statusLabel === 'PENDING' && onAcknowledge ? (
                      <button
                        type="button"
                        onClick={() => onAcknowledge(item.id)}
                        className="px-2.5 py-1 rounded bg-btn-slate text-on-accent font-label text-label-sm shadow-btn-sm hover:bg-btn-slate-hover transition-colors"
                      >
                        Acknowledge
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectWorker?.(item.workerId)}
                        className="px-2.5 py-1 rounded bg-accent text-on-accent font-label text-label-sm shadow-btn-sm hover:bg-accent-hover transition-colors"
                      >
                        Inspect
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
