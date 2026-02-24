# Family Income Dashboard — API Reference

Base URL: `http://localhost:3001/api`

All endpoints are prefixed with `/api/v1/`. The API uses JSON for request and response bodies.

## Conventions

- **Amounts** are in kopiykas (1/100 UAH). Example: `8000000` = 80,000.00 UAH
- **Months** use `YYYY-MM` format. Example: `"2026-01"`
- **Colors** use hex format. Example: `"#4f46e5"`
- **IDs** are strings (UUIDs for new records, seed data uses readable IDs like `src-1`)
- Unknown properties in request bodies are rejected (HTTP 400)

## Error Format

All errors return:

```json
{
  "statusCode": 400,
  "message": ["error description"],
  "error": "Bad Request"
}
```

---

## Income Sources

### GET /api/v1/income-sources

Returns all income sources for the household.

**Response 200**

```json
[
  {
    "id": "src-1",
    "householdId": "household-1",
    "name": "Основна робота",
    "ownerId": "member-1",
    "color": "#4f46e5",
    "isActive": true,
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T10:00:00.000Z"
  }
]
```

---

### POST /api/v1/income-sources

Creates a new income source.

**Request Body**

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `name` | string | yes | Non-empty, max 100 chars |
| `ownerId` | string | yes | UUID format |
| `color` | string | yes | Hex color (`#4f46e5`) |

```json
{
  "name": "Фріланс React",
  "ownerId": "member-1",
  "color": "#06b6d4"
}
```

**Response 201**

```json
{
  "id": "a1b2c3d4-...",
  "householdId": "household-1",
  "name": "Фріланс React",
  "ownerId": "member-1",
  "color": "#06b6d4",
  "isActive": true,
  "createdAt": "2026-02-24T12:00:00.000Z",
  "updatedAt": "2026-02-24T12:00:00.000Z"
}
```

**Errors**
- `400` — Validation failed (missing/invalid fields)

---

### PATCH /api/v1/income-sources/:id

Updates an existing income source. All fields are optional.

**Request Body**

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `name` | string | no | Non-empty, max 100 chars |
| `ownerId` | string | no | UUID format |
| `color` | string | no | Hex color |
| `isActive` | boolean | no | — |

```json
{
  "name": "Основна робота (нова)",
  "isActive": false
}
```

**Response 200** — Updated income source object

**Errors**
- `400` — Validation failed
- `404` — Income source not found

---

### DELETE /api/v1/income-sources/:id

Deletes an income source and all its entries (cascade).

**Response 204** — No content

**Errors**
- `404` — Income source not found

---

## Income Entries

### GET /api/v1/income-entries

Returns income entries for the given period.

**Query Parameters**

| Param | Type | Required | Format |
|-------|------|----------|--------|
| `startMonth` | string | yes | `YYYY-MM` |
| `endMonth` | string | yes | `YYYY-MM` |

**Example:** `GET /api/v1/income-entries?startMonth=2026-01&endMonth=2026-12`

**Response 200**

```json
[
  {
    "id": "entry-src-1-2026-01",
    "sourceId": "src-1",
    "amount": 8000000,
    "month": "2026-01",
    "note": "",
    "createdAt": "2026-01-15T10:00:00.000Z",
    "updatedAt": "2026-01-15T10:00:00.000Z"
  }
]
```

Entries are sorted by `month ASC`, then `amount DESC`.

**Errors**
- `400` — Missing or invalid `startMonth`/`endMonth`

---

### POST /api/v1/income-entries

Creates a new income entry.

**Request Body**

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `sourceId` | string | yes | UUID format, must exist and be active |
| `amount` | integer | yes | Positive integer (kopiykas) |
| `month` | string | yes | `YYYY-MM` format |
| `note` | string | no | Free text |

```json
{
  "sourceId": "src-1",
  "amount": 8500000,
  "month": "2026-03",
  "note": "Including bonus"
}
```

**Response 201** — Created income entry object

**Errors**
- `400` — Validation failed or source is inactive
- `404` — Source not found
- `409` — Entry for this source+month already exists

---

### PATCH /api/v1/income-entries/:id

Updates an existing income entry.

**Request Body**

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `amount` | integer | no | Positive integer |
| `month` | string | no | `YYYY-MM` format |
| `note` | string | no | Free text |

```json
{
  "amount": 9000000
}
```

**Response 200** — Updated income entry object

**Errors**
- `400` — Validation failed
- `404` — Entry not found
- `409` — Duplicate source+month combination

---

### DELETE /api/v1/income-entries/:id

Deletes an income entry.

**Response 204** — No content

**Errors**
- `404` — Entry not found

---

## Dashboard

### GET /api/v1/dashboard

Returns aggregated income data for the given period.

**Query Parameters**

| Param | Type | Required | Description |
|-------|------|----------|-------------|
| `startMonth` | string | yes | Start of period (`YYYY-MM`) |
| `endMonth` | string | yes | End of period (`YYYY-MM`) |
| `ownerId` | string | no | Filter by family member (UUID) |

**Example:** `GET /api/v1/dashboard?startMonth=2026-01&endMonth=2026-12`

**Response 200**

```json
{
  "period": {
    "startMonth": "2026-01",
    "endMonth": "2026-12"
  },
  "months": [
    {
      "month": "2026-01",
      "total": 14300000,
      "sources": {
        "src-1": 8000000,
        "src-4": 6000000,
        "src-6": 300000
      }
    },
    {
      "month": "2026-02",
      "total": 14250000,
      "sources": {
        "src-1": 8000000,
        "src-4": 6000000,
        "src-6": 250000
      }
    }
  ],
  "totalIncome": 171750000,
  "activeSourcesCount": 5,
  "topSourceId": "src-1",
  "topSourcePercentage": 56
}
```

**Response fields:**

| Field | Description |
|-------|-------------|
| `period` | Echoed request period |
| `months` | Array of monthly breakdowns, sorted chronologically |
| `months[].total` | Sum of all source amounts for that month (kopiykas) |
| `months[].sources` | Map of `sourceId` to amount for that month |
| `totalIncome` | Grand total across all months (kopiykas) |
| `activeSourcesCount` | Number of active income sources |
| `topSourceId` | ID of the source with the highest total |
| `topSourcePercentage` | Percentage of total income from the top source |

**Errors**
- `400` — Missing or invalid query parameters

---

## Seed Data Reference

The database is seeded with the following data for development:

### Family Members

| ID | Name | Role |
|----|------|------|
| `member-1` | Volodymyr | owner |
| `member-2` | Дружина | member |

### Income Sources

| ID | Name | Owner | Color | Active |
|----|------|-------|-------|--------|
| `src-1` | Основна робота | member-1 | `#4f46e5` | yes |
| `src-2` | Фріланс React | member-1 | `#06b6d4` | yes |
| `src-3` | Музичний канал | member-1 | `#f59e0b` | yes |
| `src-4` | Основна робота | member-2 | `#10b981` | yes |
| `src-5` | Репетиторство | member-2 | `#ec4899` | yes |
| `src-6` | Etsy магазин | member-2 | `#8b5cf6` | no |

### Household

| ID | Name |
|----|------|
| `household-1` | My Family |
