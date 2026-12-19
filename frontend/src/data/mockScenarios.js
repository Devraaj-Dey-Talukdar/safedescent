import { WORKER_ROSTER } from './mockWorkers.js';

/**
 * Helper to construct a TelemetryPayload conforming to docs/telemetry-schema.md (v0.1).
 */
function buildPayload(workerId, { timestamp, relativeLabel, mq2, temp, hum, hr, exposure }) {
  const base = WORKER_ROSTER.find((w) => w.worker_id === workerId) || {
    worker_id: workerId,
    device_id: 'UNKNOWN',
    zone: null,
    zone_source: 'UNKNOWN',
  };

  return {
    worker_id: base.worker_id,
    device_id: base.device_id,
    timestamp,
    mode: 'DEMO',
    zone: base.zone,
    zone_source: base.zone_source,
    sensors: {
      mq2_adc_raw: mq2,
      temperature_c: temp,
      humidity_percent: hum,
    },
    vitals: {
      heart_rate_bpm: hr,
      source: 'SIMULATED',
    },
    exposure_minutes: exposure,
    // UI-only mock display hint (stripped/ignored when consuming live backend payloads)
    _meta: {
      relativeUpdate: relativeLabel,
    },
  };
}

/**
 * Demo scenarios matching the approved reference dashboard.
 * Every reading uses mode='DEMO' and vitals.source='SIMULATED' to avoid
 * mislabeling mock readings as REAL hardware data.
 */
