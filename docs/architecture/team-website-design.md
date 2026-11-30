# Technical Design: Team Introduction Website MVP

**Date:** 2026-11-30  
**Status:** Accepted  
**Source SRS:** [team-website-srs.md](../product/team-website-srs.md)  
**Target Project:** https://github.com/users/Duyhoang1004/projects/2  

## 1. Architecture & Stack Choice
Per `open-sdlc-skills/architect/design.md`:
- **Frontend & BFF API:** **Next.js (App Router) + React 19 + TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`) + Tailwind CSS v4**
  - Single-language TypeScript stack sharing strict types and **Zod** schemas between Backend Route Handlers (`/api/members`, `/api/members/[id]`) and Frontend UI components.
- **Validation:** **Zod** at every API and data boundary (no unvalidated JSON casts).
- **Testing:** **Vitest** + **React Testing Library** for API contract tests, schema validation tests, and UI component/interaction tests.

## 2. Component Layout
```
src/
├── app/
│   ├── api/
│   │   └── members/
│   │       ├── route.ts          # GET /api/members (with optional ?role=PM|BA|FE|BE)
│   │       └── [id]/route.ts     # GET /api/members/:id (200 or 404)
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                  # Main Team Website page
├── components/
│   ├── HeroSection.tsx           # US-01: Team name, slogan, bio, CTA
│   ├── RoleFilter.tsx            # US-03: Filter All / PM / BA / FE / BE
│   ├── MemberCard.tsx            # US-03: Avatar, name, role, bio, skill tags
│   ├── MemberDetailModal.tsx     # US-04: Experience, featured projects, contact links
│   ├── MembersSkeleton.tsx       # US-05: Loading skeleton state
│   └── ErrorFallback.tsx         # US-05: Friendly error state + retry button
├── data/
│   └── team-members-seed.json    # Seed data for Team + 4 roles (PM, BA, FE, BE)
└── lib/
    ├── schemas.ts                # Zod schemas & inferred TypeScript types
    └── members-service.ts        # Data loading, role filtering, lookup by ID
```

## 3. API Contracts
- `GET /api/members`
  - Query: `?role=All|PM|BA|FE|BE` (optional)
  - Response `200`: `{ team: TeamInfo, members: Member[] }`
- `GET /api/members/:id`
  - Response `200`: `{ member: Member }`
  - Response `404`: `{ error: "Member not found" }`

## 4. Test Strategy (TDD)
1. **Contract & Service Tests (`src/lib/__tests__/members-service.test.ts`):**
   - Seed data validates against `TeamDataSchema` (4 roles: `PM`, `BA`, `FE`, `BE`, email `nguyenduyhoang100406@gmail.com`).
   - `GET /api/members` returns 4 members and supports role filtering.
   - `GET /api/members/:id` returns member detail or `404` for unknown ID.
2. **UI Component Tests (`src/components/__tests__/TeamWebsite.test.tsx`):**
   - US-01: Hero renders team name, slogan, and CTA.
   - US-03: Renders 4 member cards and filters by `PM`, `BA`, `FE`, `BE`, `All`.
   - US-04: Clicking "Xem chi tiết" fetches/opens Member Detail with experience, featured project, and `mailto:nguyenduyhoang100406@gmail.com`.
   - US-05: Renders loading skeleton while fetching and error fallback with retry button on API failure.
