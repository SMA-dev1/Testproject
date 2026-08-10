from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import devices, rooms, recordings, events, automations
from websocket import websocket_router

app = FastAPI(
    title="Nexus Smart House API",
    description="Smart home monitoring system backend",
    version="1.0.0"
)

# CORS middleware - frontend bilan bog'lash uchun
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # Vite default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(devices.router, prefix="/api/devices", tags=["devices"])
app.include_router(rooms.router, prefix="/api/rooms", tags=["rooms"])
app.include_router(recordings.router, prefix="/api/recordings", tags=["recordings"])
app.include_router(events.router, prefix="/api/events", tags=["events"])
app.include_router(automations.router, prefix="/api/automations", tags=["automations"])
app.include_router(websocket_router, prefix="/api/ws", tags=["websocket"])


@app.get("/")
async def root():
    return {
        "message": "Nexus Smart House API",
        "version": "1.0.0",
        "status": "running"
    }


@app.get("/api/health")
async def health_check():
    return {"status": "healthy"}
