# SafeDescent repository review – v0.2 update

## What changed

1. **Multi-worker telemetry:** FastAPI now stores the latest reading separately for each `worker_id`; `GET /api/telemetry/latest` returns a `data` array and supports `?worker_id=...`.
2. **Incident API:** Added create, list and acknowledge endpoints: `POST /api/incidents`, `GET /api/incidents`, and `POST /api/incidents/{event_id}/ack`.
3. **Validation:** Added field bounds, strict payload validation, timezone-aware timestamps, BLE zone provenance, per-sensor provenance and explicit optional status.
4. **Dashboard live mode:** `VITE_DATA_MODE=DEMO` remains the default. Set it to `LIVE` to poll the FastAPI backend every two seconds. The dashboard does not silently fall back to mock data if a LIVE connection fails.
5. **Status integrity:** Live telemetry without a supplied status is shown as `UNCLASSIFIED`; raw MQ-2 ADC values no longer influence worker status. The fifth overview KPI displays unclassified records.
6. **Exposure integrity:** Missing exposure duration is shown as unavailable rather than `0 min`.
7. **Incident acknowledgements:** Local in DEMO mode; sent to FastAPI in LIVE mode.
8. **Documentation and tests:** Updated the telemetry contract, architecture, firmware, n8n and frontend handoff instructions. Added six API tests.
9. **Repository hygiene:** This update ZIP intentionally excludes `.git`, `.env` files, virtual environments, `node_modules`, caches and build output. It will not overwrite the local repository's Git history or remote configuration.

## Validation performed

- Backend tests: `python -m pytest -q` — **6 passed**.
- Python compile check: passed.
- Plain JavaScript syntax checks: passed.
- Frontend production build: **not verified in this environment**. `npm ci` could not complete because the package registry dependency `yallist@3.1.1` was not available in the local npm cache and the online install timed out. Run `npm ci` and `npm run build` on a machine with npm registry access before merging.

## Known limitations intentionally retained

- Backend storage is in-memory and resets on process restart.
- No authentication or role-based access control.
- Backend records incidents but does not yet derive them from telemetry or forward them to n8n.
- The dashboard has no live time-series history/sparklines yet; these remain in DEMO mode only.
- Exposure duration and thresholds are prototype inputs, not certified occupational exposure limits.
- This is a hackathon prototype, not a certified confined-space safety system.
