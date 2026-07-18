# DeAIf Backend (FastAPI)

This is the backend API + WebSocket server for DeAIf.
No feature logic is implemented yet — this is Phase 0 scaffolding only.

## Folder Purpose Guide

| Folder | Purpose |
|---|---|
| `app/api/` | REST route definitions (HTTP endpoints) — e.g. auth, transcripts, admin |
| `app/websocket/` | Real-time WebSocket connection handling — used for the live sign-stream |
| `app/ml/` | ML inference logic only. Loads a **trained** model and runs predictions. Does NOT contain training code. |
| `app/models/` | Database table definitions (SQLAlchemy models) |
| `app/schemas/` | Request/response data validation (Pydantic schemas) |
| `app/services/` | Business logic layer — route handlers should call services, not contain logic directly |
| `app/core/` | App configuration, settings, security helpers |
| `tests/` | Backend unit/integration tests |

## Running locally

```bash
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Visit `http://localhost:8000/docs` for the auto-generated interactive API
documentation (provided free by FastAPI).

## Running tests

```bash
pytest
```
