import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Wearable3D from './components/Wearable3D.jsx';
import './styles.css';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? 'http://127.0.0.1:8000' : '')).trim().replace(/\/$/, '');
const POLL_MS = 2000;

const BASE_DEMO_WORKERS = [
  {
    worker_id: 'SD-001', device_id: 'SD-WEARABLE-01', zone: 'ZONE_A', zone_source: 'SIMULATED',
    mode: 'DEMO', timestamp: new Date().toISOString(), status: 'UNKNOWN', airResponse: 'BASELINE',
    sensors: { mq2_adc_raw: 860, mq2_source: 'SIMULATED', temperature_c: 31.8, temperature_source: 'SIMULATED' },
    vitals: { heart_rate_bpm: 88, source: 'SIMULATED' }, exposure_minutes: 8,
  },
  {
    worker_id: 'SD-002', device_id: 'SD-WEARABLE-02', zone: 'ZONE_B', zone_source: 'SIMULATED',
    mode: 'DEMO', timestamp: new Date().toISOString(), status: 'UNKNOWN', airResponse: 'BASELINE',
    sensors: { mq2_adc_raw: 790, mq2_source: 'SIMULATED', temperature_c: 30.9, temperature_source: 'SIMULATED' },
    vitals: { heart_rate_bpm: 82, source: 'SIMULATED' }, exposure_minutes: 11,
  },
  {
    worker_id: 'SD-003', device_id: 'SD-WEARABLE-03', zone: 'ENTRY', zone_source: 'SIMULATED',
    mode: 'DEMO', timestamp: new Date().toISOString(), status: 'UNKNOWN', airResponse: 'BASELINE',
    sensors: { mq2_adc_raw: 740, mq2_source: 'SIMULATED', temperature_c: 29.6, temperature_source: 'SIMULATED' },
    vitals: { heart_rate_bpm: 79, source: 'SIMULATED' }, exposure_minutes: 3,
  },
];

const SCENARIOS = {
  NORMAL: {
    label: 'Routine monitoring',
    short: 'All workers reporting routine demo readings.',
    workerId: null,
  },
  ENVIRONMENTAL: {
    label: 'Air-quality warning',
    short: 'Simulate an elevated response from the air-sensor module.',
    workerId: 'SD-001',
  },
  DISTRESS: {
    label: 'Worker distress',
    short: 'Simulate an unusual heart-rate reading for one worker.',
    workerId: 'SD-002',
  },
};

function makeDemoWorkers(scenario) {
  const workers = BASE_DEMO_WORKERS.map((worker) => ({
    ...worker,
    timestamp: new Date().toISOString(),
    sensors: { ...worker.sensors },
    vitals: { ...worker.vitals },
  }));

  if (scenario === 'ENVIRONMENTAL') {
    const worker = workers.find((item) => item.worker_id === 'SD-001');
    worker.zone = 'ZONE_B';
    worker.sensors.mq2_adc_raw = 1760;
    worker.sensors.temperature_c = 36.4;
    worker.vitals.heart_rate_bpm = 118;
    worker.exposure_minutes = 18;
    worker.airResponse = 'ELEVATED';
    worker.demoAlert = 'Air-sensor response needs review';
  }

  if (scenario === 'DISTRESS') {
    const worker = workers.find((item) => item.worker_id === 'SD-002');
    worker.vitals.heart_rate_bpm = 132;
    worker.exposure_minutes = 16;
    worker.demoAlert = 'Unusual heart-rate reading';
  }

  return workers;
}

function formatTime(value) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? '—'
    : date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function display(value, suffix = '') {
  return value === null || value === undefined || value === '' ? '—' : `${value}${suffix}`;
}

function statusFor(worker, isDemo) {
  if (isDemo) return worker.demoAlert ? 'ATTENTION' : 'MONITORING';
  const allowed = ['SAFE', 'WARNING', 'CRITICAL', 'UNKNOWN'];
  return allowed.includes(worker.status) ? worker.status : 'UNCLASSIFIED';
}

function sourceLabel(source, fallback = 'UNKNOWN') {
  return String(source || fallback).toUpperCase();
}

