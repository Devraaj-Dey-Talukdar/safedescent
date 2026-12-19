import { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

function formatValue(value, suffix = '') {
  return value === null || value === undefined ? '—' : `${value}${suffix}`;
}

export default function App() {
  const [telemetry, setTelemetry] = useState(null);
  const [apiStatus, setApiStatus] = useState('CONNECTING');
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadLatest() {
      try {
        const response = await fetch(`${API_BASE}/api/telemetry/latest`);
        if (!response.ok) throw new Error(`API returned ${response.status}`);
        const result = await response.json();
        if (!active) return;
        setTelemetry(result.data ?? null);
        setApiStatus('ONLINE');
        setLastUpdated(new Date());
      } catch (error) {
        if (!active) return;
        setApiStatus('OFFLINE');
        console.error('Unable to fetch telemetry:', error);
      }
    }

    loadLatest();
    const timer = window.setInterval(loadLatest, 2000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  const sensors = telemetry?.sensors ?? {};
  const vitals = telemetry?.vitals ?? {};

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark">SD</div>
          <div>
            <div className="brand-name">SAFEDESCENT</div>
            <div className="brand-subtitle">WORKER SAFETY CONTROL</div>
          </div>
        </div>
        <div className={`system-status ${apiStatus.toLowerCase()}`}>
          <span className="status-dot" /> API {apiStatus}
        </div>
      </header>

      <section className="page-heading">
        <div>
          <p className="eyebrow">OPERATIONS / OVERVIEW</p>
          <h1>Worker monitoring</h1>
          <p className="muted">Prototype telemetry from the SafeDescent wearable.</p>
        </div>
        <div className="updated-label">
          Last checked: {lastUpdated ? lastUpdated.toLocaleTimeString() : '—'}
        </div>
      </section>

      <section className="summary-grid" aria-label="System summary">
        <article className="summary-card">
          <span className="card-label">CONNECTED WORKERS</span>
          <strong>{telemetry ? '1' : '0'}</strong>
          <span className="card-foot">Workers reporting telemetry</span>
        </article>
        <article className="summary-card">
          <span className="card-label">ACTIVE INCIDENTS</span>
          <strong className="value-warning">—</strong>
          <span className="card-foot">Incident engine not configured yet</span>
        </article>
        <article className="summary-card">
          <span className="card-label">DATA MODE</span>
          <strong className="value-small">{telemetry?.mode ?? 'WAITING'}</strong>
          <span className="card-foot">Check LIVE / DEMO source labels</span>
        </article>
      </section>

      <section className="content-grid">
        <article className="panel worker-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">LIVE TELEMETRY</p>
              <h2>{telemetry?.worker_id ?? 'No worker connected'}</h2>
            </div>
            <span className={`pill ${telemetry ? 'pill-connected' : 'pill-waiting'}`}>
              {telemetry ? 'REPORTING' : 'WAITING FOR DATA'}
            </span>
          </div>

          {telemetry ? (
            <>
              <div className="worker-meta">
                <span>Device: {telemetry.device_id}</span>
                <span>Zone: {telemetry.zone ?? 'Unknown'} ({telemetry.zone_source ?? 'UNKNOWN'})</span>
              </div>
              <div className="metrics-grid">
                <Metric label="Heart rate" value={formatValue(vitals.heart_rate_bpm, ' BPM')} source={vitals.source} />
                <Metric label="Ambient temperature" value={formatValue(sensors.temperature_c, ' °C')} source={telemetry.mode} />
                <Metric label="Humidity" value={formatValue(sensors.humidity_percent, ' %')} source={telemetry.mode} />
                <Metric label="MQ-2 raw ADC" value={formatValue(sensors.mq2_adc_raw)} source="RAW READING · NOT PPM" />
                <Metric label="Exposure counter" value={formatValue(telemetry.exposure_minutes, ' min')} source="PROTOTYPE VALUE" />
              </div>
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">⌁</div>
              <h3>Waiting for telemetry</h3>
              <p>Start the FastAPI backend, then POST a test payload to <code>/api/telemetry</code>.</p>
            </div>
          )}
        </article>

        <aside className="panel incident-panel">
          <p className="eyebrow">INCIDENT MANAGEMENT</p>
          <h2>Event feed</h2>
          <div className="empty-state compact">
            <div className="empty-icon">◷</div>
            <h3>No incident feed yet</h3>
            <p>Backend event rules and n8n escalation will be connected in a later sprint step.</p>
          </div>
          <div className="prototype-note">
            <strong>Prototype notice</strong>
            <p>Do not use this dashboard or uncalibrated prototype sensors for real-world safety decisions.</p>
          </div>
        </aside>
      </section>

      <footer className="footer">
        <span>SAFEDESCENT · HACKATHON PROTOTYPE</span>
        <span>Telemetry refresh: 2 seconds</span>
      </footer>
    </main>
  );
}

function Metric({ label, value, source }) {
  return (
    <div className="metric-card">
      <span className="metric-label">{label}</span>
      <strong>{value}</strong>
      <span className="metric-source">{source ?? 'SOURCE UNKNOWN'}</span>
    </div>
  );
}
