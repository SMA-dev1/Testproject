from fastapi import APIRouter, HTTPException
from models import Recording
from database import recordings_db

router = APIRouter()


@router.get("/", response_model=list[Recording])
async def get_recordings():
    """Barcha yozuvlarni olish"""
    return recordings_db


@router.get("/{recording_id}", response_model=Recording)
async def get_recording_by_id(recording_id: str):
    """ID bo'yicha yozuvni olish"""
    recording = next((r for r in recordings_db if r.id == recording_id), None)
    if not recording:
        raise HTTPException(status_code=404, detail="Yozuv topilmadi")
    return recording


@router.get("/device/{device_name}", response_model=list[Recording])
async def get_recordings_by_device(device_name: str):
    """Qurilma nomi bo'yicha yozuvlarni olish"""
    return [r for r in recordings_db if r.device == device_name]


@router.get("/tag/{tag}", response_model=list[Recording])
async def get_recordings_by_tag(tag: str):
    """Tag bo'yicha yozuvlarni olish (harakat, ovoz, jadval)"""
    valid_tags = ["harakat", "ovoz", "jadval"]
    if tag not in valid_tags:
        raise HTTPException(status_code=400, detail="Noto'g'ri tag")
    
    return [r for r in recordings_db if r.tag == tag]
