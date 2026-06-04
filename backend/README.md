# EMS Backend

NestJS REST API with TypeORM and PostgreSQL.

## Structure

```
src/
├── main.ts
├── common/           # Guards, filters, geocoding, middleware
├── database/         # TypeORM config (no migrations)
└── modules/
    ├── categories/
    ├── events/
    └── recommendations/
```

Layering: **controller → service → repository**.

## Environment

Copy `.env.example` to `.env`:

| Variable | Description |
|----------|-------------|
| `PORT` | Default `3001` |
| `API_KEY` | Value for `x-api-key` header |
| `DB_*` | PostgreSQL connection |
| `CORS_ORIGIN` | Frontend origin (e.g. `http://localhost:3000`) |
| `NODE_ENV` | `production` disables `synchronize` |

## Development

```bash
npm install
npm run start:dev
```

Swagger: http://localhost:3001/api/docs

Schema is auto-created in non-production via `synchronize`. Create categories and events via the UI or Swagger.

## Recommendations

`GET /events/:id/recommendations` scores candidates by:

- Same category: +50  
- Date within 7 days: +30  
- Same city and country: +20  

Candidates are filtered in SQL before scoring.
