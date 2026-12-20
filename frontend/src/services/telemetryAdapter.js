import { DEMO_THRESHOLDS, EXPOSURE_LIMIT_MINUTES } from '../data/mockWorkers.js';
import {
  formatTimeFromIso,
  formatZone,
  getExposureStats,
  getProvenanceLabel,
  getRelativeTimeLabel,
} from '../utils/formatters.js';

/**
 * Demo-only status preview. Live data must carry an explicit backend status;
 * raw MQ-2 ADC counts are never used to infer gas concentration or safety.
 */
export function deriveWorkerStatus(payload) {
  if (!payload) return 'UNKNOWN';
  if (payload.status && ['SAFE', 'WARNING', 'CRITICAL', 'UNKNOWN'].includes(payload.status)) {
    return payload.status;
  }
  if (payload.mode !== 'DEMO') return 'UNKNOWN';

  const temp = payload.sensors?.temperature_c;
  const hr = payload.vitals?.heart_rate_bpm;

  if (
    (temp != null && temp >= DEMO_THRESHOLDS.tempCritical) ||
    (hr != null && hr >= DEMO_THRESHOLDS.heartRateCritical)
  ) return 'CRITICAL';

  if (
    (temp != null && temp >= DEMO_THRESHOLDS.tempWarning) ||
    (hr != null && hr >= DEMO_THRESHOLDS.heartRateWarning)
  ) return 'WARNING';

  return 'SAFE';
}

export function adaptTelemetryToWorker(payload) {
  if (!payload) return null;

  const mode = payload.mode || 'DEMO';
  const sensors = payload.sensors || {};
  const vitals = payload.vitals || {};
  const exposure = getExposureStats(payload.exposure_minutes, EXPOSURE_LIMIT_MINUTES);

  return {
    id: payload.worker_id || 'UNKNOWN',
    deviceId: payload.device_id || 'UNKNOWN',
    zoneRaw: payload.zone ?? null,
    zone: formatZone(payload.zone),
    zoneSource: getProvenanceLabel(payload.zone_source, 'UNKNOWN'),
    timestamp: payload.timestamp || null,
    lastUpdate: getRelativeTimeLabel(payload.timestamp, payload._meta?.relativeUpdate),
    mode,
    status: deriveWorkerStatus(payload),
    sensors: {
      mq2Raw: sensors.mq2_adc_raw ?? null,
      mq2Source: getProvenanceLabel(sensors.mq2_source, mode),
      temperatureC: sensors.temperature_c ?? null,
      temperatureSource: getProvenanceLabel(sensors.temperature_source, mode),
      humidityPercent: sensors.humidity_percent ?? null,
      humiditySource: getProvenanceLabel(sensors.humidity_source, mode),
    },
    vitals: {
      heartRateBpm: vitals.heart_rate_bpm ?? null,
      heartRateSource: getProvenanceLabel(vitals.source, 'UNKNOWN'),
    },
    exposure,
  };
}

export function adaptEventToIncident(event) {
  if (!event) return null;
  const acknowledged = Boolean(event.acknowledged);
  const rawResolution = event._meta?.resolutionStatus;
  const statusLabel = rawResolution === 'RESOLVED'
    ? 'RESOLVED'
    : acknowledged ? 'ACKNOWLEDGED' : 'PENDING';

  return {
    id: event.event_id || 'EVT-UNKNOWN',
    eventType: event.event_type || 'UNKNOWN_EVENT',
    severity: event.severity || 'INFO',
    workerId: event.worker_id || 'UNKNOWN',
    deviceId: event.device_id || 'UNKNOWN',
    zoneRaw: event.zone ?? null,
    zone: formatZone(event.zone),
    timestampIso: event.timestamp || null,
    time: formatTimeFromIso(event.timestamp),
    source: getProvenanceLabel(event.source, 'UNKNOWN'),
    message: event.message || 'No description provided.',
    acknowledged,
    statusLabel,
  };
}

export function computeWorkerStats(workers = []) {
  return {
    total: workers.length,
    safe: workers.filter((worker) => worker.status === 'SAFE').length,
    warning: workers.filter((worker) => worker.status === 'WARNING').length,
    critical: workers.filter((worker) => worker.status === 'CRITICAL').length,
    unknown: workers.filter((worker) => worker.status === 'UNKNOWN').length,
  };
}
