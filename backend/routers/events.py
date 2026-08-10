from fastapi import APIRouter
from models import Event
from database import events_db

router = APIRouter()


@router.get("/", response_model=list[Event])
async def get_events():
    """Barcha hodisalarni olish"""
    return events_db


@router.get("/level/{level}", response_model=list[Event])
async def get_events_by_level(level: str):
    """Level bo'yicha hodisalarni olish (alert, warn, info)"""
    valid_levels = ["alert", "warn", "info"]
    if level not in valid_levels:
        from fastapi import HTTPException
        raise HTTPException(status_code=400, detail="Noto'g'ri level")
    
    return [e for e in events_db if e.level == level]
