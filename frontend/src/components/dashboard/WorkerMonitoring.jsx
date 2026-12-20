import StatusBadge from '../common/StatusBadge.jsx';

export default function WorkerMonitoring({
  workers = [],
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  onSelectWorker,
}) {
  return (
    <section className="bg-surface-card rounded shadow-card overflow-hidden min-w-0">
      <div className="px-5 py-4 border-b border-outline-subtle flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-headline text-headline-sm text-on-surface uppercase tracking-wide">
          WORKER MONITORING
        </h2>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <span
              className="material-symbols-outlined text-on-surface-muted absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ fontSize: '16px' }}
              aria-hidden="true"
            >
              search
            </span>
            <input
              id="worker-search"
              name="workerSearch"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search worker ID or zone..."
              aria-label="Search workers by ID or zone"
              className="pl-8 pr-3 py-1.5 w-48 rounded bg-surface-secondary border border-outline text-body-sm text-on-surface placeholder:text-on-surface-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus:border-accent"
            />
          </div>

          <select
            id="worker-status-filter"
            name="workerStatusFilter"
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            aria-label="Filter by worker status"
            className="pl-3 pr-8 py-1.5 rounded bg-surface-secondary border border-outline text-body-sm text-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus:border-accent"
          >
            <option value="ALL">All Status</option>
            <option value="SAFE">SAFE</option>
            <option value="WARNING">WARNING</option>
            <option value="CRITICAL">CRITICAL</option>
            <option value="UNKNOWN">UNCLASSIFIED</option>
          </select>
        </div>
      </div>

      <div className="w-full overflow-x-auto max-h-[300px] overflow-y-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-surface-muted border-b border-outline sticky top-0 z-10">
            <tr>
              <th
                scope="col"
                className="px-4 py-2.5 text-on-surface-muted uppercase font-label text-label-md"
              >
                Worker ID
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 text-on-surface-muted uppercase font-label text-label-md"
              >
                Zone
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 text-on-surface-muted uppercase font-label text-label-md"
              >
                Status
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 text-on-surface-muted uppercase font-label text-label-md"
              >
                Last Update
              </th>
              <th
                scope="col"
                className="px-4 py-2.5 text-right text-on-surface-muted uppercase font-label text-label-md"
              >
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-subtle">
            {workers.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-body-md text-on-surface-muted"
                >
                  No workers match your current filter.
                </td>
              </tr>
            ) : (
              workers.map((worker) => {
                const isCrit = worker.status === 'CRITICAL';
                const isWarn = worker.status === 'WARNING';

                const rowClass = isCrit
                  ? 'bg-critical text-on-critical cursor-pointer transition-colors hover:bg-critical-hover'
                  : isWarn
                    ? 'bg-warning text-on-warning cursor-pointer transition-colors'
                    : 'bg-surface-card hover:bg-surface-card-hover cursor-pointer transition-colors';

                const idClass = isCrit
                  ? 'text-on-critical'
                  : isWarn
                    ? 'text-on-warning'
                    : 'text-on-surface';

                const zoneClass = isCrit
                  ? 'text-on-critical'
                  : isWarn
                    ? 'text-on-warning'
                    : 'text-on-surface-secondary';

                const timeClass = isCrit
                  ? 'text-on-critical'
                  : isWarn
                    ? 'text-on-warning'
                    : 'text-on-surface-muted';

                const btnClass = isCrit
                  ? 'bg-surface-card text-critical hover:bg-surface-secondary'
                  : isWarn
                    ? 'bg-on-warning text-warning hover:bg-btn-slate hover:text-on-accent'
                    : 'bg-accent text-on-accent hover:bg-accent-hover';

                return (
                  <tr
                    key={worker.id}
                    onClick={() => onSelectWorker(worker.id)}
                    className={rowClass}
                  >
                    <td className={`px-4 py-2.5 font-mono text-mono-md tabular-nums ${idClass}`}>
                      {worker.id}
                    </td>
                    <td className={`px-4 py-2.5 text-body-md ${zoneClass}`}>
                      {worker.zone}
                    </td>
                    <td className="px-4 py-2.5">
                      <StatusBadge status={worker.status} />
                    </td>
                    <td className={`px-4 py-2.5 text-body-sm tabular-nums ${timeClass}`}>
                      {worker.lastUpdate}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectWorker(worker.id);
                        }}
                        aria-label={`View details for worker ${worker.id}`}
                        className={`px-3 py-1 rounded font-label text-label-sm shadow-btn-sm transition-colors ${btnClass}`}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
