from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field, field_validator


DataSource = Literal["LIVE", "SIMULATED", "UNKNOWN"]
WorkerStatus = Literal["SAFE", "WARNING", "CRITICAL", "UNKNOWN"]
Severity = Literal["INFO", "WARNING", "CRITICAL"]


def validate_aware_timestamp(value: datetime) -> datetime:
    if value.tzinfo is None or value.utcoffset() is None:
        raise ValueError("Timestamp must include a timezone.")
    return value


class SensorReadings(BaseModel):
    mq2_adc_raw: int | None = Field(default=None, ge=0, le=4095)
    mq2_source: DataSource = "UNKNOWN"
    temperature_c: float | None = Field(default=None, ge=-40, le=125)
    temperature_source: DataSource = "UNKNOWN"
    humidity_percent: float | None = Field(default=None, ge=0, le=100)
    humidity_source: DataSource = "UNKNOWN"


class VitalReadings(BaseModel):
    heart_rate_bpm: int | None = Field(default=None, ge=0, le=250)
    source: DataSource = "UNKNOWN"


class TelemetryPayload(BaseModel):
    worker_id: str = Field(min_length=1, max_length=64)
    device_id: str = Field(min_length=1, max_length=64)
    timestamp: datetime
    mode: Literal["LIVE", "DEMO"] = "DEMO"
    zone: str | None = None
    zone_source: Literal["BLE", "LIVE", "SIMULATED", "UNKNOWN"] = "UNKNOWN"
    status: WorkerStatus | None = None
    sensors: SensorReadings = Field(default_factory=SensorReadings)
    vitals: VitalReadings = Field(default_factory=VitalReadings)
    exposure_minutes: float | None = Field(default=None, ge=0)

    @field_validator("timestamp")
    @classmethod
    def check_timestamp(cls, value: datetime) -> datetime:
        return validate_aware_timestamp(value)


class IncidentEvent(BaseModel):
    event_id: str = Field(min_length=1, max_length=100)
    event_type: str = Field(min_length=1, max_length=80)
    severity: Severity
    worker_id: str = Field(min_length=1, max_length=64)
    device_id: str = Field(min_length=1, max_length=64)
    zone: str | None = None
    timestamp: datetime
    source: DataSource = "UNKNOWN"
    message: str = Field(min_length=1, max_length=1000)
    acknowledged: bool = False

    @field_validator("timestamp")
    @classmethod
    def check_timestamp(cls, value: datetime) -> datetime:
        return validate_aware_timestamp(value)