function makeIncident(worker, scenario) {
  const type = scenario === 'ENVIRONMENTAL'
    ? 'AIR_QUALITY_WARNING'
    : scenario === 'DISTRESS'
      ? 'WORKER_DISTRESS'
      : 'SOS_ALERT';
  const message = scenario === 'ENVIRONMENTAL'
    ? 'The air-sensor response is elevated in this demonstration. Supervisor review is required.'
    : scenario === 'DISTRESS'
      ? 'A simulated heart-rate reading is above the demonstration baseline. Supervisor review is required.'
      : 'A worker has activated the simulated emergency SOS button.';

  return {
    event_id: `SD-DEMO-${Date.now()}`,
    event_type: type,
    severity: 'CRITICAL',
    worker_id: worker.worker_id,
    device_id: worker.device_id,
    zone: worker.zone,
    timestamp: new Date().toISOString(),
    source: 'SIMULATED',
    message,
    acknowledged: false,
  };
}

function eventTitle(type) {
  return ({
    AIR_QUALITY_WARNING: 'Air-quality warning',
    WORKER_DISTRESS: 'Worker distress',
    SOS_ALERT: 'Emergency SOS',
    SOS_PRESSED: 'Emergency SOS',
  })[type] || String(type || 'Incident').replaceAll('_', ' ').toLowerCase();
}

