from datetime import datetime, timezone
from typing import Any

from fastapi import FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware

from .schemas import IncidentEvent, TelemetryPayload

app = FastAPI(
    title="SafeDescent API",
    version="0.3.1",
    description="IoT worker safety monitoring prototype API. Demo buzzer audio is generated in the dashboard.",
)

# Local prototype origins. Restrict these further before any public deployment.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)

# Temporary in-memory stores for this hackathon prototype.
_latest_by_worker: dict[str, dict[str, Any]] = {}
_incidents_by_id: dict[str, dict[str, Any]] = {}


@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "safedescent-api",
        "version": "0.3.1",
    }


@app.post("/api/telemetry", status_code=status.HTTP_202_ACCEPTED)
def receive_telemetry(payload: TelemetryPayload):
    """Store the latest telemetry separately for each worker."""
    data = payload.model_dump(mode="json")
    _latest_by_worker[payload.worker_id] = data
    return {"accepted": True, "worker_id": payload.worker_id}


@app.get("/api/telemetry/latest")
def latest_telemetry(
    worker_id: str | None = Query(default=None, min_length=1, max_length=64),
):
    """Return the latest readings for all workers or one worker."""
    workers = list(_latest_by_worker.values())
    if worker_id is not None:
        workers = [item for item in workers if item["worker_id"] == worker_id]
    workers.sort(key=lambda item: item["timestamp"], reverse=True)
    return {
        "data": workers,
        "count": len(workers),
        "server_time": datetime.now(timezone.utc).isoformat(),
    }


@app.post("/api/incidents", status_code=status.HTTP_201_CREATED)
def create_incident(event: IncidentEvent):
    """Record a new incident."""
    if event.event_id in _incidents_by_id:
        raise HTTPException(status_code=409, detail="Incident ID already exists.")
    data = event.model_dump(mode="json")
    data["acknowledged_at"] = None
    _incidents_by_id[event.event_id] = data
    return {"accepted": True, "data": data}


@app.get("/api/incidents")
def list_incidents(limit: int = Query(default=100, ge=1, le=500)):
    """Return the latest incident records."""
    incidents = list(_incidents_by_id.values())
    incidents.sort(key=lambda item: item["timestamp"], reverse=True)
    incidents = incidents[:limit]
    return {"data": incidents, "count": len(incidents)}


@app.post("/api/incidents/{event_id}/ack")
def acknowledge_incident(event_id: str):
    """Acknowledge an incident."""
    event = _incidents_by_id.get(event_id)
    if event is None:
        raise HTTPException(status_code=404, detail="Incident not found.")
    event["acknowledged"] = True
    event["acknowledged_at"] = datetime.now(timezone.utc).isoformat()
    return {"accepted": True, "data": event}
