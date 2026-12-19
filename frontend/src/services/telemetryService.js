import { MOCK_INCIDENT_HISTORY } from '../data/mockIncidents.js';
import { MOCK_SCENARIOS } from '../data/mockScenarios.js';
import { EXPOSURE_LIMIT_MINUTES } from '../data/mockWorkers.js';
import {
  adaptEventToIncident,
  adaptTelemetryToWorker,
  computeWorkerStats,
} from './telemetryAdapter.js';

const configuredMode = String(import.meta.env.VITE_DATA_MODE || 'DEMO').toUpperCase();

export const API_CONFIG = {
  baseUrl: (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000').replace(/\/$/, ''),
  // DEMO keeps the deterministic local scenarios. LIVE reads the FastAPI API.
  dataMode: configuredMode === 'LIVE' ? 'LIVE' : 'DEMO',
  pollIntervalMs: 2000,
  exposureLimitMinutes: EXPOSURE_LIMIT_MINUTES,
};

let activeScenario = 'CRITICAL';
const localAckOverrides = new Map();

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_CONFIG.baseUrl}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    let detail = `${response.status} ${response.statusText}`;
    try {
      const body = await response.json();
      detail = body.detail || detail;
    } catch {
      // Keep the HTTP status text when the server does not return JSON.
    }
    throw new Error(`SafeDescent API: ${detail}`);
  }

  return response.status === 204 ? null : response.json();
}

function cloneScenarioData(scenarioKey) {
  return MOCK_SCENARIOS[scenarioKey] || MOCK_SCENARIOS.CRITICAL;
}

function applyAckOverride(event) {
  if (!event) return null;
  const override = localAckOverrides.get(event.event_id);
  if (override === undefined) return event;
  return {
    ...event,
    acknowledged: override,
    _meta: {
      ...event._meta,
      resolutionStatus: override ? 'ACKNOWLEDGED' : event._meta?.resolutionStatus || 'PENDING',
    },
  };
}

function normalizeTelemetryList(result) {
  if (Array.isArray(result?.data)) return result.data;
  // Backward compatibility with the original single-worker API response.
  if (result?.data && typeof result.data === 'object') return [result.data];
  return [];
}

function getLiveSensorSummary() {
  return {
    mq2Note: 'Latest raw ADC response; no gas concentration or gas identity is inferred.',
    mq2Trend: [],
    tempTrend: [],
    humTrend: [],
    hrTrend: [],
    sparkColor: '#2563EB',
  };
}

async function getLiveDashboardSnapshot() {
  const [health, telemetryResult, incidentResult] = await Promise.all([
    apiRequest('/health'),
    apiRequest('/api/telemetry/latest'),
    apiRequest('/api/incidents?limit=100'),
  ]);

  if (health?.status !== 'ok') {
    throw new Error('The SafeDescent backend did not return a healthy status.');
  }

  const telemetry = normalizeTelemetryList(telemetryResult);
  const workers = telemetry.map(adaptTelemetryToWorker).filter(Boolean);
  const events = Array.isArray(incidentResult?.data) ? incidentResult.data : [];
  const incidentHistory = events.map(adaptEventToIncident).filter(Boolean);
  const activeIncidentEvent = [...events]
    .filter((event) => !event.acknowledged)
    .sort((a, b) => {
      const severity = { CRITICAL: 3, WARNING: 2, INFO: 1 };
      return (severity[b.severity] || 0) - (severity[a.severity] || 0)
        || String(b.timestamp).localeCompare(String(a.timestamp));
    })[0] || null;

  const priority = { CRITICAL: 3, WARNING: 2, SAFE: 1, UNKNOWN: 0 };
  const featuredWorker = [...workers].sort(
    (a, b) => (priority[b.status] || 0) - (priority[a.status] || 0),
  )[0] || null;
  const highestExposureWorker = [...workers].sort(
    (a, b) => b.exposure.elapsed - a.exposure.elapsed,
  )[0] || null;

  return {
    scenario: 'LIVE',
    backendConnected: true,
    dataMode: workers.some((worker) => worker.mode === 'LIVE') ? 'LIVE' : 'DEMO',
    workers,
    stats: computeWorkerStats(workers),
    featuredWorker,
    highestExposureWorker,
    sensorSummary: getLiveSensorSummary(),
    activeIncident: adaptEventToIncident(activeIncidentEvent),
    incidentHistory,
    exposureLimitMinutes: API_CONFIG.exposureLimitMinutes,
  };
}

