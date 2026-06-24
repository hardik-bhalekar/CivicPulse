# Local Setup

## Prerequisites
- Node.js 20+
- Python 3.11+
- Docker & Docker Compose (for PostgreSQL and Redis)

## Environment Configuration
```bash
cp .env.example .env
# Edit .env with your credentials
```

## Infrastructure (Docker)
```bash
docker-compose up -d
```
This starts PostgreSQL (port 5432) and Redis (port 6379).

## Backend
```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API docs available at: http://localhost:8000/docs

## Frontend
```bash
cd frontend
npm install
npm run dev
```

App available at: http://localhost:3000

## Database Migrations
```bash
cd backend
alembic revision --autogenerate -m "initial"
alembic upgrade head
```

## Seed Demo Data
```bash
cd backend
python scripts/seed_judge_data.py
```

## API Keys (Optional)
The following API keys enable AI features. Without them, the system uses mock mode:
- `GEMINI_API_KEY` — Google Gemini for vision analysis, predictions, copilot
- `GOOGLE_MAPS_API_KEY` — Reverse geocoding for spatial agent
