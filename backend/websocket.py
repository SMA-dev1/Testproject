from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from typing import List
import json
import asyncio

websocket_router = APIRouter()


class ConnectionManager:
    """WebSocket connection manager for real-time updates"""
    
    def __init__(self):
        self.active_connections: List[WebSocket] = []
    
    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)
    
    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)
    
    async def send_personal_message(self, message: str, websocket: WebSocket):
        await websocket.send_text(message)
    
    async def broadcast(self, message: dict):
        """Barcha ulangan clientlarga xabar yuborish"""
        if self.active_connections:
            message_str = json.dumps(message)
            for connection in self.active_connections:
                try:
                    await connection.send_text(message_str)
                except:
                    # Agar connection yopilgan bo'lsa, o'chirib tashlash
                    self.active_connections.remove(connection)


manager = ConnectionManager()


@websocket_router.websocket("/updates")
async def websocket_endpoint(websocket: WebSocket):
    """Real-time yangilanishlar uchun WebSocket endpoint"""
    await manager.connect(websocket)
    try:
        # Clientga boshlang'ich ma'lumotlarni yuborish
        from database import devices_db, rooms_db, events_db
        await websocket.send_json({
            "type": "init",
            "devices": [d.model_dump() for d in devices_db],
            "rooms": [r.model_dump() for r in rooms_db],
            "events": [e.model_dump() for e in events_db]
        })
        
        # Clientdan xabarlarni qabul qilish
        while True:
            data = await websocket.receive_text()
            # Clientdan kelgan ma'lumotlarni qayta ishlash
            message = json.loads(data)
            
            # Masalan: device status yangilanganda barchaga broadcast qilish
            if message.get("type") == "device_update":
                await manager.broadcast({
                    "type": "device_update",
                    "device_id": message.get("device_id"),
                    "data": message.get("data")
                })
            
            elif message.get("type") == "automation_toggle":
                await manager.broadcast({
                    "type": "automation_toggle",
                    "automation_id": message.get("automation_id"),
                    "active": message.get("active")
                })
            
            elif message.get("type") == "new_event":
                await manager.broadcast({
                    "type": "new_event",
                    "event": message.get("event")
                })
    
    except WebSocketDisconnect:
        manager.disconnect(websocket)
        print("Client disconnected")


@websocket_router.get("/connections")
async def get_connections_count():
    """Hozirgi ulangan clientlar soni"""
    return {"count": len(manager.active_connections)}


# Helper function - boshqa routerlardan chaqirish uchun
async def broadcast_device_update(device_id: str, data: dict):
    """Qurilma yangilanishini barcha clientlarga yuborish"""
    await manager.broadcast({
        "type": "device_update",
        "device_id": device_id,
        "data": data
    })


async def broadcast_new_event(event: dict):
    """Yangi hodisani barcha clientlarga yuborish"""
    await manager.broadcast({
        "type": "new_event",
        "event": event
    })
