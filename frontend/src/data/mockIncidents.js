/**
 * Mock incident history conforming to docs/telemetry-schema.md Event Contract (v0.2).
 *
 * NOTE: Event types strictly follow v0.2 enum where possible:
 * GAS_RESPONSE_ALERT, HEART_RATE_ALERT, TEMPERATURE_ALERT, SOS_PRESSED, ZONE_CHANGE, DEVICE_OFFLINE.
 * All records are marked source='SIMULATED'.
 */
export const MOCK_INCIDENT_HISTORY = [
  {
    event_id: 'INC-2026-003',
    event_type: 'GAS_RESPONSE_ALERT',
    severity: 'CRITICAL',
    worker_id: 'SD-003',
    device_id: 'ESP32-SD-03',
    zone: 'ZONE_C',
    timestamp: '2026-12-19T11:42:08Z',
    source: 'SIMULATED',
    message: 'Elevated MQ-2 raw ADC sensor response above demo baseline.',
    acknowledged: false,
    _meta: { resolutionStatus: 'PENDING' },
  },
  {
    event_id: 'INC-2026-002',
    event_type: 'GAS_RESPONSE_ALERT',
    severity: 'WARNING',
    worker_id: 'SD-002',
    device_id: 'ESP32-SD-02',
    zone: 'ZONE_B',
    timestamp: '2026-12-19T11:41:22Z',
    source: 'SIMULATED',
    message: 'Moderate MQ-2 raw ADC drift observed in Zone B.',
    acknowledged: false,
    _meta: { resolutionStatus: 'PENDING' },
  },
  {
    event_id: 'INC-2026-001',
    event_type: 'TEMPERATURE_ALERT',
    severity: 'WARNING',
    worker_id: 'SD-002',
    device_id: 'ESP32-SD-02',
    zone: 'ZONE_B',
    timestamp: '2026-12-19T11:36:44Z',
    source: 'SIMULATED',
    message: 'Ambient temperature reading crossed demo warning threshold.',
    acknowledged: true,
    _meta: { resolutionStatus: 'ACKNOWLEDGED' },
  },
  {
    event_id: 'INC-2026-000',
    event_type: 'HEART_RATE_ALERT',
    severity: 'WARNING',
    worker_id: 'SD-001',
    device_id: 'ESP32-SD-01',
    zone: 'ZONE_A',
    timestamp: '2026-12-19T11:19:05Z',
    source: 'SIMULATED',
    message: 'Simulated heart rate crossed demo reference threshold.',
    acknowledged: true,
    _meta: { resolutionStatus: 'ACKNOWLEDGED' },
  },
  {
    event_id: 'INC-2025-999',
    event_type: 'SOS_PRESSED',
    severity: 'INFO',
    worker_id: 'SD-005',
    device_id: 'ESP32-SD-05',
    zone: 'ZONE_B',
    timestamp: '2026-12-19T10:54:12Z',
    source: 'SIMULATED',
    message: 'Demo SOS test ping completed and cleared locally.',
    acknowledged: true,
    _meta: { resolutionStatus: 'RESOLVED' },
  },
];