export async function getLatestTelemetry(scenario = activeScenario) {
  if (API_CONFIG.dataMode === 'LIVE') {
    const result = await apiRequest('/api/telemetry/latest');
    return normalizeTelemetryList(result).map(adaptTelemetryToWorker).filter(Boolean);
  }

  const data = cloneScenarioData(scenario);
  return data.telemetry.map(adaptTelemetryToWorker).filter(Boolean);
}

export async function getWorkerDetails(workerId, scenario = activeScenario) {
  const workers = await getLatestTelemetry(scenario);
  return workers.find((worker) => worker.id === workerId) || null;
}

export async function getIncidentHistory(scenario = activeScenario) {
  if (API_CONFIG.dataMode === 'LIVE') {
    const result = await apiRequest('/api/incidents?limit=100');
    return (Array.isArray(result?.data) ? result.data : [])
      .map(adaptEventToIncident)
      .filter(Boolean);
  }

  const data = cloneScenarioData(scenario);
  const baseEvents = MOCK_INCIDENT_HISTORY.filter((event) => {
    if (scenario === 'NORMAL') {
      return event.event_id !== 'INC-2026-003' && event.event_id !== 'INC-2026-002';
    }
    if (scenario === 'WARNING') return event.event_id !== 'INC-2026-003';
    return true;
  });

  const merged = baseEvents.map(applyAckOverride);
  if (data.activeIncident && !merged.some((event) => event.event_id === data.activeIncident.event_id)) {
    merged.unshift(applyAckOverride(data.activeIncident));
  }

  return merged.map(adaptEventToIncident).filter(Boolean);
}

export async function getDashboardSnapshot(scenario = activeScenario) {
  if (API_CONFIG.dataMode === 'LIVE') return getLiveDashboardSnapshot();

  const data = cloneScenarioData(scenario);
  const workers = data.telemetry.map(adaptTelemetryToWorker).filter(Boolean);
  const stats = computeWorkerStats(workers);
  const activeIncident = adaptEventToIncident(applyAckOverride(data.activeIncident));
  const incidentHistory = await getIncidentHistory(scenario);
  const featuredWorker = workers.find((worker) => worker.id === data.featuredWorkerId) || workers[0] || null;
  const highestExposureWorker = [...workers].sort(
    (a, b) => b.exposure.elapsed - a.exposure.elapsed,
  )[0] || null;

  return {
    scenario: data.id,
    backendConnected: false,
    dataMode: 'DEMO',
    workers,
    stats,
    featuredWorker,
    highestExposureWorker,
    sensorSummary: data.sensorSummary,
    activeIncident,
    incidentHistory,
    exposureLimitMinutes: API_CONFIG.exposureLimitMinutes,
  };
}

export async function setDemoScenario(scenario) {
  if (API_CONFIG.dataMode === 'LIVE') {
    throw new Error('Demo scenarios are disabled while VITE_DATA_MODE=LIVE.');
  }
  if (!MOCK_SCENARIOS[scenario]) throw new Error(`Unknown demo scenario: ${scenario}`);

  activeScenario = scenario;
  const incomingActive = MOCK_SCENARIOS[scenario].activeIncident;
  if (incomingActive) localAckOverrides.delete(incomingActive.event_id);
  return getDashboardSnapshot(activeScenario);
}

export async function acknowledgeIncident(incidentId, scenario = activeScenario) {
  if (!incidentId) return getDashboardSnapshot(scenario);

  if (API_CONFIG.dataMode === 'LIVE') {
    await apiRequest(`/api/incidents/${encodeURIComponent(incidentId)}/ack`, { method: 'POST' });
    return getDashboardSnapshot();
  }

  localAckOverrides.set(incidentId, true);
  return getDashboardSnapshot(scenario);
}
