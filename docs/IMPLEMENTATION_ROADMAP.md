# Implementation Roadmap

## Sprint 1: Foundation
- **Objectives**: Initialize repository, setup Next.js, FastAPI, Supabase, and Authentication.
- **Files**: `frontend/package.json`, `backend/requirements.txt`, `backend/models/user.py`
- **Dependencies**: None
- **Acceptance Criteria**: Users can sign up, login, and access role-based dashboards.

## Sprint 2: Issue Reporting & Spatial Core
- **Objectives**: Implement map-based issue reporting, media uploads, and Spatial Agent integration.
- **Files**: `frontend/src/app/citizen/report/page.tsx`, `backend/api/issues.py`, `backend/agents/spatial_agent.py`
- **Dependencies**: Sprint 1 Auth, Google Maps API
- **Acceptance Criteria**: Citizens can drop a pin, upload a photo, and submit an issue.

## Sprint 3: Vision Agent & AI Classification
- **Objectives**: Integrate Gemini Vision to classify issue category, severity, and risk upon upload.
- **Files**: `backend/agents/vision_agent.py`, `backend/workers/celery.py`
- **Dependencies**: Sprint 2 Issue Reporting, Gemini API
- **Acceptance Criteria**: Uploaded issues are automatically categorized and scored by the Vision Agent.

## Sprint 4: Duplicate Detection & Priority Routing
- **Objectives**: Implement Vertex Embeddings for duplicate detection and the Priority & Routing Agents.
- **Files**: `backend/agents/priority_agent.py`, `backend/agents/routing_agent.py`, `backend/services/embedding_service.py`
- **Dependencies**: Sprint 3 AI Classification
- **Acceptance Criteria**: Duplicate issues are merged; new issues are automatically routed to correct departments.

## Sprint 5: Verification & Trust System
- **Objectives**: Build community verification (Wikipedia-style) and the Trust Agent to score citizen reliability.
- **Files**: `frontend/src/app/citizen/issues/page.tsx`, `backend/api/verification.py`, `backend/agents/trust_agent.py`
- **Dependencies**: Sprint 2 Issue Reporting
- **Acceptance Criteria**: Citizens can vote on issue validity; trust scores update accordingly.

## Sprint 6: Officer Mission Control
- **Objectives**: Build the Dark Mode Officer Dashboard (Palantir-inspired) with live city map and priority queues.
- **Files**: `frontend/src/app/officer/dashboard/page.tsx`, `frontend/src/components/maps/live_map.tsx`
- **Dependencies**: Sprint 4 Routing
- **Acceptance Criteria**: Officers can view assigned issues spatially and manage resolutions.

## Sprint 7: Resolution & Copilot
- **Objectives**: Implement resolution proofs and the Citizen Copilot using Gemini 2.5 Pro.
- **Files**: `backend/api/resolution.py`, `frontend/src/components/shared/copilot.tsx`
- **Dependencies**: Sprint 6 Officer Control
- **Acceptance Criteria**: Officers can close issues with proof; Citizens can chat with the Copilot to find issue status.

## Sprint 8: Prediction Center & Analytics
- **Objectives**: Build the flagship Prediction Center (SimCity style) forecasting infrastructure risks.
- **Files**: `frontend/src/app/admin/predictions/page.tsx`, `backend/agents/prediction_agent.py`
- **Dependencies**: Sprint 7 Resolution
- **Acceptance Criteria**: Admins view spatial risk overlays and future issue forecasts.
