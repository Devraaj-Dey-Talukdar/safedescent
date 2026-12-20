import { pad2 } from '../../utils/formatters.js';

export default function OverviewStats({ stats }) {
  const total = stats?.total ?? 0;
  const safe = stats?.safe ?? 0;
  const warning = stats?.warning ?? 0;
  const critical = stats?.critical ?? 0;
  const unknown = stats?.unknown ?? 0;

  return (
    <section
      aria-label="Overview Statistics"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 xl:gap-5 items-stretch min-w-0"
    >
      {/* Card 1: TOTAL WORKERS */}
      <article className="bg-surface-card rounded p-4 xl:p-5 shadow-card flex flex-col justify-between gap-2 min-w-0">
        <header className="flex items-center justify-between gap-2">
          <h2 className="font-label text-label-md uppercase text-on-surface-muted">
            TOTAL WORKERS
          </h2>
          <div className="w-9 h-9 rounded bg-accent text-on-accent flex items-center justify-center shadow-btn-sm shrink-0">
            <span className="material-symbols-outlined" aria-hidden="true">
              group
            </span>
          </div>
        </header>
        <div className="my-1">
          <span className="font-display text-display-lg text-accent-deep tabular-nums">
            {pad2(total)}
          </span>
        </div>
        <p className="font-body text-body-sm text-on-surface-muted">Worker records in current view</p>
      </article>

      {/* Card 2: SAFE */}
      <article className="bg-surface-card rounded p-4 xl:p-5 shadow-card flex flex-col justify-between gap-2 min-w-0">
        <header className="flex items-center justify-between gap-2">
          <h2 className="font-label text-label-md uppercase text-safe">SAFE</h2>
          <div className="w-9 h-9 rounded bg-safe text-on-safe flex items-center justify-center shadow-btn-sm shrink-0">
            <span className="material-symbols-outlined icon-filled" aria-hidden="true">
              verified_user
            </span>
          </div>
        </header>
        <div className="my-1">
          <span className="font-display text-display-lg text-safe tabular-nums">{pad2(safe)}</span>
        </div>
        <p className="font-body text-body-sm text-on-surface-muted">No demo alert rule triggered / server status SAFE</p>
      </article>

      {/* Card 3: WARNING (Solid Yellow) */}
      <article className="bg-warning text-on-warning rounded p-4 xl:p-5 shadow-card flex flex-col justify-between gap-2 min-w-0">
        <header className="flex items-center justify-between gap-2">
          <h2 className="font-label text-label-md uppercase text-on-warning">WARNING</h2>
          <div className="w-9 h-9 rounded bg-on-warning text-warning flex items-center justify-center shadow-btn-sm shrink-0">
            <span className="material-symbols-outlined icon-filled" aria-hidden="true">
              warning
            </span>
          </div>
        </header>
        <div className="my-1">
          <span className="font-display text-display-lg text-on-warning tabular-nums">
            {pad2(warning)}
          </span>
        </div>
        <p className="font-body text-body-sm text-on-warning font-medium">
          Configured warning status
        </p>
      </article>

      {/* Card 4: CRITICAL (Solid Red) */}
      <article className="bg-critical text-on-critical rounded p-4 xl:p-5 shadow-card flex flex-col justify-between gap-2 min-w-0">
        <header className="flex items-center justify-between gap-2">
          <h2 className="font-label text-label-md uppercase text-on-critical">CRITICAL</h2>
          <div className="w-9 h-9 rounded bg-surface-card text-critical flex items-center justify-center shadow-btn-sm shrink-0">
            <span className="material-symbols-outlined icon-filled" aria-hidden="true">
              crisis_alert
            </span>
          </div>
        </header>
        <div className="my-1">
          <span className="font-display text-display-lg text-on-critical tabular-nums">
            {pad2(critical)}
          </span>
        </div>
        <p className="font-body text-body-sm text-on-critical font-medium">
          Configured critical status
        </p>
      </article>


      {/* Card 5: UNCLASSIFIED — do not silently label missing status as SAFE */}
      <article className="bg-surface-card border border-outline rounded p-4 xl:p-5 shadow-card flex flex-col justify-between gap-2 min-w-0">
        <header className="flex items-center justify-between gap-2">
          <h2 className="font-label text-label-md uppercase text-on-surface-muted">UNCLASSIFIED</h2>
          <div className="w-9 h-9 rounded bg-surface-muted text-on-surface-muted flex items-center justify-center shadow-btn-sm shrink-0">
            <span className="material-symbols-outlined" aria-hidden="true">help</span>
          </div>
        </header>
        <div className="my-1">
          <span className="font-display text-display-lg text-on-surface-muted tabular-nums">{pad2(unknown)}</span>
        </div>
        <p className="font-body text-body-sm text-on-surface-muted">No explicit status supplied</p>
      </article>
    </section>
  );
}
