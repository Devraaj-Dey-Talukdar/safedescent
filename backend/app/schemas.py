from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


class SensorReadings(BaseModel):
    mq2_adc_raw: int | None = Field(default=None, ge=0)
    temperature_c: float | None = None
    humidity_percent: float | None = Field(default=None, ge=0, le=100)


class VitalReadings(BaseModel):
    heart_rate_bpm: int | None = Field(default=None, ge=0)
    source: Literal["LIVE", "SIMULATED", "UNKNOWN"] = "UNKNOWN"


class TelemetryPayload(BaseModel):
    worker_id: str = Field(min_length=1, max_length=64)
    device_id: str = Field(min_length=1, max_length=64)
    timestamp: datetime
    mode: Literal["LIVE", "DEMO"] = "DEMO"
    zone: str | None = None
    zone_source: Literal["LIVE", "SIMULATED", "UNKNOWN"] = "UNKNOWN"
    sensors: SensorReadings = Field(default_factory=SensorReadings)
    vitals: VitalReadings = Field(default_factory=VitalReadings)
    exposure_minutes: float | None = Field(default=None, ge=0)
