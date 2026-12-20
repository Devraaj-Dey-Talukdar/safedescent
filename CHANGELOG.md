# Changelog

## v0.2.0 — Stable hackathon demo release

- Minimal black, red, and cream worker-safety dashboard.
- Built-in presentation scenarios for routine monitoring, air-quality warning, and worker distress.
- Interactive 3D wearable visualization.
- Browser-generated repeating emergency buzzer.
- Supervisor acknowledgement required to silence an active demo alarm.
- Scenario, mode, and reset controls locked while a demo incident is pending.
- Static Vite frontend prepared for Vercel deployment.
- Hosted demo defaults to presentation mode and does not attempt to call a developer's localhost backend.

### Scope note

This is a hackathon demonstration release. It does not include a production-hosted API or durable telemetry/incident storage. Sensor values, zones, and demo events must be clearly identified as simulated where applicable. It is not a certified worker-safety system.
