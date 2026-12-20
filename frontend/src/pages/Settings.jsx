export default function SettingsPage({ apiConfig, scenario, exposureLimitMinutes = 30 }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="bg-surface-card rounded p-6 shadow-card max-w-2xl">
        <h2 className="font-headline text-headline-md text-on-surface mb-2">
          Command Centre Configuration (UI Preview)
        </h2>
        <p className="font-body text-body-md text-on-surface-muted mb-5">
          The dashboard can run with deterministic local scenarios or read telemetry from the FastAPI
          backend. n8n and ElevenLabs alert delivery remain a separate integration step.
        </p>

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded bg-surface-secondary border border-outline-subtle">
            <div>
              <div className="font-title text-title-md text-on-surface">
                FastAPI Telemetry Endpoint
              </div>
              <div className="font-mono text-mono-sm text-on-surface-muted mt-0.5 break-all">
                {apiConfig?.baseUrl || 'http://localhost:8000'}/api/telemetry/latest
              </div>
            </div>
            <span className={`px-2.5 py-1 rounded font-label text-label-sm uppercase shrink-0 ${apiConfig?.backendConnected ? 'bg-safe text-on-safe' : 'bg-warning text-on-warning'}`}>
              {apiConfig?.backendConnected ? 'CONNECTED' : 'NOT CONNECTED'}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded bg-surface-secondary border border-outline-subtle">
            <div>
              <div className="font-title text-title-md text-on-surface">
                Frontend Data Source Mode
              </div>
              <div className="font-body text-body-sm text-on-surface-muted mt-0.5">
                Configured data mode:{' '}
                <strong className="font-mono text-on-surface">{apiConfig?.dataMode || 'DEMO'}</strong>
              </div>
            </div>
            <span className={`px-2.5 py-1 rounded font-label text-label-sm uppercase shrink-0 ${apiConfig?.dataMode === 'LIVE' ? 'bg-safe text-on-safe' : 'bg-accent text-on-accent'}`}>
              {apiConfig?.dataMode || 'DEMO'} MODE
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded bg-surface-secondary border border-outline-subtle">
            <div>
              <div className="font-title text-title-md text-on-surface">
                Exposure Timer Limit (Demo)
              </div>
              <div className="font-body text-body-sm text-on-surface-muted mt-0.5">
                Default confined-space demo threshold
              </div>
            </div>
            <span className="font-mono text-mono-md text-on-surface shrink-0">
              {exposureLimitMinutes} minutes
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded bg-surface-secondary border border-outline-subtle">
            <div>
              <div className="font-title text-title-md text-on-surface">
                Documented Backend Endpoints
              </div>
              <div className="font-mono text-mono-sm text-on-surface-muted mt-1 flex flex-col gap-0.5">
                <span>GET /health</span>
                <span>POST /api/telemetry</span>
                <span>GET /api/telemetry/latest</span>
                <span>POST /api/incidents</span>
                <span>GET /api/incidents</span>
                <span>POST /api/incidents/:id/ack</span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded bg-btn-slate text-on-accent font-label text-label-sm uppercase shrink-0">
              HANDOFF READY
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
