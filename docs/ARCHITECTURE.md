# Architecture

Nestoria is a full-stack web application designed with a clear separation of concerns. It follows a standard client-server architecture, utilizing a modern JavaScript stack.

## System Overview

```mermaid
graph TD
    Client["React SPA (Vite)"]
    API["Node.js / Express API"]
    DB[("PostgreSQL 14+")]
    Storage["Supabase Storage"]
    Google["Google Auth (JWKS)"]
    
    Client -- "REST over HTTPS" --> API
    API -- "pg (parameterized queries)" --> DB
    Client -- "Uploads" --> Storage
    API -- "Verify ID Token" --> Google
```

## Tech Stack

### Frontend
- **Framework:** React 18
- **Build Tool:** Vite 5 for sub-second HMR and optimized production builds.
- **Routing:** `react-router-dom` v6.
- **Data Fetching:** `@tanstack/react-query` for server state management, caching, and optimistic updates.
- **Forms:** `react-hook-form` paired with `zod` for type-safe validation.
- **Maps:** `leaflet` with OpenStreetMap tiles.
- **Styling:** Custom Vanilla CSS utilizing `oklch()` color spaces for an editorial aesthetic.

### Backend
- **Runtime:** Node.js 20+
- **Framework:** Express 4
- **Database Driver:** `pg` (node-postgres). We intentionally bypass ORMs in favor of raw, parameterized SQL to fully leverage PostgreSQL's advanced features (e.g., custom triggers for Bayesian scoring).
- **Authentication:** Dual-track authentication:
  - Email/Password using `bcryptjs` and `jsonwebtoken`.
  - Google Identity Services verified via `google-auth-library`.

### Infrastructure
- **Database:** PostgreSQL (minimum v14 for full feature support).
- **Object Storage:** Supabase Storage (S3-compatible) for handling hotel and room image galleries.
- **Hosting:** Render (Web Service for API, Static Site for Frontend, PostgreSQL for DB).

## Core Design Principles

1. **Normalized Database:** A strict 13-table 3NF schema enforces referential integrity at the database level.
2. **Database-Driven Logic:** Complex aggregations (like Bayesian sentiment scoring) are handled via PL/pgSQL triggers (`database/002_triggers.sql`) to ensure atomicity and offload computational overhead from the Node layer.
3. **Role-Based Access Control (RBAC):** API endpoints are strictly protected by middleware that enforces role separation (`customer` vs `host`) via JWT claims.
4. **Optimistic UI:** The frontend leverages TanStack Query to aggressively cache data and perform optimistic UI updates (e.g., saving a hotel to favorites) for a highly responsive user experience.
