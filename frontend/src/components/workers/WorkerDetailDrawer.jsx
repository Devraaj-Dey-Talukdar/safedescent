import { useEffect } from 'react';
import { formatValue } from '../../utils/formatters.js';
import ProvenanceBadge from '../common/ProvenanceBadge.jsx';
import StatusBadge from '../common/StatusBadge.jsx';

export default function WorkerDetailDrawer({ worker, incidents = [], onClose }) {
  useEffect(() => {
    if (!worker) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [worker, onClose]);

  if (!worker) return null;

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="drawer-worker-heading">
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-backdrop-dark z-40 backdrop-enter"
      />

      {/* Sliding Drawer */}
      <aside className="fixed top-0 right-0 h-full w-[420px] max-w-full bg-surface-card border-l border-outline z-50 flex flex-col justify-between overflow-y-auto shadow-card drawer-enter">
        <div className="p-6 flex flex-col gap-5">
          <div className="flex items-center justify-between border-b border-outline-subtle pb-4 gap-3">
            <div>
              <div className="font-label text-label-sm text-accent uppercase">
                WORKER TELEMETRY DETAIL
              </div>
              <h2
                id="drawer-worker-heading"
                className="font-headline text-headline-lg text-on-surface mt-0.5 tabular-nums"
              >
                {worker.id}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close worker detail panel"
              className="w-9 h-9 rounded bg-btn-slate text-on-accent flex items-center justify-center shadow-btn-sm hover:bg-btn-slate-hover transition-colors shrink-0"
            >
              <span className="material-symbols-outlined leading-none" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 bg-surface-secondary border border-outline-subtle rounded p-4">
            <div>
              <div className="font-label text-label-sm text-on-surface-muted uppercase">
                Device ID
              </div>
              <div className="font-mono text-mono-md text-on-surface mt-0.5">{worker.deviceId}</div>
            </div>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="font-label text-label-sm text-on-surface-muted uppercase whitespace-nowrap">
                  Assigned Zone
                </span>
                <ProvenanceBadge source={worker.zoneSource} variant="text" />
              </div>
              <div className="font-body text-body-md text-on-surface mt-0.5">{worker.zone}</div>
            </div>
            <div className="col-span-2 pt-2 border-t border-outline-subtle flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-on-surface-muted uppercase">
                Overall Safety Status
              </span>
              <StatusBadge status={worker.status} />
            </div>
          </div>

          <div>
            <h3 className="font-label text-label-md text-on-surface-muted uppercase mb-2">
              Sensor Readings &amp; Vitals
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-surface-secondary border border-outline-subtle rounded p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-label text-label-sm text-on-surface-muted">MQ-2</span>
                  <ProvenanceBadge source={worker.sensors?.mq2Source} variant="text" />
                </div>
                <div className="font-mono text-mono-lg text-on-surface mt-1 tabular-nums">
                  {formatValue(worker.sensors?.mq2Raw)}
                </div>
                <div className="font-body text-body-sm text-on-surface-muted">RAW ADC</div>
              </div>

              <div className="bg-surface-secondary border border-outline-subtle rounded p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-label text-label-sm text-on-surface-muted">Temp</span>
                  <ProvenanceBadge source={worker.sensors?.temperatureSource} variant="text" />
                </div>
                <div className="font-mono text-mono-lg text-on-surface mt-1 tabular-nums">
                  {formatValue(worker.sensors?.temperatureC, ' °C')}
                </div>
                <div className="font-body text-body-sm text-on-surface-muted">DHT11</div>
              </div>

              <div className="bg-surface-secondary border border-outline-subtle rounded p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-label text-label-sm text-on-surface-muted">Humidity</span>
                  <ProvenanceBadge source={worker.sensors?.humiditySource} variant="text" />
                </div>
                <div className="font-mono text-mono-lg text-on-surface mt-1 tabular-nums">
                  {formatValue(worker.sensors?.humidityPercent, ' %')}
                </div>
                <div className="font-body text-body-sm text-on-surface-muted">DHT11</div>
              </div>

              <div className="bg-surface-secondary border border-outline-subtle rounded p-3">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-label text-label-sm text-on-surface-muted">Heart Rate</span>
                  <ProvenanceBadge source={worker.vitals?.heartRateSource} variant="text" />
                </div>
                <div className="font-mono text-mono-lg text-on-surface mt-1 tabular-nums">
                  {formatValue(worker.vitals?.heartRateBpm)}
                </div>
                <div className="font-body text-body-sm text-on-surface-muted">BPM</div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-label text-label-md text-on-surface-muted uppercase mb-2">
              Recent Worker Incidents (Demo)
            </h3>
            <div className="flex flex-col gap-2">
              {incidents.length === 0 ? (
                <div className="p-3 rounded bg-surface-secondary border border-outline-subtle text-body-sm text-on-surface-muted">
                  No recent incidents recorded for {worker.id}.
                </div>
              ) : (
                incidents.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded bg-surface-secondary border border-outline-subtle flex items-center justify-between gap-2 text-body-sm"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-on-surface truncate">{item.eventType}</div>
                      <div className="text-on-surface-muted">
                        {item.time} · {item.zone} · {item.statusLabel}
                      </div>
                    </div>
                    <StatusBadge status={item.severity} />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-outline-subtle bg-surface-secondary flex items-center justify-between gap-3">
          <span className="font-body text-body-sm text-on-surface-muted">
            Mock wearable snapshot ({worker.mode})
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded bg-btn-slate text-on-accent font-label text-label-lg shadow-btn hover:bg-btn-slate-hover transition-colors"
          >
            Close
          </button>
        </div>
      </aside>
    </div>
  );
}
