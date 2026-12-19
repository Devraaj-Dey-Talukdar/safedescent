from datetime import datetime, timezone
from typing import Any

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .schemas import TelemetryPayload

app = FastAPI(
    title="SafeDescent API",
    version="0.1.0",
    description="Hackathon prototype API for worker safety telemetry.",
)

# Local development only. Tighten allowed origins before any public deployment.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)

_latest_telemetry: dict[str, Any] | None = None


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "safedescent-api"}


@app.post("/api/telemetry")
def receive_telemetry(payload: TelemetryPayload) -> dict[str, Any]:
    """Accept one telemetry payload and retain it in memory for this prototype."""
    global _latest_telemetry
    _latest_telemetry = payload.model_dump(mode="json")
    return {"accepted": True, "worker_id": payload.worker_id}


@app.get("/api/telemetry/latest")
def latest_telemetry() -> dict[str, Any]:
    return {
        "data": _latest_telemetry,
        "server_time": datetime.now(timezone.utc).isoformat(),
    }