export default function App() {
  const [mode, setMode] = useState('DEMO');
  const [scenario, setScenario] = useState('NORMAL');
  const [demoIncidents, setDemoIncidents] = useState([]);
  const [liveWorkers, setLiveWorkers] = useState([]);
  const [liveIncidents, setLiveIncidents] = useState([]);
  const [backendStatus, setBackendStatus] = useState('CHECKING');
  const [lastUpdated, setLastUpdated] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busyEvent, setBusyEvent] = useState(null);
  const [buzzerStatus, setBuzzerStatus] = useState('READY');
  const buzzerAudioContextRef = useRef(null);
  const buzzerTimerRef = useRef(null);

  const isDemo = mode === 'DEMO';
  const workers = useMemo(
    () => isDemo ? makeDemoWorkers(scenario) : liveWorkers,
    [isDemo, scenario, liveWorkers],
  );
  const incidents = isDemo ? demoIncidents : liveIncidents;
  const pendingIncidents = incidents.filter((item) => !item.acknowledged);
  const activeScenario = SCENARIOS[scenario];
  const activeWatchIncident = pendingIncidents[0] || null;
  const watchWorker = workers.find((item) => item.worker_id === activeWatchIncident?.worker_id)
    || workers.find((item) => item.worker_id === SCENARIOS[scenario].workerId)
    || workers[0] || null;
  const needsAttention = workers.filter((worker) => (
    worker.demoAlert || worker.status === 'WARNING' || worker.status === 'CRITICAL'
  )).length;

  const loadLiveData = useCallback(async () => {
    if (!API_BASE) {
      setBackendStatus('UNCONFIGURED');
      setError('Live telemetry is not connected to this hosted demo. Use Presentation Mode.');
      return;
    }
    try {
      const [healthResponse, telemetryResponse, incidentResponse] = await Promise.all([
        fetch(`${API_BASE}/health`),
        fetch(`${API_BASE}/api/telemetry/latest`),
        fetch(`${API_BASE}/api/incidents?limit=100`),
      ]);
      if (!healthResponse.ok || !telemetryResponse.ok || !incidentResponse.ok) {
        throw new Error('A backend request failed. Check that SafeDescent API is running.');
      }
      const health = await healthResponse.json();
      const telemetry = await telemetryResponse.json();
      const incidentData = await incidentResponse.json();
      if (health.status !== 'ok') throw new Error('Backend health check failed.');
      setLiveWorkers(Array.isArray(telemetry.data) ? telemetry.data : []);
      setLiveIncidents(Array.isArray(incidentData.data) ? incidentData.data : []);
      setBackendStatus('ONLINE');
      setLastUpdated(new Date());
      setError('');
    } catch (err) {
      setBackendStatus('OFFLINE');
      setError(err?.message || 'Unable to connect to the SafeDescent backend.');
    }
  }, []);

  useEffect(() => {
    if (!API_BASE) {
      setBackendStatus('UNCONFIGURED');
      return undefined;
    }
    let mounted = true;
    fetch(`${API_BASE}/health`)
      .then((response) => {
        if (!response.ok) throw new Error('Backend unavailable');
        return response.json();
      })
      .then((data) => { if (mounted) setBackendStatus(data.status === 'ok' ? 'ONLINE' : 'OFFLINE'); })
      .catch(() => { if (mounted) setBackendStatus('OFFLINE'); });
    return () => { mounted = false; };
  }, []);


  useEffect(() => {
    if (mode !== 'LIVE') return undefined;
    loadLiveData();
    const timer = window.setInterval(loadLiveData, POLL_MS);
    return () => window.clearInterval(timer);
  }, [mode, loadLiveData]);

  const stopBuzzer = useCallback(() => {
    if (buzzerTimerRef.current) {
      window.clearTimeout(buzzerTimerRef.current);
      buzzerTimerRef.current = null;
    }
    const context = buzzerAudioContextRef.current;
    buzzerAudioContextRef.current = null;
    if (context && context.state !== 'closed') {
      context.close().catch(() => {});
    }
    setBuzzerStatus('READY');
  }, []);

  const playBuzzer = useCallback(async (repeatUntilAcknowledged = false) => {
    stopBuzzer();
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      setBuzzerStatus('UNAVAILABLE');
      setNotice('This browser does not support the demo buzzer audio.');
      return;
    }

    let context;
    try {
      // Create the audio context in the user-gesture flow to satisfy browser autoplay rules.
      context = new AudioContextClass();
      buzzerAudioContextRef.current = context;
      await context.resume();

      // Do not schedule audio if the context was stopped while resume() was pending.
      if (buzzerAudioContextRef.current !== context || context.state === 'closed') return;

      const playPattern = () => {
        if (buzzerAudioContextRef.current !== context || context.state === 'closed') return;

        const firstBeep = context.currentTime + 0.05;
        // Two groups of three short emergency beeps.
        [0, 0.22, 0.44, 1.12, 1.34, 1.56].forEach((offset) => {
          const startAt = firstBeep + offset;
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          oscillator.type = 'square';
          oscillator.frequency.setValueAtTime(980, startAt);
          gain.gain.setValueAtTime(0.0001, startAt);
          gain.gain.exponentialRampToValueAtTime(0.16, startAt + 0.012);
          gain.gain.setValueAtTime(0.16, startAt + 0.12);
          gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.16);
          oscillator.connect(gain);
          gain.connect(context.destination);
          oscillator.start(startAt);
          oscillator.stop(startAt + 0.17);
        });

        if (repeatUntilAcknowledged) {
          // Repeat the six-beep pattern until the active incident is acknowledged.
          buzzerTimerRef.current = window.setTimeout(playPattern, 2400);
        } else {
          // The manual TEST BUZZER control plays one pattern only.
          buzzerTimerRef.current = window.setTimeout(() => {
            if (buzzerAudioContextRef.current === context) {
              buzzerAudioContextRef.current = null;
            }
            context.close().catch(() => {});
            buzzerTimerRef.current = null;
            setBuzzerStatus('READY');
          }, 2400);
        }
      };

      setBuzzerStatus('ACTIVE');
      playPattern();
    } catch (err) {
      if (context && context.state !== 'closed') context.close().catch(() => {});
      if (buzzerAudioContextRef.current === context) {
        buzzerAudioContextRef.current = null;
      }
      if (buzzerTimerRef.current) {
        window.clearTimeout(buzzerTimerRef.current);
        buzzerTimerRef.current = null;
      }
      setBuzzerStatus('UNAVAILABLE');
      setNotice('Could not play the demo buzzer. Check your browser audio output.');
    }
  }, [stopBuzzer]);

  useEffect(() => () => {
    if (buzzerTimerRef.current) window.clearTimeout(buzzerTimerRef.current);
    const context = buzzerAudioContextRef.current;
    if (context && context.state !== 'closed') context.close().catch(() => {});
  }, []);

  const chooseScenario = (key) => {
    if (pendingIncidents.length > 0) {
      setNotice('Acknowledge the active incident before changing scenarios.');
      return;
    }
    setMode('DEMO');
    setScenario(key);
    setDemoIncidents([]);
    stopBuzzer();
    setNotice(`${SCENARIOS[key].label} selected.`);
    setError('');
  };

  const triggerEmergency = () => {
    if (!isDemo || pendingIncidents.length > 0) {
      setNotice('Acknowledge the active incident before triggering another emergency.');
      return;
    }
    const preferredId = SCENARIOS[scenario].workerId;
    const worker = workers.find((item) => item.worker_id === preferredId) || workers[0];
    if (!worker) {
      setNotice('No worker is available in this scenario.');
      return;
    }
    const incident = makeIncident(worker, scenario);
    setDemoIncidents((current) => [incident, ...current]);
    setError('');
    setNotice('Emergency created. Wearable distress indicators activated and audible alarm played.');
    playBuzzer(true);
  };

  const resetDemo = () => {
    if (pendingIncidents.length > 0) {
      setNotice('Acknowledge the active incident before resetting the demonstration.');
      return;
    }
    setMode('DEMO');
    setScenario('NORMAL');
    setDemoIncidents([]);
    stopBuzzer();
    setNotice('Demo reset. Routine monitoring restored.');
    setError('');
  };

  const acknowledgeIncident = async (eventId) => {
    if (isDemo) {
      const activeEventId = pendingIncidents[0]?.event_id;
      if (!activeEventId || eventId !== activeEventId) return;

      // Supervisor acknowledgement is the only normal UI action that silences an alarm.
      stopBuzzer();
      setDemoIncidents((current) => current.map((item) => (
        item.event_id === eventId ? { ...item, acknowledged: true } : item
      )));
      setNotice('Incident acknowledged. Emergency buzzer silenced.');
      return;
    }

    try {
      setBusyEvent(eventId);
      const response = await fetch(`${API_BASE}/api/incidents/${encodeURIComponent(eventId)}/ack`, { method: 'POST' });
      if (!response.ok) throw new Error('Could not acknowledge this incident.');
      await loadLiveData();
    } catch (err) {
      setError(err?.message || 'Incident acknowledgement failed.');
    } finally {
      setBusyEvent(null);
    }
  };

  return (
    <main className="sd-shell">
      <header className="sd-topbar">
        <div className="sd-brand">
          <div className="sd-logo">SD</div>
          <div>
            <div className="sd-brand-name">SAFEDESCENT</div>
            <div className="sd-brand-sub">WORKER SAFETY</div>
          </div>
        </div>
        <div className="sd-top-actions">
          {isDemo ? (
            <span className="sd-mode-label"><i /> PRESENTATION MODE</span>
          ) : (
            <span className={`sd-connection ${backendStatus.toLowerCase()}`}><i /> {backendStatus}</span>
          )}
          <div className="sd-mode-switch" role="group" aria-label="Data mode">
            <button className={isDemo ? 'selected' : ''} onClick={() => { if (pendingIncidents.length === 0) { setMode('DEMO'); setError(''); } }} disabled={pendingIncidents.length > 0}>DEMO</button>
            <button className={!isDemo ? 'selected' : ''} onClick={() => { if (API_BASE && pendingIncidents.length === 0) { setMode('LIVE'); setNotice(''); } }} disabled={!API_BASE || pendingIncidents.length > 0} title={!API_BASE ? 'Live API is not configured for this hosted demo' : undefined}>LIVE DATA</button>
          </div>
        </div>
      </header>

      <section className="sd-heading">
        <div>
          <p className="sd-eyebrow">SAFETY OVERVIEW</p>
          <h1>Every worker deserves to return home.</h1>
          <p className="sd-heading-copy">A clear view of worker status, worksite zone and incidents needing attention.</p>
        </div>
      </section>

      {isDemo && <div className="sd-demo-ribbon">DEMONSTRATION DATA · SIMULATED READINGS{!API_BASE ? ' · HOSTED DEMO RELEASE' : ''}</div>}
      {error && <div className="sd-message error" role="alert">{error}</div>}
      {notice && <div className="sd-message info" role="status">{notice}</div>}

      <section className="sd-stat-grid" aria-label="Safety summary">
        <StatCard label="WORKERS MONITORED" value={workers.length} detail="Current records" />
        <StatCard label="NEEDS ATTENTION" value={needsAttention} detail="Review required" tone={needsAttention ? 'danger' : ''} />
        <StatCard label="OPEN INCIDENTS" value={pendingIncidents.length} detail="Awaiting acknowledgement" tone={pendingIncidents.length ? 'danger' : ''} />
      </section>

      <section className="sd-main-grid">
        <section className="sd-panel sd-workers-panel">
          <div className="sd-panel-head">
            <div><p className="sd-eyebrow">PERSONNEL</p><h2>Workers</h2></div>
            <span className="sd-count-pill">{workers.length} TOTAL</span>
          </div>
          {workers.length === 0 ? (
            <div className="sd-empty"><h3>No worker data available</h3><p>Switch to Demo mode for the presentation scenario, or send telemetry to the backend.</p></div>
          ) : (
            <div className="sd-worker-list">
              {workers.map((worker) => <WorkerCard key={worker.worker_id} worker={worker} isDemo={isDemo} />)}
            </div>
          )}
        </section>

        <aside className="sd-side-column">
          <Wearable3D
            worker={watchWorker}
            distressed={Boolean(activeWatchIncident)}
            incident={activeWatchIncident}
            buzzerStatus={buzzerStatus}
            buzzerLocked={isDemo && pendingIncidents.length > 0}
            onTestBuzzer={() => playBuzzer(false)}
          />
          <section className="sd-panel sd-demo-panel">
            <div className="sd-panel-head">
              <div><p className="sd-eyebrow">PRESENTATION CONTROLS</p><h2>Choose a scenario</h2></div>
            </div>
            <div className="sd-scenario-list">
              {Object.entries(SCENARIOS).map(([key, item]) => (
                <button key={key} className={`sd-scenario ${scenario === key && isDemo ? 'active' : ''}`} onClick={() => chooseScenario(key)} disabled={!isDemo || pendingIncidents.length > 0}>
                  <span className="sd-scenario-number">{key === 'NORMAL' ? '01' : key === 'ENVIRONMENTAL' ? '02' : '03'}</span>
                  <span className="sd-scenario-text"><strong>{item.label}</strong><small>{item.short}</small></span>
                  <span className="sd-radio-dot" />
                </button>
              ))}
            </div>
            <div className="sd-selected-scenario"><span>SELECTED SCENARIO</span><strong>{activeScenario.label}</strong><p>{activeScenario.short}</p></div>
            <button className="sd-emergency-button" onClick={triggerEmergency} disabled={!isDemo || pendingIncidents.length > 0}>
              {pendingIncidents.length > 0 ? 'ACKNOWLEDGE ACTIVE INCIDENT' : 'SIMULATE EMERGENCY'}
            </button>
            <button className="sd-reset-button" onClick={resetDemo} disabled={!isDemo || pendingIncidents.length > 0}>Reset demonstration</button>
            {!isDemo && <p className="sd-footnote">Switch to Demo to use presentation controls. Live data is not changed by simulations.</p>}
          </section>

          <section className="sd-panel sd-location-panel">
            <div className="sd-panel-head"><div><p className="sd-eyebrow">LOCATION</p><h2>Worksite zones</h2></div></div>
            <div className="sd-zone-path">
              {['ENTRY', 'ZONE_A', 'ZONE_B', 'ZONE_C'].map((zone) => {
                const count = workers.filter((worker) => String(worker.zone || '').toUpperCase() === zone).length;
                return <div className={`sd-zone ${count ? 'occupied' : ''}`} key={zone}><span className="sd-zone-dot" /><strong>{zone.replace('_', ' ')}</strong><small>{count} {count === 1 ? 'worker' : 'workers'}</small></div>;
              })}
            </div>
            <p className="sd-footnote">Zone-level display. Live zone accuracy depends on validated beacon readings.</p>
          </section>
        </aside>
      </section>

      <section className="sd-panel sd-incidents-panel">
        <div className="sd-panel-head"><div><p className="sd-eyebrow">RESPONSE</p><h2>Incident log</h2></div><span className={`sd-count-pill ${pendingIncidents.length ? 'alert' : ''}`}>{pendingIncidents.length} OPEN</span></div>
        {incidents.length === 0 ? (
          <div className="sd-empty compact"><h3>No active incidents</h3><p>Use “Simulate emergency” to demonstrate the alert workflow.</p></div>
        ) : (
          <div className="sd-incident-list">
            {incidents.map((event) => (
              <article className="sd-incident" key={event.event_id}>
                <div className="sd-incident-symbol">!</div>
                <div className="sd-incident-content">
                  <div className="sd-incident-title"><strong>{eventTitle(event.event_type)}</strong><span className="sd-severity">{event.severity}</span></div>
                  <p>{event.message}</p>
                  <small>{event.worker_id} · {event.zone || 'Unknown zone'} · {formatTime(event.timestamp)} · {sourceLabel(event.source)}</small>
                </div>
                {event.acknowledged ? <span className="sd-acknowledged">ACKNOWLEDGED</span> : <button className="sd-ack-button" disabled={busyEvent === event.event_id} onClick={() => acknowledgeIncident(event.event_id)}>{busyEvent === event.event_id ? 'Saving…' : 'Acknowledge'}</button>}
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="sd-footer"><span>SAFEDESCENT · HACKATHON PROTOTYPE</span><span>{isDemo ? 'SIMULATED PRESENTATION DATA' : `LIVE DATA · REFRESH ${POLL_MS / 1000}s`}</span></footer>
    </main>
  );
}

function StatCard({ label, value, detail, tone = '' }) {
  return <article className="sd-stat-card"><span>{label}</span><strong className={tone}>{value}</strong><small>{detail}</small></article>;
}

function WorkerCard({ worker, isDemo }) {
  const sensors = worker.sensors || {};
  const vitals = worker.vitals || {};
  const status = statusFor(worker, isDemo);
  const statusClass = status.toLowerCase().replaceAll(' ', '-');
  const airValue = isDemo
    ? (worker.airResponse === 'ELEVATED' ? 'Elevated' : 'Baseline')
    : (sensors.mq2_adc_raw === null || sensors.mq2_adc_raw === undefined ? 'Unavailable' : 'Signal received');
  const airSource = isDemo ? 'SIMULATED' : 'MQ-2 · UNCALIBRATED';

  return (
    <article className="sd-worker-card">
      <div className="sd-worker-top">
        <div><h3>{worker.worker_id}</h3><p>{worker.device_id}</p></div>
        <span className={`sd-worker-status ${statusClass}`}>{status}</span>
      </div>
      <div className="sd-worker-meta"><span className="sd-zone-label">{worker.zone || 'Zone unknown'}</span><span>{isDemo ? 'DEMO READING' : sourceLabel(worker.zone_source, 'ZONE SOURCE UNKNOWN')}</span></div>
      {worker.demoAlert && <div className="sd-worker-alert">{worker.demoAlert}</div>}
      <div className="sd-metric-grid">
        <Metric label="HEART RATE" value={display(vitals.heart_rate_bpm, ' BPM')} source={sourceLabel(vitals.source)} />
        <Metric label="AIR SENSOR" value={airValue} source={airSource} />
        <Metric label="AMBIENT TEMP." value={display(sensors.temperature_c, ' °C')} source={sourceLabel(sensors.temperature_source, worker.mode)} />
      </div>
      <div className="sd-worker-bottom"><span>Time in zone <strong>{display(worker.exposure_minutes, ' min')}</strong></span><span>{formatTime(worker.timestamp)}</span></div>
    </article>
  );
}

function Metric({ label, value, source }) {
  return <div className="sd-metric"><span>{label}</span><strong>{value}</strong><small>{source || 'UNKNOWN'}</small></div>;
}
