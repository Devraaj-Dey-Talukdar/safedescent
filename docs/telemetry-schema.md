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
