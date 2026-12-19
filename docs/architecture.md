# SafeDescent prototype architecture

## Data flow

1. ESP32 firmware reads available physical sensors and packages telemetry.
2. The wearable sends telemetry to the FastAPI backend over the local Wi-Fi network.
3. The backend validates and stores the latest in-memory telemetry for the prototype.
4. The React dashboard polls the backend and displays the latest worker state.
5. Backend safety logic can later emit structured events to n8n.
6. n8n can orchestrate supervisor notifications and call ElevenLabs for voice generation.

## Prototype boundaries

- Hardware readings and simulated readings must be visually distinguishable.
- The current backend stores only the latest telemetry in memory; restarting it clears the data.
- The current dashboard uses HTTP polling, not WebSockets.
- Keep immediate device alarms local. Do not make local warnings depend on n8n or cloud connectivity.
- Treat sensor thresholds as demo configuration until validated by qualified safety professionals and appropriate calibrated instruments.

## Local development ports

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8000`
- API documentation: `http://localhost:8000/docs`
