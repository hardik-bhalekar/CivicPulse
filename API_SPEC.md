# API Specification

## Auth
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/google`
- `GET /auth/me`

## Issues
- `POST /issues`
- `GET /issues/{id}`
- `GET /issues/nearby`
- `GET /issues`
- `PATCH /issues/{id}`

## Verification & Resolution
- `POST /issues/{id}/verify`
- `POST /issues/{id}/resolve`
- `POST /issues/{id}/close`

## Analytics & Prediction
- `GET /analytics/heatmap`
- `GET /analytics/departments`
- `GET /analytics/wards`
- `GET /predictions`
- `POST /predictions/run`
