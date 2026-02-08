# Task Manager

Task management app with role-based access. Built with NestJS + Angular in an NX monorepo.

**Repo:** `ielias-74db57a4-06e7-4a5e-b257-2e5c62d17af0`

## Setup

```bash
npm install
npm run api:seed
npm run api:serve
# in another terminal
npm run dashboard:serve
```

API: http://localhost:3333  
Dashboard: http://localhost:4200

**Demo login:** owner@acme.com / password123

You'll also have admin@acme.com, viewer@acme.com, admin@engineering.acme.com - same password.

## Project layout

- `apps/api` - NestJS backend, TypeORM + SQLite
- `apps/dashboard` - Angular + Tailwind
- `libs/data` - shared types/dtos
- `libs/auth` - rbac helpers, decorators, guards

## Running into issues?

If the dashboard won't start (ESM/require errors), you probably need Node 20.19+. Angular 18 works on 20.11 but the tooling can be picky. Try:

```bash
nvm use 22   # or nvm install 22 if you don't have it
```

## What's included

**Backend:** JWT auth, tasks CRUD, org-scoped visibility (2-level hierarchy), audit log for owner/admin. Roles: owner, admin, viewer. Viewers can only read.

**Frontend:** Login, task list with filters (category, status), drag-drop between columns, create/edit/delete. Audit log page if you're owner or admin.

## Config

- `PORT` - API port (default 3333)
- `JWT_SECRET` - set in prod
- API URL in dashboard is hardcoded in auth.service and task.service - should move to env at some point

## Notes / tradeoffs

- No refresh tokens, just access token (7 day expiry)
- CORS is open for dev
- Org hierarchy is root + children only, no deeper nesting
- Any admin/owner in the org can edit any task (no per-task ownership)
- No tests
