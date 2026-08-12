@echo off
echo Starting Nexus Smart House Backend and Frontend...
echo.

echo Starting Backend on port 8000...
start "Backend" cmd /k "cd backend && python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000"

echo Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo Starting Frontend on port 5173...
start "Frontend" cmd /k "cd frontend && npm.cmd run dev"

echo.
echo Both servers are starting!
echo Backend: http://localhost:8000
echo Frontend: http://localhost:5173
echo API Docs: http://localhost:8000/docs
echo.
pause
