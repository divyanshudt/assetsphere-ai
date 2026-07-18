# AssetSphere AI

AssetSphere AI is a production-style multi-tenant SaaS platform scaffold for asset management, rentals, AI insights, and tenant-aware authentication.

## Features

- Multi-tenant API foundation
- JWT-based auth and tenant enforcement
- MongoDB-backed user persistence
- React web and admin apps
- Docker Compose for local MongoDB/Redis services
- Vitest API tests

## Tech Stack

- Node.js 20+
- pnpm
- TypeScript
- Express
- React + Vite
- MongoDB
- Redis
- Docker Compose

## Prerequisites

- Node.js 20 or newer
- pnpm 9 or newer
- Docker Desktop (recommended) or a local MongoDB/Redis instance

## Installation

```bash
pnpm install
```

## Run locally

### 1) Start infrastructure services

```bash
pnpm docker:dev
```

This starts:
- MongoDB on port 27018
- Redis on port 6380
- API dev container on port 5001

### 2) Start all app servers

```bash
pnpm run dev:local
```

This runs:
- API: http://localhost:5000
- Web app: http://localhost:5173
- Admin app: http://localhost:5174

## Environment variables

Copy the example environment file and update it with your real values:

```bash
cp .env.example .env
```

Key variables:
- `MONGODB_URI`
- `MONGODB_VECTOR_URI`
- `REDIS_URI`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
- `ALLOWED_ORIGINS`
- `GEMINI_API_KEY`
- `OPENAI_API_KEY`
- `ANTHROPIC_API_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`

## Tests

```bash
pnpm --filter @assetsphere/api test
```

## Build

```bash
pnpm build
```

## Docker Compose

Useful commands:

```bash
pnpm docker:dev
pnpm docker:dev:down
```

## Notes

- The current app uses demo/default tenant data in the API routes and should be replaced with real tenant and business data for production.
- Tenant enforcement is currently applied to protected endpoints and validated by JWT tenant claims and request tenant headers.
