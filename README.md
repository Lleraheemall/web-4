# Full-Stack User Management App

TypeScript monorepo: React (Vite) frontend + Express API + Prisma + PostgreSQL.

## Structure

- `client/` — React UI with paginated user table, search, sort, CRUD modals
- `server/` — REST API at `/api/users`

## Prerequisites

- Node.js 20.19+
- PostgreSQL (local or Docker)

> **Prisma 7 note:** This project uses the Rust-free `prisma-client` generator with `@prisma/adapter-pg`. After `npm install`, run `npx prisma generate` (also runs automatically via `postinstall` / `npm run dev`).

## Quick start

### 1. Database (Docker)

```bash
docker run --name pg-users \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=user_management \
  -p 5432:5432 -d postgres:16-alpine
```

### 2. Backend

```bash
cd server
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

Server: http://localhost:3001

### 3. Frontend

```bash
cd client
npm install
npm run dev
```

App: http://localhost:5173 (proxies `/api` to the server)

## API

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| GET | `/api/users` | List users (pagination, search, sort, filters) |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

## Scripts

**Server:** `dev`, `build`, `db:migrate`, `db:seed`, `db:studio`

**Client:** `dev`, `build`, `preview`
