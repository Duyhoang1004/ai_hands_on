# AI Thực Chiến Team — Profile Website (Frontend + Backend)

Website giới thiệu tổng quan đội ngũ (`PM`, `BA`, `FE`, `BE`) và hồ sơ chi tiết từng thành viên, tách biệt rõ 2 service **Frontend** và **Backend**, đồng bộ tiến độ trên [GitHub Project #2](https://github.com/users/Duyhoang1004/projects/2).

## Cấu trúc thư mục
```
ai_hands_on/
├── backend/                 # Express + TypeScript + Zod REST API (port 4000)
│   ├── src/
│   │   ├── data/            # Seed data 4 thành viên (PM, BA, FE, BE)
│   │   ├── app.ts           # Routes: /health, /api/members, /api/members/:id
│   │   └── __tests__/       # Vitest + Supertest API contract tests
│   └── Dockerfile
├── frontend/                # Next.js 15 + React 19 + Tailwind CSS v4 (port 3000)
│   ├── src/
│   │   ├── app/             # App Router pages
│   │   ├── components/      # Hero, RoleFilter, MemberCard, DetailModal, Skeleton, Error
│   │   └── lib/             # Zod API response schemas
│   └── Dockerfile
├── docs/architecture/       # Tài liệu kiến trúc & API contract
└── docker-compose.yml       # Chạy cả backend & frontend bằng 1 lệnh
```

## Chạy bằng Docker Compose
```bash
docker compose up -d --build
```
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:4000/api/members

## Chạy Local Development
```bash
# Terminal 1 - Backend
cd backend && npm install && npm run dev

# Terminal 2 - Frontend
cd frontend && npm install && npm run dev
```
