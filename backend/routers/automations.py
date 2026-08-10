from fastapi import APIRouter, HTTPException
from models import Automation, AutomationUpdate
from database import automations_db, get_automation

router = APIRouter()


@router.get("/", response_model=list[Automation])
async def get_automations():
    """Barcha avtomatizatsiyalarni olish"""
    return automations_db


@router.get("/{automation_id}", response_model=Automation)
async def get_automation_by_id(automation_id: str):
    """ID bo'yicha avtomatizatsiyani olish"""
    automation = get_automation(automation_id)
    if not automation:
        raise HTTPException(status_code=404, detail="Avtomatizatsiya topilmadi")
    return automation


@router.patch("/{automation_id}", response_model=Automation)
async def update_automation(automation_id: str, update: AutomationUpdate):
    """Avtomatizatsiyani yoqish/o'chirish"""
    automation = get_automation(automation_id)
    if not automation:
        raise HTTPException(status_code=404, detail="Avtomatizatsiya topilmadi")
    
    automation.active = update.active
    return automation


@router.get("/active/{status}", response_model=list[Automation])
async def get_automations_by_status(status: bool):
    """Active/inactive avtomatizatsiyalarni olish"""
    return [a for a in automations_db if a.active == status]
