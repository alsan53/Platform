# Eventlist Platform

The project is separated into a Next.js frontend and an Express API:

- `frontend/` runs on port `3003`.
- `backend/` runs on port `4300` and uses PostgreSQL through Drizzle ORM.

## Technology stack

### Frontend

- **Programming language:** TypeScript
- **UI library:** React `19.2`
- **Framework and runtime:** Next.js `16` with the App Router, running on Node.js
- **Styling:** Tailwind CSS `4`
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **UI primitives:** Radix UI

### Backend

- **Programming language:** TypeScript
- **Runtime environment:** Node.js (ES modules)
- **API framework:** Express `5`
- **Database:** PostgreSQL
- **Database access and schema management:** Drizzle ORM and Drizzle Kit
- **Development runner:** `tsx` with watch mode

### Development tools

- **Package manager:** npm
- **Type checking:** TypeScript (`tsc`)
- **Linting:** ESLint

#### Eventlist Platform source structure

```text
eventlist-platform/
├── frontend/
│   ├── public/                     # Static assets, including event images
│   └── src/
│       ├── app/                    # Next.js routes, layout, and global styles
│       │   ├── admin/              # Admin page for event management
│       │   └── api/                # Frontend API route handlers
│       ├── components/             # UI components
│       │   ├── admin/              # Admin panel and event form
│       │   └── ui/                 # Reusable UI primitives
│       ├── data/                   # Mock event data for API fallback
│       ├── hooks/                  # Shared React hooks
│       ├── lib/                    # Shared utilities and routing
│       ├── services/               # Frontend API clients
│       └── types/                  # Shared frontend data types
└── backend/
    └── src/
        ├── db/                     # PostgreSQL connection and Drizzle schema
        ├── middleware/             # Admin authentication
        ├── routes/                 # Event, admin, feedback, and health APIs
        └── index.ts                # Express application entry point
```

##### Setup

From `corporate-hub`, install dependencies for all projects:

```powershell
npm run install:all
```

Copy `backend/.env.example` to `backend/.env`, set `DATABASE_URL`, and replace
`ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` with two different, long random
values. Keep `backend/.env` private. Copy `frontend/.env.example` to
`frontend/.env.local` if the backend URL differs from `http://localhost:4300`.
Use an `ADMIN_PASSWORD` with at least 12 characters and an independent
`ADMIN_SESSION_SECRET` with at least 32 characters.

Apply the database schema from the backend directory:

```powershell
npm run db:push
```

Start Eventlist alone from `corporate-hub`:

```powershell
npm run dev:eventlist
```

The frontend is available at `http://localhost:3003`. Start all workspace
applications with `npm run dev`.

## Deploy to Netlify + Supabase

The included `netlify.toml` deploys `frontend/` using `@netlify/plugin-nextjs`.
All `/api/*` endpoints (`/api/events`, `/api/admin/session`, `/api/feedback`,
and `/api/health`) run directly as Next.js Route Handlers on Netlify Functions and
connect to Supabase PostgreSQL via `DATABASE_URL` (no separate Express host is
required).

1. Push the repository to GitHub (`main`) and connect it in **Netlify** (or deploy
   with the Netlify CLI). Netlify automatically uses `netlify.toml` (`base = "frontend"`).
2. In **Netlify → Site configuration → Environment variables**, set:
   - `DATABASE_URL`: your Supabase PostgreSQL connection string (Pooler or Direct).
   - `ADMIN_PASSWORD`: admin password (at least 12 characters).
   - `ADMIN_SESSION_SECRET`: random signing secret (at least 32 characters).
   - `NEXT_PUBLIC_APP_URL`: your public Netlify URL, e.g. `https://your-site.netlify.app`.
3. Push the schema to Supabase and optionally seed sample events from `frontend/`:

```powershell
npx --env-file=.env.local drizzle-kit push
npm run db:seed
```

4. Trigger a redeploy in Netlify after saving environment variables, then verify
   `https://your-site.netlify.app/api/health` returns `{"ok":true}`.

## Admin event management

Open `http://localhost:3003/admin` and sign in with `ADMIN_PASSWORD` to create,
edit, and delete events. Event changes are stored in PostgreSQL. The admin
session expires after eight hours; the API rejects write requests without a
valid session. Do not expose the admin service over plain HTTP in production.
