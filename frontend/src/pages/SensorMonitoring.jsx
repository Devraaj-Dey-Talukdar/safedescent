import ProvenanceBadge from '../components/common/ProvenanceBadge.jsx';
import Sparkline from '../components/common/Sparkline.jsx';
import { formatValue } from '../utils/formatters.js';

export default function SensorMonitoringPage({ featuredWorker, sensorSummary }) {
  const sensors = featuredWorker?.sensors ?? {};
  const vitals = featuredWorker?.vitals ?? {};
  const sparkColor = sensorSummary?.sparkColor || '#C93B3B';

  const channels = [
    {
      key: 'mq2',
      title: 'MQ-2 Raw ADC Response',
      icon: 'monitoring',
      iconClass: 'text-accent',
      source: sensors.mq2Source || 'DEMO',
      value: formatValue(sensors.mq2Raw),
      unit: 'RAW ADC',
      trend: sensorSummary?.mq2Trend,
      stroke: sparkColor,
      hardware: 'MQ-2 combustible-gas sensor (ESP32 analog input)',
      description:
        'Outputs uncalibrated raw ADC counts only. It does NOT identify CO, H₂S, O₂, or CO₂ and never reports gas concentration in PPM.',
      note: sensorSummary?.mq2Note || 'Raw ADC response baseline',
      limitation: 'Raw ADC only — not certified gas detection or PPM measurement.',
    },
    {
      key: 'temp',
      title: 'Ambient Temperature',
      icon: 'thermostat',
      iconClass: 'text-warning',
      source: sensors.temperatureSource || 'DEMO',
      value: formatValue(sensors.temperatureC),
      unit: '°C',
      trend: sensorSummary?.tempTrend,
      stroke: '#E0A81B',
      hardware: 'DHT11 ambient temperature channel',
      description:
        'Tracks ambient temperature from the configured telemetry source. The prototype reading is not a validated heat-stress measurement.',
      note: 'Ambient temperature channel',
      limitation: 'Prototype sensor reading; not a certified heat-stress measurement.',
    },
    {
      key: 'hum',
      title: 'Relative Humidity',
      icon: 'water_drop',
      iconClass: 'text-accent-deep',
      source: sensors.humiditySource || 'DEMO',
      value: formatValue(sensors.humidityPercent),
      unit: '%',
      trend: sensorSummary?.humTrend,
      stroke: '#0369A1',
      hardware: 'DHT11 relative humidity channel',
      description:
        'Monitors ambient relative humidity for environmental context; the reading is supplied by the configured telemetry source.',
      note: 'Ambient relative humidity channel',
      limitation: 'Uncalibrated prototype sensor reading; not an occupational safety limit.',
    },
    {
      key: 'hr',
      title: 'Heart Rate (Physiological)',
      icon: 'favorite',
      iconClass: 'text-critical',
      source: vitals.heartRateSource || 'SIMULATED',
      value: formatValue(vitals.heartRateBpm),
      unit: 'BPM',
      trend: sensorSummary?.hrTrend,
      stroke: '#E0A81B',
      hardware: 'Wearable pulse telemetry (check provenance label)',
      description:
        vitals.heartRateSource === 'SIMULATED'
          ? 'Simulated heart-rate value for demonstration; no physical pulse sensor is connected in this prototype.'
          : vitals.heartRateSource === 'LIVE'
            ? 'Heart-rate value supplied by a physical prototype sensor; accuracy and baseline logic require validation.'
            : 'No verified heart-rate source has been supplied for this worker.',
      note: 'Physiological pulse channel',
      limitation: vitals.heartRateSource === 'SIMULATED'
        ? 'SIMULATED only — do not present as a measured vital sign.'
        : vitals.heartRateSource === 'LIVE'
          ? 'Prototype measurement; not a medical diagnosis or certified health assessment.'
          : 'UNKNOWN source — do not interpret as a measured vital sign.',
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="bg-surface-card rounded p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">
              ESP32 Wearable Sensor Channels
            </h2>
            <p className="font-body text-body-md text-on-surface-muted mt-1">
              MQ-2 outputs raw ADC response values only (never PPM or specific gas identification).
              Check each provenance label before interpreting a reading.
            </p>
          </div>
          <span className="px-3 py-1 rounded bg-btn-slate text-on-accent font-mono text-mono-sm uppercase whitespace-nowrap">
            Active Unit: {featuredWorker?.id ?? '—'} · {featuredWorker?.deviceId ?? '—'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {channels.map((channel) => (
            <article
              key={channel.key}
              className="bg-surface-secondary border border-outline-subtle rounded p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`material-symbols-outlined shrink-0 ${channel.iconClass}`}
                    aria-hidden="true"
                  >
                    {channel.icon}
                  </span>
                  <h3 className="font-title text-title-lg text-on-surface truncate">
                    {channel.title}
                  </h3>
                </div>
                <ProvenanceBadge source={channel.source} />
              </div>

              <div className="flex items-end justify-between gap-4 py-2 border-y border-outline-subtle">
                <div>
                  <span className="font-mono text-display-lg text-on-surface tabular-nums">
                    {channel.value}
                  </span>
                  <span className="font-label text-label-md text-on-surface-muted ml-1.5">
                    {channel.unit}
                  </span>
                </div>
                <Sparkline points={channel.trend} stroke={channel.stroke} className="w-28 h-9" />
              </div>

              <div className="flex flex-col gap-1.5 text-body-sm">
                <div className="font-label text-label-sm text-on-surface-secondary">
                  Source hardware: <span className="font-body font-normal">{channel.hardware}</span>
                </div>
                <p className="text-on-surface-secondary">{channel.description}</p>
                <div className="mt-1 px-3 py-2 rounded bg-surface-card border border-outline-subtle text-warning-text font-medium">
                  {channel.limitation}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="bg-warning-container border border-warning rounded p-4 text-on-warning-container text-body-sm">
        <strong>Prototype safety disclaimer:</strong> Provenance labels identify whether each value
        is LIVE, SIMULATED or UNKNOWN. LIVE only means the prototype read a physical sensor; it does
        not mean that sensor is calibrated or certified for confined-space safety or gas identification.
      </div>
    </div>
  );
}
