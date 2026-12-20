# SafeDescent v0.2.0 — Vercel demo deployment

## Scope

This release deploys the React + Vite presentation dashboard as a static site on Vercel.

The deployed site is intentionally configured for Presentation Mode (Demo Mode). It uses the dashboard's built-in demonstration workers, scenarios, emergency incident display, 3D wearable visualization, and browser-generated buzzer.

## Vercel project settings

Import this GitHub repository into Vercel and configure:

- Framework Preset: Vite
- Root Directory: frontend
- Build Command: npm run build
- Output Directory: dist
- Install Command: npm install (or leave Vercel's automatic setting)
- Production Branch: main after this release PR is merged

No Vercel environment variables are required for the static demonstration release. Do not set VITE_API_BASE_URL unless a publicly hosted SafeDescent API is ready.

## Why Live Data is disabled on this release

The current FastAPI backend is a separate local development service. The dashboard uses an in-memory store for telemetry and incidents, and the frontend's local development fallback is http://127.0.0.1:8000.

A Vercel-hosted browser cannot use that localhost address to reach a developer's computer. Live Data is therefore disabled when no VITE_API_BASE_URL is configured. This prevents the public demo from issuing misleading requests to a judge's own machine.

To enable Live Data later:
1. Deploy the FastAPI service to a persistent backend host.
2. Replace the in-memory telemetry and incident stores with durable storage.
3. Configure production CORS to allow the exact Vercel deployment domain.
4. Add VITE_API_BASE_URL=https://<your-api-domain> in Vercel Project Settings → Environment Variables for Production (and Preview if needed).
5. Redeploy the frontend.

Do not expose private credentials through VITE_* variables. Vite embeds those values into browser-delivered assets.

## Pre-release verification

Run from the frontend directory:

```bash
npm ci
npm run build
```

The production output is generated in frontend/dist.

## Demo checklist

- Open the deployed Vercel URL.
- Confirm Presentation Mode and the simulated-data ribbon are visible.
- Confirm three demonstration workers load.
- Try Routine Monitoring, Air-quality Warning, and Worker Distress.
- Trigger an emergency; confirm the browser buzzer repeats.
- Acknowledge the incident; confirm the buzzer stops and controls unlock.
- Refresh the page and confirm the dashboard returns to its default demo state.

## Known limitations

- Demo incidents are browser-local and are reset on refresh.
- The browser buzzer plays through the presenter's computer speakers; it does not activate the physical ESP32 buzzer.
- No persistent production API is included in this Vercel frontend deployment.
- Demo and uncalibrated sensor values are illustrative only and must not be used for actual worker-safety decisions.
