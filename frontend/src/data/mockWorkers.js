/**
 * Base worker roster metadata and demo configuration.
 * Single source of truth for demo worker IDs, device IDs, zones, and exposure limits.
 *
 * NOTE: All values here are prototype DEMO data — not real workers or certified hardware.
 */

export const EXPOSURE_LIMIT_MINUTES = 30;

/**
 * Demo-only sensor thresholds used to derive display status when backend status
 * is not explicitly supplied. Treat as uncalibrated prototype configuration only.
 */
export const DEMO_THRESHOLDS = {
  mq2Warning: 750,
  mq2Critical: 1100,
  tempWarning: 31.0,
  tempCritical: 34.5,
  heartRateWarning: 95,
  heartRateCritical: 115,
};

export const WORKER_ROSTER = [
  { worker_id: 'SD-001', device_id: 'ESP32-SD-01', zone: 'ZONE_A', zone_source: 'SIMULATED' },
  { worker_id: 'SD-002', device_id: 'ESP32-SD-02', zone: 'ZONE_B', zone_source: 'SIMULATED' },
  { worker_id: 'SD-003', device_id: 'ESP32-SD-03', zone: 'ZONE_C', zone_source: 'SIMULATED' },
  { worker_id: 'SD-004', device_id: 'ESP32-SD-04', zone: 'ZONE_A', zone_source: 'SIMULATED' },
  { worker_id: 'SD-005', device_id: 'ESP32-SD-05', zone: 'ZONE_B', zone_source: 'SIMULATED' },
  { worker_id: 'SD-006', device_id: 'ESP32-SD-06', zone: 'ZONE_A', zone_source: 'SIMULATED' },
  { worker_id: 'SD-007', device_id: 'ESP32-SD-07', zone: 'ZONE_C', zone_source: 'SIMULATED' },
  { worker_id: 'SD-008', device_id: 'ESP32-SD-08', zone: 'ZONE_B', zone_source: 'SIMULATED' },
];
