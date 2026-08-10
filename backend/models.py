from pydantic import BaseModel
from typing import Literal, Optional
from datetime import datetime


class DeviceKind(str):
    camera = "camera"
    sensor = "sensor"
    speaker = "speaker"
    lock = "lock"
    drone = "drone"


class Device(BaseModel):
    id: str
    name: str
    place: str
    kind: Literal["camera", "sensor", "speaker", "lock", "drone"]
    signal: int  # 0-100
    battery: int  # 0-100
    distance: int  # metres
    online: bool
    recording: Optional[bool] = None


class RoomStatus(str):
    xavfsiz = "xavfsiz"
    kuzatuvda = "kuzatuvda"
    diqqat = "diqqat"


class Room(BaseModel):
    id: str
    name: str
    temp: int
    humidity: int
    device_ids: list[str]
    status: Literal["xavfsiz", "kuzatuvda", "diqqat"]


class RecordingTag(str):
    harakat = "harakat"
    ovoz = "ovoz"
    jadval = "jadval"


class Recording(BaseModel):
    id: str
    device: str
    title: str
    time: str
    duration: str
    size: str
    tag: Literal["harakat", "ovoz", "jadval"]


class EventLevel(str):
    alert = "alert"
    warn = "warn"
    info = "info"


class Event(BaseModel):
    time: str
    text: str
    level: Literal["alert", "warn", "info"]


class Automation(BaseModel):
    id: str
    name: str
    when: str
    then: str
    active: bool


class DeviceUpdate(BaseModel):
    online: Optional[bool] = None
    recording: Optional[bool] = None
    signal: Optional[int] = None
    battery: Optional[int] = None


class AutomationUpdate(BaseModel):
    active: bool


class RoomUpdate(BaseModel):
    temp: Optional[int] = None
    humidity: Optional[int] = None
    status: Optional[Literal["xavfsiz", "kuzatuvda", "diqqat"]] = None
