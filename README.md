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

## Deploy the frontend to Netlify

Connect the repository root (`eventlist-platform`) to Netlify. The included
`netlify.toml` sets the frontend as the base directory and builds the Next.js
application; Netlify detects Next.js and applies its adapter automatically.

The Express API is a separate service and is not deployed by this configuration.
Deploy `backend/` to a Node.js host with PostgreSQL, then set these environment
variables in the Netlify site settings:

- `EVENTLIST_BACKEND_URL`: public backend origin, for example
  `https://api.example.com` (do not append `/api`; Next.js proxies `/api/*`).
- `NEXT_PUBLIC_APP_URL`: the public Netlify site URL, including `https://`.

Configure `DATABASE_URL`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` on the
backend host, apply the database schema with `npm run db:push` from `backend/`,
and redeploy the Netlify site after setting its environment variables. The API
health endpoint should then be available at `/api/health` on the Netlify site.

## Admin event management

Open `http://localhost:3003/admin` and sign in with `ADMIN_PASSWORD` to create,
edit, and delete events. Event changes are stored in PostgreSQL. The admin
session expires after eight hours; the API rejects write requests without a
valid session. Do not expose the admin service over plain HTTP in production.
