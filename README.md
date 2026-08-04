# E-Commerce Platform

Scaffold for the platform described in the Functional Specification Document v2.0.

| Layer | Stack |
|---|---|
| Frontend | Next.js 16 (App Router, TypeScript, Tailwind CSS v4), TanStack Query, Stripe.js / Elements |
| Backend | NestJS 11 monolith, Clean Architecture per bounded context |
| ORM / DB | Prisma 7 (`prisma-client` generator + `@prisma/adapter-pg`) on PostgreSQL 17 |
| Cache / Sessions | Redis 7 (ioredis) |
| Payments | Stripe (test mode), Stripe CLI for webhook forwarding |
| Testing | Jest — unit (domain/application), integration (infrastructure), e2e (presentation) |

```
.
├── docker-compose.yml     postgres, redis, adminer
├── backend/               NestJS API  → http://localhost:3001/api
└── frontend/              Next.js app → http://localhost:3000
```

## Prerequisites

Node.js 20.19+ (built with 24.18), Docker Desktop, and a free Stripe test account.

## First-time setup

```bash
# 1. Infrastructure
docker compose up -d

# 2. Backend
cd backend
cp .env.example .env          # fill in STRIPE_SECRET_KEY / STRIPE_WEBHOOK_SECRET
npm install
npx prisma generate
npm run db:migrate            # prisma migrate dev
npm run db:seed               # sample catalog + test users
npm run start:dev             # http://localhost:3001/api  (Swagger: /api/docs)

# 3. Frontend (new terminal)
cd frontend
cp .env.example .env.local    # fill in NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
npm install
npm run dev                   # http://localhost:3000

# 4. Stripe webhooks (new terminal, once the Payment module exists)
stripe listen --forward-to localhost:3001/api/payments/webhook
```

Seeded accounts: `admin@example.com` and `customer@example.com`, password `Password123!`.
Coupon `WELCOME10` gives 10% off orders over $20.

## Backend layout

Each bounded context in `backend/src/modules/` is layered so dependencies only point inward:

```
modules/<context>/
  domain/              entities, value objects, domain errors — no framework imports
  application/
    ports/             interfaces the outer layers implement (IOrderRepository, IPaymentGateway…)
    use-cases/         application business rules
  infrastructure/      adapters: Prisma repositories, Redis clients, Stripe SDK wrapper
  presentation/        controllers, DTOs, guards
```

Contexts: `auth`, `user`, `catalog`, `inventory`, `cart`, `pricing`, `order`, `payment`,
`review`, `admin`, `vendor` (optional). Cross-module calls go through application-layer
ports or in-process `EventEmitter2` domain events — never by importing another module's
internals. `npm run arch:check` (dependency-cruiser) enforces this in CI.

Shared plumbing lives in `backend/src/shared/`: `PrismaService`, `RedisService`, and
framework-free domain primitives such as `Money`.

## Common commands

| Location | Command | Purpose |
|---|---|---|
| root | `docker compose up -d` / `down` | Start/stop Postgres, Redis, Adminer (Adminer on :8080) |
| backend | `npm run start:dev` | API in watch mode |
| backend | `npm test` / `npm run test:cov` | Unit tests (domain + application) |
| backend | `npm run test:e2e` | E2E tests — requires Docker services running |
| backend | `npm run arch:check` | Clean Architecture dependency rules |
| backend | `npm run db:migrate` / `db:seed` / `db:reset` / `db:studio` | Prisma workflows |
| frontend | `npm run dev` / `build` / `lint` | Next.js |

## Notes on this scaffold

- `prisma/schema.prisma` models all contexts (users, catalog, inventory, carts, coupons,
  orders, payment ledger, `processed_stripe_events` for webhook idempotency, reviews,
  audit log). Migration `init` is applied.
- Module folders are created and registered in `AppModule`, but contain no use cases yet —
  feature implementation is the next step.
- `moduleFormat = "cjs"` is set on the Prisma generator because NestJS runs as CommonJS;
  the default ESM output cannot be loaded from `dist/`.
- Storefront routes (`/products`, `/products/[slug]`, `/cart`, `/checkout`, `/account`,
  `/admin`) render placeholders until the matching API endpoints exist.
- Jest coverage thresholds (domain ~100%, application ≥90% per FSD §8.4) are not yet
  enforced — add them to `jest.config` once real modules land, otherwise the empty
  scaffold fails the gate.
