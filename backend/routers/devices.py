from fastapi import APIRouter, HTTPException
from models import Device, DeviceUpdate
from database import devices_db, get_device

router = APIRouter()


@router.get("/", response_model=list[Device])
async def get_devices():
    """Barcha qurilmalarni olish"""
    return devices_db


@router.get("/{device_id}", response_model=Device)
async def get_device_by_id(device_id: str):
    """ID bo'yicha qurilmani olish"""
    device = get_device(device_id)
    if not device:
        raise HTTPException(status_code=404, detail="Qurilma topilmadi")
    return device


@router.patch("/{device_id}", response_model=Device)
async def update_device(device_id: str, update: DeviceUpdate):
    """Qurilmani yangilash (online, recording, signal, battery)"""
    device = get_device(device_id)
    if not device:
        raise HTTPException(status_code=404, detail="Qurilma topilmadi")
    
    if update.online is not None:
        device.online = update.online
    if update.recording is not None:
        device.recording = update.recording
    if update.signal is not None:
        device.signal = update.signal
    if update.battery is not None:
        device.battery = update.battery
    
    return device


@router.get("/kind/{kind}", response_model=list[Device])
async def get_devices_by_kind(kind: str):
    """Turi bo'yicha qurilmalarni olish (camera, sensor, speaker, lock, drone)"""
    valid_kinds = ["camera", "sensor", "speaker", "lock", "drone"]
    if kind not in valid_kinds:
        raise HTTPException(status_code=400, detail="Noto'g'ri qurilma turi")
    
    return [d for d in devices_db if d.kind == kind]


@router.get("/online/{status}", response_model=list[Device])
async def get_devices_by_online_status(status: bool):
    """Online/offline qurilmalarni olish"""
    return [d for d in devices_db if d.online == status]
