import EmptyState from '../common/EmptyState.jsx';

export default function IncidentPanel({
  activeIncident,
  recentHistory = [],
  onAcknowledge,
  onViewWorker,
  onViewAllIncidents,
  isLiveConnection = false,
}) {
  const isCrit = activeIncident?.severity === 'CRITICAL';
  const isAck = Boolean(activeIncident?.acknowledged);
  const isProminentCritical = activeIncident && isCrit && !isAck;

  const badgeLabel = !activeIncident ? '0 ACTIVE' : isAck ? 'ACKNOWLEDGED' : '1 ACTIVE';
  const badgeClass = !activeIncident
    ? 'bg-safe text-on-safe'
    : isProminentCritical
      ? 'bg-critical text-on-critical'
      : 'bg-warning text-on-warning';

  return (
    <section
      className={`bg-surface-card rounded p-4 xl:p-5 shadow-card flex flex-col gap-4 min-w-0 transition-colors ${
        isProminentCritical ? 'ring-2 ring-critical border border-critical' : ''
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`material-symbols-outlined icon-filled shrink-0 ${
              isProminentCritical ? 'text-critical animate-pulse' : 'text-critical'
            }`}
            aria-hidden="true"
          >
            crisis_alert
          </span>
          <h2 className="font-headline text-headline-sm text-on-surface uppercase tracking-wide">
            INCIDENT ALERT PANEL
          </h2>
        </div>
        <span
          className={`px-2.5 py-0.5 rounded-sm font-label text-label-sm uppercase shadow-btn-sm whitespace-nowrap ${badgeClass}`}
        >
          {badgeLabel}
        </span>
      </div>

      {!activeIncident ? (
        <EmptyState
          icon="verified_user"
          tone="safe"
          title="No Active Critical Incidents"
          description="All monitored confined-space zones are operating within nominal demo thresholds."
        />
      ) : (
        <article
          className={`border rounded p-3 xl:p-4 flex flex-col gap-3 min-w-0 ${
            isCrit
              ? 'bg-critical-container border-critical'
              : 'bg-warning-container border-warning'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-title text-title-lg text-on-surface">
              {activeIncident.message}
            </span>
            <span
              className={`px-2 py-0.5 rounded-sm font-label text-label-sm uppercase shrink-0 ${
                isCrit ? 'bg-critical text-on-critical' : 'bg-warning text-on-warning'
              }`}
            >
              {activeIncident.severity}
            </span>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-4 gap-y-1.5 text-body-sm min-w-0">
            <div>
              <span className="text-on-surface-secondary">Worker: </span>
              <strong className="font-mono text-on-surface">{activeIncident.workerId}</strong>
            </div>
            <div>
              <span className="text-on-surface-secondary">Zone: </span>
              <strong className="text-on-surface">{activeIncident.zone}</strong>
            </div>
            <div>
              <span className="text-on-surface-secondary">Event Type: </span>
              <strong className="font-mono text-on-surface break-words">
                {activeIncident.eventType}
              </strong>
            </div>
            <div>
              <span className="text-on-surface-secondary">Timestamp: </span>
              <strong className="font-mono text-on-surface tabular-nums">
                {activeIncident.time}
              </strong>
            </div>
            <div>
              <span className="text-on-surface-secondary">Source: </span>
              <strong className="font-mono text-warning-text uppercase">
                {activeIncident.source}
              </strong>
            </div>
            <div>
              <span className="text-on-surface-secondary">Acknowledgement: </span>
              <strong className={`font-mono ${isAck ? 'text-safe' : 'text-on-surface'}`}>
                {isAck ? (isLiveConnection ? 'ACKNOWLEDGED' : 'ACKNOWLEDGED (LOCAL DEMO)') : 'PENDING'}
              </strong>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-outline">
            <button
              type="button"
              disabled={isAck}
              onClick={() => onAcknowledge(activeIncident.id)}
              className={`px-3.5 py-1.5 rounded font-label text-label-lg shadow-btn transition-colors ${
                isAck
                  ? 'bg-safe text-on-safe cursor-default'
                  : isCrit
                    ? 'bg-critical text-on-critical hover:bg-critical-hover'
                    : 'bg-warning text-on-warning hover:opacity-90'
              }`}
            >
              {isAck ? 'Acknowledged' : 'Acknowledge'}
            </button>
            <button
              type="button"
              onClick={() => onViewWorker(activeIncident.workerId)}
              className="px-3.5 py-1.5 rounded bg-btn-slate text-on-accent font-label text-label-lg shadow-btn hover:bg-btn-slate-hover transition-colors"
            >
              View Details
            </button>
          </div>
          <p className="font-body text-body-sm text-on-surface-secondary">
            {isLiveConnection
              ? 'Acknowledgement is saved by the FastAPI prototype backend.'
              : 'Local demonstration only — acknowledgements remain in browser state.'}
          </p>
        </article>
      )}

      {/* Recent Demo Event History */}
      <div className="pt-3 border-t border-outline-subtle">
        <div className="flex items-center justify-between mb-2.5">
          <span className="font-label text-label-sm text-on-surface-muted uppercase">
            {isLiveConnection ? 'RECENT INCIDENTS' : 'RECENT DEMO EVENTS'}
          </span>
          <button
            type="button"
            onClick={onViewAllIncidents}
            className="px-2.5 py-1 rounded bg-accent text-on-accent font-label text-label-sm shadow-btn-sm hover:bg-accent-hover transition-colors"
          >
            View All
          </button>
        </div>

        <div className="flex flex-col gap-1.5">
          {recentHistory.slice(0, 3).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onViewWorker(item.workerId)}
              className="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded bg-surface-secondary border border-outline-subtle text-body-sm hover:bg-surface-card-hover transition-colors"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono text-mono-sm text-on-surface-muted tabular-nums shrink-0">
                  {item.time}
                </span>
                <span className="font-mono text-mono-sm text-on-surface shrink-0">
                  {item.workerId}
                </span>
                <span className="text-on-surface-secondary truncate">{item.eventType}</span>
              </div>
              <span
                className={`font-label text-label-sm shrink-0 ${
                  item.statusLabel === 'ACKNOWLEDGED'
                    ? 'text-safe'
                    : item.severity === 'CRITICAL' && item.statusLabel === 'PENDING'
                      ? 'text-critical'
                      : 'text-on-surface-muted'
                }`}
              >
                {item.statusLabel}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