export const MOCK_SCENARIOS = {
  CRITICAL: {
    id: 'CRITICAL',
    label: 'CRITICAL',
    featuredWorkerId: 'SD-003',
    sensorSummary: {
      mq2Note: 'Elevated raw ADC response above demo baseline',
      mq2Trend: [2, 22, 14, 20, 26, 21, 38, 18, 50, 14, 62, 8, 78, 4],
      tempTrend: [2, 20, 14, 19, 26, 18, 38, 16, 50, 15, 62, 13, 78, 12],
      humTrend: [2, 16, 14, 15, 26, 17, 38, 15, 50, 14, 62, 15, 78, 14],
      hrTrend: [2, 18, 14, 18, 20, 8, 26, 24, 32, 14, 44, 18, 56, 6, 62, 22, 70, 15, 78, 15],
      sparkColor: '#C93B3B',
    },
    telemetry: [
      buildPayload('SD-001', { timestamp: '2026-12-19T11:42:14Z', relativeLabel: 'Just now', mq2: 410, temp: 27.4, hum: 54, hr: 78, exposure: 18 }),
      buildPayload('SD-002', { timestamp: '2026-12-19T11:42:12Z', relativeLabel: '2 sec ago', mq2: 860, temp: 31.8, hum: 61, hr: 98, exposure: 22 }),
      buildPayload('SD-003', { timestamp: '2026-12-19T11:42:13Z', relativeLabel: '1 sec ago', mq2: 1250, temp: 35.2, hum: 65, hr: 118, exposure: 25 }),
      buildPayload('SD-004', { timestamp: '2026-12-19T11:42:14Z', relativeLabel: 'Just now', mq2: 395, temp: 26.9, hum: 52, hr: 76, exposure: 12 }),
      buildPayload('SD-005', { timestamp: '2026-12-19T11:42:10Z', relativeLabel: '4 sec ago', mq2: 430, temp: 28.1, hum: 55, hr: 82, exposure: 15 }),
      buildPayload('SD-006', { timestamp: '2026-12-19T11:42:11Z', relativeLabel: '3 sec ago', mq2: 405, temp: 27.0, hum: 53, hr: 74, exposure: 9 }),
      buildPayload('SD-007', { timestamp: '2026-12-19T11:42:09Z', relativeLabel: '5 sec ago', mq2: 450, temp: 28.5, hum: 58, hr: 84, exposure: 14 }),
      buildPayload('SD-008', { timestamp: '2026-12-19T11:42:12Z', relativeLabel: '2 sec ago', mq2: 420, temp: 27.6, hum: 56, hr: 79, exposure: 11 }),
    ],
    activeIncident: {
      event_id: 'INC-2026-003',
      event_type: 'GAS_RESPONSE_ALERT',
      severity: 'CRITICAL',
      worker_id: 'SD-003',
      device_id: 'ESP32-SD-03',
      zone: 'ZONE_C',
      timestamp: '2026-12-19T11:42:08Z',
      source: 'SIMULATED',
      message: 'Elevated sensor response',
      acknowledged: false,
    },
  },
  WARNING: {
    id: 'WARNING',
    label: 'WARNING',
    featuredWorkerId: 'SD-002',
    sensorSummary: {
      mq2Note: 'Moderate raw ADC drift detected in Zone B',
      mq2Trend: [2, 22, 14, 21, 26, 20, 38, 17, 50, 15, 62, 13, 78, 12],
      tempTrend: [2, 20, 14, 20, 26, 18, 38, 17, 50, 16, 62, 14, 78, 14],
      humTrend: [2, 18, 14, 17, 26, 16, 38, 16, 50, 15, 62, 15, 78, 14],
      hrTrend: [2, 18, 14, 18, 22, 11, 28, 22, 36, 15, 48, 18, 56, 10, 64, 20, 72, 16, 78, 16],
      sparkColor: '#E0A81B',
    },
    telemetry: [
      buildPayload('SD-001', { timestamp: '2026-12-19T11:42:14Z', relativeLabel: 'Just now', mq2: 410, temp: 27.4, hum: 54, hr: 78, exposure: 18 }),
      buildPayload('SD-002', { timestamp: '2026-12-19T11:42:12Z', relativeLabel: '2 sec ago', mq2: 890, temp: 32.1, hum: 62, hr: 102, exposure: 22 }),
      buildPayload('SD-003', { timestamp: '2026-12-19T11:42:11Z', relativeLabel: '3 sec ago', mq2: 840, temp: 31.4, hum: 60, hr: 96, exposure: 20 }),
      buildPayload('SD-004', { timestamp: '2026-12-19T11:42:14Z', relativeLabel: 'Just now', mq2: 395, temp: 26.9, hum: 52, hr: 76, exposure: 12 }),
      buildPayload('SD-005', { timestamp: '2026-12-19T11:42:10Z', relativeLabel: '4 sec ago', mq2: 430, temp: 28.1, hum: 55, hr: 82, exposure: 15 }),
      buildPayload('SD-006', { timestamp: '2026-12-19T11:42:11Z', relativeLabel: '3 sec ago', mq2: 405, temp: 27.0, hum: 53, hr: 74, exposure: 9 }),
      buildPayload('SD-007', { timestamp: '2026-12-19T11:42:09Z', relativeLabel: '5 sec ago', mq2: 450, temp: 28.5, hum: 58, hr: 84, exposure: 14 }),
      buildPayload('SD-008', { timestamp: '2026-12-19T11:42:12Z', relativeLabel: '2 sec ago', mq2: 420, temp: 27.6, hum: 56, hr: 79, exposure: 11 }),
    ],
    activeIncident: {
      event_id: 'INC-2026-002',
      event_type: 'GAS_RESPONSE_ALERT',
      severity: 'WARNING',
      worker_id: 'SD-002',
      device_id: 'ESP32-SD-02',
      zone: 'ZONE_B',
      timestamp: '2026-12-19T11:41:22Z',
      source: 'SIMULATED',
      message: 'Elevated sensor response',
      acknowledged: false,
    },
  },
  NORMAL: {
    id: 'NORMAL',
    label: 'NORMAL',
    featuredWorkerId: 'SD-003',
    sensorSummary: {
      mq2Note: 'Nominal baseline raw ADC response',
      mq2Trend: [2, 20, 14, 19, 26, 20, 38, 19, 50, 19, 62, 18, 78, 18],
      tempTrend: [2, 19, 14, 19, 26, 18, 38, 18, 50, 18, 62, 17, 78, 18],
      humTrend: [2, 17, 14, 17, 26, 18, 38, 17, 50, 17, 62, 16, 78, 17],
      hrTrend: [2, 18, 14, 18, 22, 14, 28, 20, 38, 17, 50, 18, 58, 13, 64, 20, 72, 17, 78, 17],
      sparkColor: '#15803D',
    },
    telemetry: [
      buildPayload('SD-001', { timestamp: '2026-12-19T11:42:14Z', relativeLabel: 'Just now', mq2: 410, temp: 27.4, hum: 54, hr: 78, exposure: 18 }),
      buildPayload('SD-002', { timestamp: '2026-12-19T11:42:12Z', relativeLabel: '2 sec ago', mq2: 425, temp: 27.8, hum: 55, hr: 80, exposure: 14 }),
      buildPayload('SD-003', { timestamp: '2026-12-19T11:42:13Z', relativeLabel: '1 sec ago', mq2: 415, temp: 27.2, hum: 53, hr: 77, exposure: 16 }),
      buildPayload('SD-004', { timestamp: '2026-12-19T11:42:14Z', relativeLabel: 'Just now', mq2: 395, temp: 26.9, hum: 52, hr: 76, exposure: 12 }),
      buildPayload('SD-005', { timestamp: '2026-12-19T11:42:10Z', relativeLabel: '4 sec ago', mq2: 430, temp: 28.1, hum: 55, hr: 82, exposure: 15 }),
      buildPayload('SD-006', { timestamp: '2026-12-19T11:42:11Z', relativeLabel: '3 sec ago', mq2: 405, temp: 27.0, hum: 53, hr: 74, exposure: 9 }),
      buildPayload('SD-007', { timestamp: '2026-12-19T11:42:09Z', relativeLabel: '5 sec ago', mq2: 450, temp: 28.5, hum: 58, hr: 84, exposure: 14 }),
      buildPayload('SD-008', { timestamp: '2026-12-19T11:42:12Z', relativeLabel: '2 sec ago', mq2: 420, temp: 27.6, hum: 56, hr: 79, exposure: 11 }),
    ],
    activeIncident: null,
  },
};

export const SCENARIO_ORDER = ['NORMAL', 'WARNING', 'CRITICAL'];
