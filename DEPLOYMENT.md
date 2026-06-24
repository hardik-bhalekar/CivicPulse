# Deployment

## Architecture Overview

CivicPulse is deployed as a decoupled system with three service tiers:

```
[Frontend: Vercel]  →  [Backend: Cloud Run]  →  [Database: Supabase PostgreSQL]
                                              →  [Cache: Redis (Memorystore)]
                                              →  [Workers: Celery (Cloud Run Jobs)]
```

## Frontend Deployment (Vercel)

1. Connect the repository to Vercel
2. Set the root directory to `frontend/`
3. Framework preset: **Next.js**
4. Environment variables:
   ```
   NEXT_PUBLIC_API_URL=https://api.civicpulse.example.com
   ```
5. Deploy on push to `main`

## Backend Deployment (Google Cloud Run)

### Build Container
```bash
cd backend
docker build -t civicpulse-api .
```

### Deploy
```bash
gcloud run deploy civicpulse-api \
  --image civicpulse-api \
  --platform managed \
  --region asia-south1 \
  --set-env-vars DATABASE_URL=$DATABASE_URL,REDIS_URL=$REDIS_URL,SECRET_KEY=$SECRET_KEY
```

### Required Environment Variables
| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `REDIS_URL` | Redis connection string |
| `SECRET_KEY` | JWT signing secret (must be strong, random) |
| `GEMINI_API_KEY` | Google Gemini API key |
| `GOOGLE_MAPS_API_KEY` | Google Maps API key |

## Database (Supabase)

1. Create a Supabase project
2. Run `supabase/setup.sql` against the database
3. Enable Row Level Security policies
4. Update `DATABASE_URL` in backend environment

## Celery Workers

Deploy as a separate Cloud Run service or Cloud Run Job:
```bash
celery -A app.workers.celery_app worker --loglevel=info
```

## CI/CD

GitHub Actions workflows handle:
- Lint checks on PR
- Build validation
- Automated deployment on merge to `main`

## Monitoring

- **Backend**: FastAPI `/docs` for OpenAPI, Cloud Run metrics
- **Frontend**: Vercel Analytics
- **Database**: Supabase Dashboard
