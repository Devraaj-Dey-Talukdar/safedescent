# SafeDescent API contract

This document describes the current FastAPI prototype contract. The API uses temporary in-memory storage and is intended for local development and demonstrations.

## Runtime and storage limitations

- The backend stores the latest telemetry per worker in process memory.
- Incident records are also held in process memory.
- Data is lost when the backend process restarts.
- This implementation is not a durable incident-management system and must not be used as the sole record for real workplace emergencies.
- The current demo frontend can generate simulated telemetry and incidents. Treat source labels as part of the data, not as decoration.

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | Return API service status and version. |
| POST | `/api/telemetry` | Validate and store the latest telemetry for a worker. |
| GET | `/api/telemetry/latest` | Return latest telemetry for all workers or one `worker_id`. |
| POST | `/api/incidents` | Create an incident; duplicate event IDs return HTTP 409. |
| GET | `/api/incidents` | Return newest incidents, with a bounded result limit. |
| POST | `/api/incidents/{event_id}/ack` | Mark an existing incident as acknowledged. |

## Telemetry payload

The request is validated by the Pydantic `TelemetryPayload` model.

| Field | Type / constraint |
|---|---|
| `worker_id` | Required string, 1–64 characters. |
| `device_id` | Required string, 1–64 characters. |
| `timestamp` | Datetime with an explicit timezone offset. |
| `mode` | `LIVE` or `DEMO`; defaults to `DEMO`. |
| `zone` | Optional string. |
| `zone_source` | `BLE`, `LIVE`, `SIMULATED` or `UNKNOWN`. |
| `status` | Optional `SAFE`, `WARNING`, `CRITICAL` or `UNKNOWN`. |
| `sensors` | Sensor values and per-channel source labels. |
| `vitals` | Heart-rate value and source label. |
| `exposure_minutes` | Optional non-negative number. |

Sensor constraints include MQ-2 raw ADC values from 0 to 4095, temperature from -40 to 125 °C, humidity from 0 to 100 percent, and heart rate from 0 to 250 bpm. These are input-validation bounds, not calibrated alarm thresholds or evidence of sensor accuracy.

## Source labels

Use `LIVE`, `SIMULATED` or `UNKNOWN` consistently for each sensor/vital source. A simulated value must never be presented as a live measurement. The MQ-2 raw ADC field is not a gas concentration in ppm and does not identify a specific gas.

## Error behavior

- Invalid request bodies and query parameters receive FastAPI validation errors (HTTP 422).
- Creating an incident with an existing `event_id` returns HTTP 409.
- Acknowledging an unknown incident returns HTTP 404.
- A valid acknowledgement sets `acknowledged` and `acknowledged_at`.

## Operational safeguards before real deployment

Before using this system beyond a demonstration, implement durable storage, authentication and authorization, audit logging, rate limiting, deployment-specific CORS, monitoring, backups, retention controls and a tested incident escalation process. Validate all sensors against appropriate reference instruments and conduct hazard-specific safety engineering. The prototype is not certified for confined-space entry or worker-safety decisions.
