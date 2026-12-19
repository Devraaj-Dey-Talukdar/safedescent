# ESP32 wearable

## Planned prototype components

- ESP32 development board
- MQ-2 module (read as raw ADC only; do not label the value as ppm)
- DHT11 ambient temperature and humidity sensor
- SOS push button
- Buzzer or vibration motor (use a suitable driver circuit where required)

## Firmware responsibilities

1. Read available sensors.
2. Label physical versus simulated values correctly.
3. Build the JSON structure in `docs/telemetry-schema.md`.
4. POST telemetry to `http://<backend-host>:8000/api/telemetry`.
5. Keep local warning behavior independent of internet, n8n, and ElevenLabs.

## Hardware safety notes

- Check board and module voltage requirements before connecting pins.
- ESP32 GPIO is 3.3V logic; do not feed a 5V sensor output directly into an ADC pin.
- MQ-2 heater and sensing element can become hot; do not attach the bare module against the body.
- MQ-2 raw response is not a calibrated gas concentration and cannot measure oxygen, CO2, or H2S.
- This prototype is not approved for actual hazardous-space entry.
