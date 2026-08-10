from fastapi import APIRouter, HTTPException
from models import Room, RoomUpdate
from database import rooms_db, get_room

router = APIRouter()


@router.get("/", response_model=list[Room])
async def get_rooms():
    """Barcha xonalarni olish"""
    return rooms_db


@router.get("/{room_id}", response_model=Room)
async def get_room_by_id(room_id: str):
    """ID bo'yicha xonani olish"""
    room = get_room(room_id)
    if not room:
        raise HTTPException(status_code=404, detail="Xona topilmadi")
    return room


@router.patch("/{room_id}", response_model=Room)
async def update_room(room_id: str, update: RoomUpdate):
    """Xonani yangilash (temp, humidity, status)"""
    room = get_room(room_id)
    if not room:
        raise HTTPException(status_code=404, detail="Xona topilmadi")
    
    if update.temp is not None:
        room.temp = update.temp
    if update.humidity is not None:
        room.humidity = update.humidity
    if update.status is not None:
        room.status = update.status
    
    return room


@router.get("/status/{status}", response_model=list[Room])
async def get_rooms_by_status(status: str):
    """Status bo'yicha xonalarni olish (xavfsiz, kuzatuvda, diqqat)"""
    valid_statuses = ["xavfsiz", "kuzatuvda", "diqqat"]
    if status not in valid_statuses:
        raise HTTPException(status_code=400, detail="Noto'g'ri status")
    
    return [r for r in rooms_db if r.status == status]
