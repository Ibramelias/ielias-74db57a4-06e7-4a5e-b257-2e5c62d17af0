# Task Manager

Task management stuff with RBAC. NestJS + Angular in an NX monorepo.

**Repo:** `ielias-74db57a4-06e7-4a5e-b257-2e5c62d17af0`

## Setup

```bash
npm install
npm run api:seed
npm run api:serve
# other terminal
npm run dashboard:serve
```

API: http://localhost:3333  
Dashboard: http://localhost:4200

**Login:** owner@acme.com / password123

Also: admin@acme.com, viewer@acme.com, admin@engineering.acme.com (same pw)

## Layout

- `apps/api` - NestJS, TypeORM + SQLite
- `apps/dashboard` - Angular + Tailwind
- `libs/data` - shared types/dtos
- `libs/auth` - rbac, decorators, guards

## Troubleshooting

Dashboard won't start (ESM/require stuff)? Try Node 20.19+. Angular 18 technically works on 20.11 but tooling can be finicky:

```bash
nvm use 22   # or nvm install 22
```

## Features

**Backend:** JWT auth, tasks CRUD, org-scoped visibility (2-level hierarchy), audit log for owner/admin. Roles: owner, admin, viewer. Viewers are read-only.

**Frontend:** Login, task list with filters, drag-drop columns, create/edit/delete. Audit log page for owner/admin.

## Config

- `PORT` - API port (3333 default)
- `JWT_SECRET` - set in prod
- API URL in dashboard is hardcoded - should move to env

## Caveats

- No refresh tokens, just access token (7 day)
- CORS open for dev
- Org hierarchy is flat - root + children only
- Any admin/owner can edit any task in their org

## Tests

```bash
npm run test           # api + auth lib
npm run test:api       # api only
npm run test:auth      # auth lib only
npm run test:dashboard # Angular (Karma)
```
