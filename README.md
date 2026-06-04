# Event Management System (EMS)

Full-stack event management app: **Next.js** frontend, **NestJS** API, **PostgreSQL**.

## Reviewer quick start

1. Create database: `CREATE DATABASE ems;`
2. **Backend** (terminal 1):

```bash
cd backend
cp .env.example .env
npm install
npm run start:dev
```

3. **Frontend** (terminal 2):

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

4. Open http://localhost:3000 (API: http://localhost:3001, Swagger: http://localhost:3001/api/docs)

Default API key (header `x-api-key`): `dev-api-key` — set in `.env` / `.env.local`.

## Features

- Events CRUD with validation, delete confirmation, and error modal
- Categories CRUD (create, edit, delete with conflict rules)
- Event list: server-side **search**, **filter**, **sort**, **pagination**
- Recommendations: category (+50), date within 7 days (+30), same city/country (+20)
- Map view (Leaflet) with markers grouped per city
- Dark / light theme, responsive navigation

## Project structure

```
event-management-system/
├── frontend/     # Next.js App Router, MUI, TanStack Query
├── backend/      # NestJS, TypeORM, PostgreSQL
└── README.md
```

- [frontend/README.md](frontend/README.md) — UI layers, env, Leaflet SSR  
- [backend/README.md](backend/README.md) — modules, env, database  

## Prerequisites

- Node.js 20+
- PostgreSQL 14+

## API overview

| Method | Path | Description |
|--------|------|-------------|
| GET | `/categories` | List categories |
| POST | `/categories` | Create category |
| PATCH | `/categories/:id` | Update category |
| DELETE | `/categories/:id` | Delete (409 if events use it) |
| GET | `/geocoding/forward` | `?city=&country=` |
| GET | `/geocoding/reverse` | `?lat=&lng=` (API only; not used in UI) |
| GET | `/events` | Paginated list (`search`, `categoryId`, `sortBy`, `order`, `page`, `limit`) |
| GET | `/events/:id` | Event details |
| POST / PATCH / DELETE | `/events` | CRUD |
| GET | `/events/:id/recommendations` | Scored similar events |

## Design decisions

| Topic | Choice |
|-------|--------|
| Frontend structure | `app` routes, `widgets` for pages, `features` for actions, `shared` for API/UI/utils |
| State | TanStack Query; mutations invalidate related queries |
| Forms | React Hook Form + Zod (frontend), class-validator (backend) |
| Recommendations | SQL pre-filter candidates, then in-memory scoring (avoids full-table load) |
| Geocoding | Nominatim on create/update; form shows forward-geocode preview map |
| Auth | Demo API key only (`x-api-key`) — not user authentication |

## Database

Development uses TypeORM **`synchronize`** (schema from entities). No migrations are shipped; reset DB if upgrading from an old schema:

```sql
DROP DATABASE ems;
CREATE DATABASE ems;
```

Then restart the backend. Add categories and events via the UI or Swagger.

## Known limitations

- API key is a shared secret in the frontend env (demo only).
- Search uses `LIKE` — fine for small datasets, not optimized for large scale.
- Nominatim has usage limits; no caching or rate limiting in this demo.
- Map loads up to 500 events in one request.

## Scripts

| Location | Command | Description |
|----------|---------|-------------|
| backend | `npm run start:dev` | API with watch |
| frontend | `npm run dev` | Next.js dev |
