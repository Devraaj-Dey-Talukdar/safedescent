# Telemetry contract (v0.1)

The firmware, backend, and frontend must use this shared payload shape. Coordinate changes in a Pull Request before changing field names.

## Example payload

```json
{
  "worker_id": "SD-001",
  "device_id": "SD-WEARABLE-01",
  "timestamp": "2026-12-19T09:30:00Z",
  "mode": "DEMO",
  "zone": "ZONE_B",
  "zone_source": "SIMULATED",
  "sensors": {
    "mq2_adc_raw": 1250,
    "temperature_c": 35.2,
    "humidity_percent": 65
  },
  "vitals": {
    "heart_rate_bpm": 118,
    "source": "SIMULATED"
  },
  "exposure_minutes": 18
}
```

## Field definitions

| Field | Type | Meaning |
|---|---|---|
| `worker_id` | string | Stable demo worker identifier |
| `device_id` | string | Wearable identifier |
| `timestamp` | ISO 8601 string | Time the reading was produced |
| `mode` | `LIVE` or `DEMO` | Overall telemetry mode |
| `zone` | string or null | Current estimated zone |
| `zone_source` | `LIVE`, `SIMULATED`, or `UNKNOWN` | Source of zone value |
| `sensors.mq2_adc_raw` | integer or null | Raw ADC reading; not ppm |
| `sensors.temperature_c` | number or null | Ambient temperature in Celsius |
| `sensors.humidity_percent` | number or null | Relative humidity percentage |
| `vitals.heart_rate_bpm` | integer or null | Heart rate value |
| `vitals.source` | `LIVE` or `SIMULATED` | Source of the vital value |
| `exposure_minutes` | number or null | Demo exposure counter in minutes |

Optional fields may be `null` when the relevant sensor or subsystem is not available. Never invent a live measurement to fill a missing field.

## Event Contract (v0.2)

Telemetry describes the worker's sensor readings and current state. Events represent significant occurrences that require attention, such as abnormal environmental readings, physiological warnings, manual SOS activation or device disconnection.

Events are represented separately from the telemetry payload to maintain a clear distinction between continuous monitoring data and incident notifications.

### Example Event Payload

```json
{
  "event_id": "EVT-001",
  "event_type": "GAS_RESPONSE_ALERT",
  "severity": "CRITICAL",
  "worker_id": "SD-001",
  "device_id": "SD-WEARABLE-01",
  "zone": "ZONE_B",
  "timestamp": "2026-12-19T09:30:00Z",
  "source": "SIMULATED",
  "message": "Elevated combustible-gas sensor response detected.",
  "acknowledged": false
}
```

### Event Field Definitions

| Field | Type | Description |
|---|---|---|
| event_id | string | Unique identifier for each event |
| event_type | string | Category of the generated event |
| severity | INFO / WARNING / CRITICAL | Event severity classification |
| worker_id | string | Identifier of the affected worker |
| device_id | string | Identifier of the wearable device |
| zone | string or null | Estimated location of the worker |
| timestamp | ISO 8601 string | Time at which the event occurred |
| source | LIVE / SIMULATED | Origin of the event |
| message | string | Human-readable event description |
| acknowledged | boolean | Indicates whether the event has been acknowledged by the supervisor |

### Supported Event Types

| Event Type | Description |
|---|---|
| GAS_RESPONSE_ALERT | Abnormal MQ-2 sensor response |
| HEART_RATE_ALERT | Heart rate exceeds the configured reference threshold |
| TEMPERATURE_ALERT | Environmental temperature exceeds the configured threshold |
| SOS_PRESSED | Worker manually activates the SOS button |
| ZONE_CHANGE | Worker changes their estimated location zone |
| DEVICE_OFFLINE | Wearable stops reporting telemetry |

### Severity Classification

- INFO: Informational events that do not require immediate intervention.
- WARNING: Potentially concerning conditions requiring attention.
- CRITICAL: Events requiring immediate attention and emergency escalation.

### Event Handling

1. The backend generates or receives a structured event.
2. The event is validated against the agreed event structure.
3. Critical events are forwarded to the n8n webhook.
4. n8n processes the event and initiates the configured notification workflow.
5. The supervisor receives the notification and can acknowledge the incident.

### Data Integrity Rules

- Every event must have a unique event_id.
- All timestamps must follow ISO 8601 format.
- Events must identify their source as LIVE or SIMULATED.
- Missing zone information must be represented as null rather than invented.
- Events must retain their original severity and worker identification throughout the integration pipeline.
- Simulated events must never be presented as actual incidents.
