# ARCHITECTURE.md — Live Data & API Contract
> Updated by Person A during Offline Ideation (Hour 4) so all AI agents share exact schemas.

## 1. Core API Endpoints
- GET /api/health -> Returns { status: "ok", readiness: {...} }
- POST /api/process -> Request: { input: string } | Response: ApiResponse<ResultType>

## 2. Database Tables (Supabase + RLS Enabled)
- Define exact column names and types here before writing queries.
