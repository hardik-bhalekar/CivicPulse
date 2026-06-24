# Local Setup

## Prerequisites
- Node.js 20+
- Python 3.12+
- Redis (for Celery)
- Supabase CLI

## Frontend
```bash
cd frontend
npm install
npm run dev
```

## Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```
