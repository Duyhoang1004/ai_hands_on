# AI Thực Chiến Team — Profile Website

Website giới thiệu tổng quan đội ngũ (`PM`, `BA`, `FE`, `BE`) và hồ sơ chi tiết từng thành viên, được xây dựng theo quy trình `open-sdlc-skills` và đồng bộ tiến độ trên [GitHub Project #2](https://github.com/users/Duyhoang1004/projects/2).

## Tech Stack
- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4
- **Validation & Contracts:** Zod
- **Testing:** Vitest + React Testing Library

## Endpoints
- `GET /api/members` (hỗ trợ `?role=All|PM|BA|FE|BE`)
- `GET /api/members/:id` (trả `200` hoặc `404`)

## Local Development
```bash
npm install
npm run dev
```

## Verification
```bash
npm run typecheck
npm test
npm run build
```
