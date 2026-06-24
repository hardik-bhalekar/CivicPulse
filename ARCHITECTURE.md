# Architecture

CivicPulse is built with a decoupled architecture focused on urban intelligence.

## Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: ShadCN UI (avoid generic dashboard layouts)
- **Data Fetching**: React Query
- **State Management**: Zustand
- **Map Engine**: Leaflet Maps
- **Animations**: Framer Motion

## Backend
- **Framework**: FastAPI
- **Language**: Python 3.12
- **ORM**: SQLAlchemy
- **Migrations**: Alembic
- **Validation**: Pydantic
- **Task Queue**: Celery
- **Cache/Broker**: Redis

## Database & Storage
- **Database**: Supabase PostgreSQL
- **Storage**: Supabase Storage
  - Buckets: `issue-media`, `resolution-proofs`, `user-avatars`

## AI Layer
- **Reasoning/Summaries**: Gemini 2.5 Pro
- **Vision (Damage/Severity)**: Gemini Vision
- **Embeddings (Duplicate Detection)**: Vertex Embeddings

## Key Agent Design
- **Vision Agent**: Analyzes images for category, severity, and risk.
- **Spatial Agent**: Reverse geocoding for ward, zone, district.
- **Trust Agent**: Calculates user trust scores based on successful verifications.
- **Priority Agent**: Computes priority score from severity, population, trust score, and risk.
- **Routing Agent**: Routes issues to specific departments.
- **Prediction Agent**: Forecasts future infrastructure risks.
