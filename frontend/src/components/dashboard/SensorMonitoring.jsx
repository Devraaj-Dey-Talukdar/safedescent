import { formatValue } from '../../utils/formatters.js';
import ProvenanceBadge from '../common/ProvenanceBadge.jsx';
import Sparkline from '../common/Sparkline.jsx';

export default function SensorMonitoring({ featuredWorker, sensorSummary }) {
  const sensors = featuredWorker?.sensors ?? {};
  const vitals = featuredWorker?.vitals ?? {};
  const sparkColor = sensorSummary?.sparkColor || '#C93B3B';

  // MQ-2 raw ADC response is informational only; it does not determine worker safety status.
  const mq2NoteClass = 'text-on-surface-muted';

  return (
    <section aria-label="Sensor Monitoring" className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 className="font-headline text-headline-sm text-on-surface uppercase tracking-wide">
          SENSOR MONITORING
        </h2>
        <span className="font-body text-body-sm text-on-surface-muted">
          Active unit telemetry snapshot ({featuredWorker?.id ?? '—'} /{' '}
          {featuredWorker?.deviceId ?? 'Wearable Node'})
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Sensor 1: MQ-2 Raw ADC Response */}
        <article className="bg-surface-card rounded p-4 xl:p-5 shadow-card flex flex-col justify-between gap-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="material-symbols-outlined text-accent shrink-0" aria-hidden="true">
                monitoring
              </span>
              <h3 className="font-title text-title-md text-on-surface truncate">MQ-2 Response</h3>
            </div>
            <ProvenanceBadge source={sensors.mq2Source || 'DEMO'} />
          </div>
          <div className="flex items-end justify-between gap-2 min-w-0">
            <div className="min-w-0">
              <span className="font-mono text-mono-lg text-on-surface tabular-nums">
                {formatValue(sensors.mq2Raw)}
              </span>
              <span className="font-label text-label-md text-on-surface-muted ml-1.5 whitespace-nowrap">RAW ADC</span>
            </div>
            <Sparkline points={sensorSummary?.mq2Trend} stroke={sparkColor} className="w-14 xl:w-20 h-6 xl:h-7 shrink-0" />
          </div>
          <div className={`font-body text-body-sm ${mq2NoteClass}`}>
            {sensorSummary?.mq2Note || 'Raw ADC response only (not PPM or gas ID)'}
          </div>
        </article>

        {/* Sensor 2: Temperature */}
        <article className="bg-surface-card rounded p-4 xl:p-5 shadow-card flex flex-col justify-between gap-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="material-symbols-outlined text-warning shrink-0" aria-hidden="true">
                thermostat
              </span>
              <h3 className="font-title text-title-md text-on-surface truncate">Temperature</h3>
            </div>
            <ProvenanceBadge source={sensors.temperatureSource || 'DEMO'} />
          </div>
          <div className="flex items-end justify-between gap-2 min-w-0">
            <div className="min-w-0">
              <span className="font-mono text-mono-lg text-on-surface tabular-nums">
                {formatValue(sensors.temperatureC)}
              </span>
              <span className="font-label text-label-md text-on-surface-muted ml-1">°C</span>
            </div>
            <Sparkline points={sensorSummary?.tempTrend} stroke="#E0A81B" className="w-14 xl:w-20 h-6 xl:h-7 shrink-0" />
          </div>
          <div className="font-body text-body-sm text-on-surface-muted">
            DHT11 ambient temperature reading (prototype)
          </div>
        </article>

        {/* Sensor 3: Humidity */}
        <article className="bg-surface-card rounded p-4 xl:p-5 shadow-card flex flex-col justify-between gap-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="material-symbols-outlined text-accent-deep shrink-0"
                aria-hidden="true"
              >
                water_drop
              </span>
              <h3 className="font-title text-title-md text-on-surface truncate">Humidity</h3>
            </div>
            <ProvenanceBadge source={sensors.humiditySource || 'DEMO'} />
          </div>
          <div className="flex items-end justify-between gap-2 min-w-0">
            <div className="min-w-0">
              <span className="font-mono text-mono-lg text-on-surface tabular-nums">
                {formatValue(sensors.humidityPercent)}
              </span>
              <span className="font-label text-label-md text-on-surface-muted ml-1">%</span>
            </div>
            <Sparkline points={sensorSummary?.humTrend} stroke="#0369A1" className="w-14 xl:w-20 h-6 xl:h-7 shrink-0" />
          </div>
          <div className="font-body text-body-sm text-on-surface-muted">
            DHT11 relative humidity reading (prototype)
          </div>
        </article>

        {/* Sensor 4: Heart Rate (SIMULATED) */}
        <article className="bg-surface-card rounded p-4 xl:p-5 shadow-card flex flex-col justify-between gap-2.5 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="material-symbols-outlined text-critical shrink-0" aria-hidden="true">
                favorite
              </span>
              <h3 className="font-title text-title-md text-on-surface truncate">Heart Rate</h3>
            </div>
            <ProvenanceBadge source={vitals.heartRateSource || 'SIMULATED'} />
          </div>
          <div className="flex items-end justify-between gap-2 min-w-0">
            <div className="min-w-0">
              <span className="font-mono text-mono-lg text-on-surface tabular-nums">
                {formatValue(vitals.heartRateBpm)}
              </span>
              <span className="font-label text-label-md text-on-surface-muted ml-1">BPM</span>
            </div>
            <Sparkline points={sensorSummary?.hrTrend} stroke="#E0A81B" className="w-14 xl:w-20 h-6 xl:h-7 shrink-0" />
          </div>
          <div className="font-body text-body-sm text-on-surface-muted">
            {vitals.heartRateSource === 'SIMULATED'
              ? 'Simulated wearable physiological pulse'
              : vitals.heartRateSource === 'LIVE'
                ? 'Physical pulse telemetry (prototype)'
                : 'No verified heart-rate source'}
          </div>
        </article>
      </div>
    </section>
  );
}
