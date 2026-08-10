# Nexus Smart House Backend

FastAPI based backend for Nexus Smart House monitoring system.

## Features

- RESTful API for devices, rooms, recordings, events, and automations
- WebSocket support for real-time updates
- CORS enabled for frontend integration
- Pydantic models for data validation
- Mock database (in-memory)

## Project Structure

```
backend/
├── main.py              # FastAPI application entry point
├── models.py            # Pydantic models
├── database.py          # Mock database with sample data
├── websocket.py         # WebSocket handler for real-time updates
├── routers/             # API route handlers
│   ├── __init__.py
│   ├── devices.py       # Device endpoints
│   ├── rooms.py         # Room endpoints
│   ├── recordings.py    # Recording endpoints
│   ├── events.py        # Event endpoints
│   └── automations.py   # Automation endpoints
└── requirements.txt     # Python dependencies
```

## Installation

1. Create a virtual environment:
```bash
python -m venv venv
```

2. Activate the virtual environment:
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

## Running the Server

Start the development server:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

## API Documentation

Once the server is running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Endpoints

### Devices
- `GET /api/devices` - Get all devices
- `GET /api/devices/{device_id}` - Get device by ID
- `PATCH /api/devices/{device_id}` - Update device
- `GET /api/devices/kind/{kind}` - Get devices by kind
- `GET /api/devices/online/{status}` - Get devices by online status

### Rooms
- `GET /api/rooms` - Get all rooms
- `GET /api/rooms/{room_id}` - Get room by ID
- `PATCH /api/rooms/{room_id}` - Update room
- `GET /api/rooms/status/{status}` - Get rooms by status

### Recordings
- `GET /api/recordings` - Get all recordings
- `GET /api/recordings/{recording_id}` - Get recording by ID
- `GET /api/recordings/device/{device_name}` - Get recordings by device
- `GET /api/recordings/tag/{tag}` - Get recordings by tag

### Events
- `GET /api/events` - Get all events
- `GET /api/events/level/{level}` - Get events by level

### Automations
- `GET /api/automations` - Get all automations
- `GET /api/automations/{automation_id}` - Get automation by ID
- `PATCH /api/automations/{automation_id}` - Update automation
- `GET /api/automations/active/{status}` - Get automations by status

### WebSocket
- `WS /api/ws/updates` - Real-time updates endpoint

## Data Models

### Device
```json
{
  "id": "cam-01",
  "name": "Kirish eshigi",
  "place": "Hovli",
  "kind": "camera",
  "signal": 92,
  "battery": 78,
  "distance": 6,
  "online": true,
  "recording": true
}
```

### Room
```json
{
  "id": "r1",
  "name": "Kirish / Dahliz",
  "temp": 22,
  "humidity": 41,
  "device_ids": ["cam-01", "snr-01", "lck-01"],
  "status": "kuzatuvda"
}
```

### Recording
```json
{
  "id": "v1",
  "device": "Kirish eshigi",
  "title": "Eshik oldida odam",
  "time": "Bugun 02:04",
  "duration": "00:42",
  "size": "84 MB",
  "tag": "harakat"
}
```

### Event
```json
{
  "time": "02:04",
  "text": "Kirish eshigi: harakat aniqlandi",
  "level": "warn"
}
```

### Automation
```json
{
  "id": "a1",
  "name": "Tungi qo'riqlash",
  "when": "Har kuni 23:00 da",
  "then": "Barcha kameralar yozuvga o'tadi",
  "active": true
}
```

## WebSocket Usage

Connect to WebSocket for real-time updates:

```javascript
const ws = new WebSocket('ws://localhost:8000/api/ws/updates');

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log(data);
};

// Send device update
ws.send(JSON.stringify({
  type: 'device_update',
  device_id: 'cam-01',
  data: { online: true }
}));
```

## Frontend Integration

The backend is configured to accept requests from:
- `http://localhost:5173` (Vite default)
- `http://localhost:3000`

To add more origins, edit the CORS middleware in `main.py`.

## Development

The backend uses mock data stored in memory. For production:
1. Replace `database.py` with a real database (PostgreSQL, MongoDB, etc.)
2. Add authentication/authorization
3. Implement proper error handling
4. Add logging
5. Add rate limiting
