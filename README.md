# Family Income Dashboard — Backend

NestJS REST API for tracking family income across multiple sources and members.

## Quick Start

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Edit .env with your Supabase/PostgreSQL credentials

# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Seed development data
npx prisma db seed

# Start dev server
npm run start:dev
```

The API runs at `http://localhost:3001/api`.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string (pooled) |
| `DIRECT_URL` | PostgreSQL direct connection (for migrations) |
| `PORT` | Server port (default: 3001) |
| `NODE_ENV` | Environment (development/production) |

## API Endpoints

All routes are prefixed with `/api/v1/`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/income-sources` | List all income sources |
| POST | `/api/v1/income-sources` | Create income source |
| PATCH | `/api/v1/income-sources/:id` | Update income source |
| DELETE | `/api/v1/income-sources/:id` | Delete income source |
| GET | `/api/v1/income-entries?startMonth=YYYY-MM&endMonth=YYYY-MM` | List entries for period |
| POST | `/api/v1/income-entries` | Create income entry |
| PATCH | `/api/v1/income-entries/:id` | Update income entry |
| DELETE | `/api/v1/income-entries/:id` | Delete income entry |
| GET | `/api/v1/dashboard?startMonth=YYYY-MM&endMonth=YYYY-MM` | Aggregated dashboard data |

See [docs/api.md](docs/api.md) for full API reference with request/response examples.

## Project Structure

```
src/
  income-sources/     # CRUD for income sources
    dto/              # CreateIncomeSourceDto, UpdateIncomeSourceDto
    income-sources.controller.ts
    income-sources.service.ts
    income-sources.module.ts
  income-entries/     # CRUD for income entries
    dto/              # CreateIncomeEntryDto, UpdateIncomeEntryDto, QueryIncomeEntriesDto
    income-entries.controller.ts
    income-entries.service.ts
    income-entries.module.ts
  dashboard/          # Aggregation endpoint
    dto/              # QueryDashboardDto
    dashboard.controller.ts
    dashboard.service.ts
    dashboard.module.ts
  prisma/             # PrismaService (global module)
  common/             # Filters, shared utilities
  config/             # App and database configuration
prisma/
  schema.prisma       # Database schema (5 models)
  seed.ts             # Development seed data
  migrations/         # SQL migrations
```

## Database Schema

Five models: `Household`, `User`, `HouseholdMember`, `IncomeSource`, `IncomeEntry`.

- Amounts stored in kopiykas (1/100 UAH)
- Unique constraint on `(sourceId, month)` — one entry per source per month
- Cascade deletes: deleting a source removes its entries

## Development

```bash
# Build
npm run build

# Run unit tests
npm test

# Run e2e tests (requires database)
npm run test:e2e

# Prisma Studio (visual DB browser)
npx prisma studio
```

## Tech Stack

- **NestJS 10** — REST framework
- **Prisma 6** — ORM + migrations
- **PostgreSQL** — Database (Supabase)
- **class-validator** — DTO validation
- **Jest + Supertest** — Testing
