from fastapi.testclient import TestClient

from app.main import app, _incidents_by_id, _latest_by_worker

client = TestClient(app)


def setup_function():
    _latest_by_worker.clear()
    _incidents_by_id.clear()


def telemetry(worker_id: str, mq2: int = 1250):
    return {
        "worker_id": worker_id,
        "device_id": f"ESP32-{worker_id}",
        "timestamp": "2026-12-19T10:00:00+05:30",
        "mode": "DEMO",
        "zone": "ZONE_B",
        "zone_source": "BLE",
        "sensors": {
            "mq2_adc_raw": mq2,
            "mq2_source": "LIVE",
            "temperature_c": 34.5,
            "temperature_source": "LIVE",
            "humidity_percent": 60,
            "humidity_source": "LIVE",
        },
        "vitals": {"heart_rate_bpm": 110, "source": "SIMULATED"},
        "exposure_minutes": 12,
    }


def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_latest_telemetry_keeps_multiple_workers():
    first = client.post("/api/telemetry", json=telemetry("SD-001"))
    second = client.post("/api/telemetry", json=telemetry("SD-002", 900))
    assert first.status_code == 202
    assert second.status_code == 202

    response = client.get("/api/telemetry/latest")
    assert response.status_code == 200
    body = response.json()
    assert body["count"] == 2
    assert {item["worker_id"] for item in body["data"]} == {"SD-001", "SD-002"}


def test_latest_telemetry_can_filter_worker():
    client.post("/api/telemetry", json=telemetry("SD-001"))
    client.post("/api/telemetry", json=telemetry("SD-002"))

    response = client.get("/api/telemetry/latest", params={"worker_id": "SD-002"})
    assert response.status_code == 200
    assert response.json()["count"] == 1
    assert response.json()["data"][0]["worker_id"] == "SD-002"


def test_telemetry_rejects_naive_timestamp_and_out_of_range_mq2():
    invalid_time = telemetry("SD-001")
    invalid_time["timestamp"] = "2026-12-19T10:00:00"
    assert client.post("/api/telemetry", json=invalid_time).status_code == 422

    invalid_adc = telemetry("SD-001", mq2=5000)
    assert client.post("/api/telemetry", json=invalid_adc).status_code == 422


def test_incident_create_list_and_acknowledge():
    event = {
        "event_id": "EVT-001",
        "event_type": "SOS_PRESSED",
        "severity": "CRITICAL",
        "worker_id": "SD-001",
        "device_id": "ESP32-SD-001",
        "zone": "ZONE_B",
        "timestamp": "2026-12-19T10:00:00+05:30",
        "source": "SIMULATED",
        "message": "Worker SOS button was pressed.",
        "acknowledged": False,
    }
    created = client.post("/api/incidents", json=event)
    assert created.status_code == 201
    assert client.get("/api/incidents").json()["count"] == 1

    ack = client.post("/api/incidents/EVT-001/ack")
    assert ack.status_code == 200
    assert ack.json()["data"]["acknowledged"] is True

    missing = client.post("/api/incidents/NOT-FOUND/ack")
    assert missing.status_code == 404


def test_duplicate_incident_id_is_rejected():
    event = {
        "event_id": "EVT-001",
        "event_type": "SOS_PRESSED",
        "severity": "CRITICAL",
        "worker_id": "SD-001",
        "device_id": "ESP32-SD-001",
        "timestamp": "2026-12-19T10:00:00+05:30",
        "source": "SIMULATED",
        "message": "Worker SOS button was pressed.",
        "acknowledged": False,
    }
    assert client.post("/api/incidents", json=event).status_code == 201
    assert client.post("/api/incidents", json=event).status_code == 409
