# SafeDescent frontend handoff

## Current behavior

- React 18 + Vite 5 + Tailwind CSS 3 desktop-first dashboard.
- `VITE_DATA_MODE=DEMO` (default): deterministic local NORMAL / WARNING / CRITICAL scenarios.
- `VITE_DATA_MODE=LIVE`: reads the FastAPI prototype endpoints and polls every 2 seconds.
- In LIVE mode the app does not fall back to mock values if the backend is unreachable.
- Live telemetry without an explicit backend `status` is displayed as `UNCLASSIFIED`; raw MQ-2 ADC
  values are not used to infer worker status.
- Incident acknowledgement is local in DEMO mode and persisted to the FastAPI in-memory store in
  LIVE mode.

## Run locally

```bash
npm install
npm run dev
```

For LIVE mode, copy `.env.example` to `.env` and set:

```env
VITE_API_BASE_URL=http://localhost:8000
VITE_DATA_MODE=LIVE
```

Restart Vite after changing environment variables.

## Service boundary

`src/services/telemetryService.js` is the only frontend module that calls the backend. It keeps
API payloads separate from UI view models using `src/services/telemetryAdapter.js`.

LIVE mode expects:

| Method | Endpoint | Expected response |
|---|---|---|
| GET | `/health` | `{ "status": "ok" }` |
| GET | `/api/telemetry/latest` | `{ "data": [TelemetryPayload, ...], "count": n }` |
| GET | `/api/incidents?limit=100` | `{ "data": [IncidentEvent, ...], "count": n }` |
| POST | `/api/incidents/{event_id}/ack` | `{ "accepted": true, "data": IncidentEvent }` |

The backend can receive telemetry via `POST /api/telemetry` and event records via
`POST /api/incidents`. See `docs/telemetry-schema.md` for the shared contract.

## Current limitations

- FastAPI stores only the latest telemetry per worker and recent incidents in process memory; a
  backend restart clears these records.
- The backend currently records incident events but does not derive them from sensor readings or
  forward them to n8n.
- Live time-series sparklines are not available yet; trend charts are shown only in DEMO scenarios.
- No authentication, role-based access control, durable audit log or production deployment config.
- Exposure counters are prototype inputs, not validated occupational exposure budgets.
- This is not a certified safety system and must not be used to authorize confined-space entry.

## Team ownership

Primary owner: Member 3 (Web Dashboard). Coordinate payload changes with the backend owner through
`docs/telemetry-schema.md` and a pull request.
