# Technical Design: Team Introduction Website MVP (Frontend & Backend Split)

**Date:** 2026-11-30  
**Status:** Accepted  
**Target Project:** https://github.com/users/Duyhoang1004/projects/2  

## 1. Architecture & Stack Choice
- **Backend (`backend/`):** **Node.js + Express 5 + TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`) + Zod** on port `4000`.
  - Serves `GET /health`, `GET /api/members` (optional `?role=All|PM|BA|FE|BE`), and `GET /api/members/:id` (`200` / `404`).
  - Tested with **Vitest + Supertest**.
- **Frontend (`frontend/`):** **Next.js 15 (App Router) + React 19 + TypeScript (`strict: true`) + Tailwind CSS v4 + Zod** on port `3000`.
  - Proxies `/api/*` requests to `BACKEND_URL` (`http://backend:4000` in Docker, `http://localhost:4000` locally) via `next.config.ts` rewrites.
  - Tested with **Vitest + React Testing Library**.
- **Containerization:** Separate `backend/Dockerfile` and `frontend/Dockerfile` orchestrated by root `docker-compose.yml`.
