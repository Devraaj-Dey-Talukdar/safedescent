# SafeDescent

**IoT-powered worker safety monitoring and emergency response prototype.**

SafeDescent is a hackathon proof of concept for monitoring workers in hazardous environments through wearable telemetry, zone-level location information, exposure management, and automated incident notifications.

> **Prototype disclaimer:** This repository is for demonstration and development only. Simulated values and uncalibrated prototype sensors must not be used to make real-world safety decisions or authorize confined-space entry.

## Repository structure

```text
safedescent/
├── frontend/              # React + Vite monitoring dashboard
├── backend/               # FastAPI telemetry API and safety logic
├── firmware/esp32/        # ESP32 firmware and wiring notes
├── automation/n8n/        # n8n workflow exports and setup notes
└── docs/                  # Shared architecture and data contracts
```

## Quick start

### 1. Backend (Python 3.10+ recommended)

From the repository root:

```bash
cd backend
python -m venv .venv
```

Activate the environment:

- Windows PowerShell: `.venv\\Scripts\\Activate.ps1`
- macOS/Linux: `source .venv/bin/activate`

Install and run:

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API documentation: <http://localhost:8000/docs>
Health check: <http://localhost:8000/health>

### 2. Frontend (Node.js 20+ recommended)

Open a second terminal from the repository root:

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env` if you need to change the API URL, then run:

```bash
npm run dev
```

Vite will print the local dashboard URL (normally <http://localhost:5173>).

### 3. Send a test telemetry message

With the backend running, send this request from PowerShell:

```powershell
$body = @{
  worker_id = "SD-001"
  device_id = "SD-WEARABLE-01"
  timestamp = (Get-Date).ToUniversalTime().ToString("o")
  mode = "DEMO"
  zone = "ZONE_B"
  zone_source = "SIMULATED"
  sensors = @{
    mq2_adc_raw = 1250
    temperature_c = 35.2
    humidity_percent = 65
  }
  vitals = @{
    heart_rate_bpm = 118
    source = "SIMULATED"
  }
  exposure_minutes = 18
} | ConvertTo-Json -Depth 5

Invoke-RestMethod -Uri "http://localhost:8000/api/telemetry" -Method Post -ContentType "application/json" -Body $body
```

The dashboard polls the latest telemetry every two seconds.

## Team workflow

1. Keep `main` stable. Do not push directly to `main`.
2. Create a feature branch for your task, e.g. `feature/esp32-firmware`.
3. Make small, focused commits and push your branch.
4. Open a Pull Request into `main`.
5. Ask the team lead to review and merge it.
6. Before starting new work, update your local `main` and branch from the latest version.

Suggested workstreams:

| Workstream | Folder | Suggested branch |
|---|---|---|
| Web dashboard | `frontend/` | `feature/web-dashboard` |
| API and safety logic | `backend/` | `feature/backend-api` |
| ESP32 firmware | `firmware/` | `feature/esp32-firmware` |
| n8n and voice integration | `automation/` | `feature/automation-voice` |
| Product docs and pitch | `docs/` | `feature/project-docs` |

## Data integrity and safety

- Clearly label each field as `LIVE`, `SIMULATED`, or `UNKNOWN` where applicable.
- `mq2_adc_raw` is a raw ADC reading, not a gas concentration in ppm.
- An MQ-2 is not an oxygen, carbon dioxide, or hydrogen sulphide detector.
- BLE beacon readings provide an estimated zone, not precise GPS coordinates.
- Do not claim this prototype is certified or suitable for actual hazardous-space work.
- Never commit API keys, access tokens, passwords, or real `.env` files.

See `docs/telemetry-schema.md` and `docs/architecture.md` before changing the API payload.
