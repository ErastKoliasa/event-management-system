# EMS Frontend

Next.js 15 (App Router), MUI 6, TanStack Query, React Hook Form + Zod.

## Structure

```
src/
├── app/           # Routes and layout
├── widgets/       # Page compositions (events table, map, forms)
├── features/      # User actions (create/edit/delete event handlers)
└── shared/
    ├── api/       # Axios clients
    ├── hooks/     # TanStack Query
    ├── ui/        # Atoms → molecules → organisms
    ├── lib/       # Leaflet helpers
    └── validation/
```

## Environment

Copy `.env.example` to `.env.local`:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_API_URL` | Backend URL |
| `NEXT_PUBLIC_API_KEY` | Sent as `x-api-key` (demo only) |

## Leaflet / SSR

Leaflet needs the browser. Map-related UI uses `next/dynamic` with `ssr: false`:

- `/map` — `EventsMapWidget`
- Event form — `LocationPreview` via `LocationPreviewDynamic.tsx`

Shared setup: `src/shared/lib/leaflet.ts`.

## Scripts

```bash
npm run dev
npm run build
```
