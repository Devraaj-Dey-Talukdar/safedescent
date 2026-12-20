export default function LoadingBanner({ visible }) {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-surface-card rounded p-4 shadow-card flex items-center justify-between gap-4 border border-accent"
    >
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined text-accent animate-spin shrink-0" aria-hidden="true">
          progress_activity
        </span>
        <div>
          <div className="font-title text-title-md text-on-surface">
            Refreshing Telemetry Snapshot...
          </div>
          <div className="font-body text-body-sm text-on-surface-muted">
            Simulating local sensor buffer sync (UI-only demonstration).
          </div>
        </div>
      </div>
      <span className="px-2.5 py-1 rounded bg-accent text-on-accent font-mono text-mono-sm uppercase shadow-btn-sm shrink-0">
        SYNCING
      </span>
    </div>
  );
}
