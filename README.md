<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)"  srcset="frontend/public/logo.png">
    <source media="(prefers-color-scheme: light)" srcset="frontend/public/logo-light.png">
    <img alt="Nestoria" src="frontend/public/logo-light.png" width="320">
  </picture>
</h1>

<p align="center">
  <strong>Stays for the quietly curious.</strong><br/>
  A boutique-hotel booking platform for India — search, book, host, review.<br/>
  Editorial design system. Light + dark mode. Open source.
</p>

<p align="center">
  <a href="docs/SETUP.md">Setup</a> ·
  <a href="docs/API.md">API</a> ·
  <a href="docs/ARCHITECTURE.md">Architecture</a> ·
  <a href="docs/DEPLOYMENT.md">Deploy</a>
</p>

---

## Key Engineering Achievements

- **Architected a RESTful Node.js backend** backed by a normalized 13-table 3NF PostgreSQL schema, enforcing strict referential integrity, levaraging targeted indexes for fast lookups and strict row-level locks to mitigate concurrent race conditions.
- **Engineered custom PL/pgSQL triggers** to dynamically compute Bayesian weighted sentiment scores (70/30 ratio) on user reviews, bypassing ORMs for raw parameterized SQL and strict ACID transactions to guarantee data integrity.
- **Secured Node.js APIs** via RBAC and robust JWT authentication pipelines protecting parallel customer and host user flows.

---

## Database Architecture

```mermaid
erDiagram
    CUSTOMERS {
        int id PK
        string email UK
        string password_hash
        string google_sub UK
        string full_name
        string phone UK
        date dob
        string gender
        string profile_image_url
        datetime created_at
        datetime updated_at
    }

    HOSTS {
        int id PK
        string email UK
        string password_hash
        string google_sub UK
        string full_name
        string phone UK
        string business_name
        string gst_number
        boolean kyc_verified
        boolean superhost
        string payout_account
        string profile_image_url
        datetime created_at
        datetime updated_at
    }

    HOTELS {
        int id PK
        int host_id FK
        string slug UK
        string name
        string region
        string city
        string address
        string description
        time checkin_time
        time checkout_time
        string phone
        string hero_image_url
        string hue
        string badge
        int price_from
        numeric rating_avg
        int rating_count
        int score
        datetime created_at
        datetime updated_at
    }

    ROOMS {
        int id PK
        int hotel_id FK
        string type
        string view
        string beds
        int size_sqm
        int price_per_night
        string image_url
        string hue
        enum status
        numeric rating_avg
        int rating_count
        int score
        datetime created_at
        datetime updated_at
    }

    AMENITIES {
        int id PK
        string key UK
        string label
        string icon
    }

    HOTEL_AMENITIES {
        int hotel_id PK, FK
        int amenity_id PK, FK
    }

    ROOM_AMENITIES {
        int room_id PK, FK
        int amenity_id PK, FK
    }

    HOTEL_IMAGES {
        int id PK
        int hotel_id FK
        string url
        int position
        string caption
    }

    ROOM_IMAGES {
        int id PK
        int room_id FK
        string url
        int position
        string caption
    }

    BOOKINGS {
        int id PK
        int customer_id FK
        int room_id FK
        int hotel_id FK
        date checkin_date
        date checkout_date
        int guests
        numeric base_amount
        numeric tax_amount
        numeric total_amount
        enum status
        enum payment_status
        datetime created_at
        datetime updated_at
    }

    HOTEL_REVIEWS {
        int id PK
        int customer_id FK
        int hotel_id FK
        int booking_id FK
        numeric rating
        string comment
        int sentiment_score
        datetime created_at
    }

    ROOM_REVIEWS {
        int id PK
        int customer_id FK
        int room_id FK
        int booking_id FK
        numeric rating
        string comment
        int sentiment_score
        datetime created_at
    }

    SAVED_HOTELS {
        int user_id PK
        string role PK
        int hotel_id PK, FK
        datetime created_at
    }

    %% Relationships
    HOSTS ||--o{ HOTELS : "owns"
    HOTELS ||--o{ ROOMS : "contains"
    
    HOTELS ||--o{ HOTEL_IMAGES : "has gallery"
    ROOMS ||--o{ ROOM_IMAGES : "has gallery"
    
    HOTELS ||--o{ HOTEL_AMENITIES : "maps to"
    AMENITIES ||--o{ HOTEL_AMENITIES : "assigned via"
    
    ROOMS ||--o{ ROOM_AMENITIES : "maps to"
    AMENITIES ||--o{ ROOM_AMENITIES : "assigned via"
    
    CUSTOMERS ||--o{ BOOKINGS : "makes"
    ROOMS ||--o{ BOOKINGS : "is reserved in"
    HOTELS ||--o{ BOOKINGS : "receives (denormalized lookup)"
    
    BOOKINGS ||--o| HOTEL_REVIEWS : "generates"
    CUSTOMERS ||--o{ HOTEL_REVIEWS : "writes"
    HOTELS ||--o{ HOTEL_REVIEWS : "receives"
    
    BOOKINGS ||--o| ROOM_REVIEWS : "generates"
    CUSTOMERS ||--o{ ROOM_REVIEWS : "writes"
    ROOMS ||--o{ ROOM_REVIEWS : "receives"
    
    HOTELS ||--o{ SAVED_HOTELS : "is favourited"
    CUSTOMERS ||--o{ SAVED_HOTELS : "favourited by (role=customer)"
    HOSTS ||--o{ SAVED_HOTELS : "favourited by (role=host)"
```

---

## Table of contents

- [Why Nestoria](#why-nestoria)
- [What it does at a glance](#what-it-does-at-a-glance)
- [Tech stack](#tech-stack)
- [Requirements](#requirements)
- [Install](#install)
  - [Option 1 — Local development](#option-1--local-development)
  - [Option 2 — Deploy to Render](#option-2--deploy-to-render)
- [Configuration](#configuration)
- [Project layout](#project-layout)
- [Credits](#credits)

---

## Why Nestoria

Most hotel booking apps look — and feel — like booking apps. Loud price banners, "8 people are looking at this hotel right now", tabs full of upsells. They're optimised for transactional volume, not for the slow, considered way people actually plan trips.

Nestoria is the opposite. It's a small, opinionated platform for **independent Indian stays** — restored havelis, beach houses, plantation bungalows, desert guesthouses — presented like a travel journal rather than a marketplace.

Built around three principles:

- **Editorial first** — every screen feels like a magazine spread. Long line lengths, modern geometric typography (Outfit), clean sans-serif for body text (Inter), monospace for data (JetBrains Mono), generous white space, and a warm cream/ink palette that works in both light and dark mode.
- **Open and self-hostable** — every line of code is here. The full stack runs on a free tier (Render + Supabase). You can fork it and run your own collection.
- **Honest data model** — Hosts own properties; properties have rooms; customers book rooms; reviews update ratings via Bayesian-smoothed triggers. No marketplace fees, no surge pricing, no fake urgency.

---

## What it does at a glance

- **Browse** 6 curated stays across India — Manali, Pachmarhi, Kashmir, Araku Valley, Mandrem, and the Nilgiris
- **Search and filter** by location, price stepper, rating, region, or amenity — with a type-to-suggest Where popover and a real date-range calendar
- **Read** rich hotel detail pages with 5 tabs: Overview, Amenities, Rooms, Reviews, Location (live Leaflet map at the real lat/lng)
- **Save** hotels to a server-side favourites list that survives device switches and works for customers and hosts
- **Book** in a 3-step wizard with a simulated payment terminal (card / UPI / pay-at-hotel) and a per-reservation detail page at `/reservations/:id`
- **Review** completed stays — separate ratings for the hotel and the room, with auto-recomputed averages
- **Sign in** with email + password (bcrypt) or Google (Google Identity Services)
- **Host workspace** — 5-tab dashboard (Overview, Properties, Bookings, Earnings, Profile) with KPI cards, revenue chart, and a filterable bookings table; onboarding banner gates listing until the host's business profile is complete
- **List a property** via a 3-step wizard — basics, address + amenities + **interactive Leaflet map pinpoint**, rooms (with name, type, special amenities, and image upload to Supabase Storage)

---

## Tech stack

| Layer | Technology |
|---|---|
| Database | PostgreSQL 14+ |
| Backend | Node 18+ · Express 4 |
| Auth | `bcryptjs` + `jsonwebtoken` + `google-auth-library` |
| Object storage | Supabase Storage |
| Frontend | React 18 + Vite 5 |
| Routing | `react-router-dom` v6 |
| Data layer | `@tanstack/react-query` |
| Forms | `react-hook-form` + `zod` |
| Maps | `leaflet` + OpenStreetMap tiles |
| Styling | Hand-rolled CSS with OKLCH variables |
| Hosting | Render (web + static + Postgres) |

---

## Requirements

- **Node.js 20+**
- **PostgreSQL 14+**
- **Git**
- **A modern browser** (Chrome 110+, Safari 16+, Firefox 110+)

Anything that prints "command not found" is something you need to install. **The hand-held walkthrough is in [docs/SETUP.md](docs/SETUP.md)** and covers every prerequisite from scratch, including the Postgres install paths.

> ⚠️ **`pgAdmin` alone is not a Postgres server** — it's only a GUI client. You still need an actual Postgres server.

---

## Install

### Option 1 — Local development

For hacking on the code with hot reload on the frontend and `nodemon` on the backend. The full walkthrough is in [**docs/SETUP.md**](docs/SETUP.md).

```sh
# 1. Clone
git clone https://github.com/sarathchandra-kvl/Nestoria-V2.git
cd Nestoria

# 2. Create + seed the database
createdb nestoria_db
psql nestoria_db -f database/001_schema.sql
psql nestoria_db -f database/002_triggers.sql
psql nestoria_db -f database/004_seed.sql

# 3. Backend
cd backend
cp .env.example .env
npm install
npm run dev
# → http://localhost:5000/api/health

# 4. Frontend (in a new terminal)
cd ../frontend
cp .env.example .env
npm install
npm run dev
# → http://localhost:5173
```

### Sample credentials

Every account loaded by `004_seed.sql` uses the password **`password123`** (bcrypt cost 10). Toggle **"I'm travelling"** on the sign-in screen for customer accounts and **"I'm hosting"** for host accounts.

| Role | Email | Password |
|---|---|---|
| Host | `rohan@alpineescapes.in` | `password123` |
| Host | `ayesha@zenithretreats.in` | `password123` |
| Host | `kiran@canopylodges.in` | `password123` |
| Customer | `customer1@nestoria.dev` … `customer50@nestoria.dev` | `password123` |

### Option 2 — Deploy to Render

Render's free tier hosts the backend, frontend, and Postgres in one click via `render.yaml`.
Then follow the detailed walkthrough in [**docs/DEPLOYMENT.md**](docs/DEPLOYMENT.md).

The backend self-initialises on first boot — `npm start` runs [`backend/init-db.js`](backend/init-db.js), which forcefully drops existing tables and loads the schema + seed (6 hotels, 50 customers, real Unsplash photos). When you're ready to take real bookings, wipe the demo data with `scripts/wipe-seed.js --yes`.

---

## Configuration

Both `backend/.env.example` and `frontend/.env.example` are committed. Copy each to `.env` and fill in real values.

### Backend (`backend/.env`)

| key | required | notes |
|---|---|---|
| `PORT` | yes | Default: `5000` |
| `CORS_ORIGIN` | yes | `http://localhost:5173` |
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | yes | PostgreSQL connection |
| `DB_SSL` | no | set `true` on managed Postgres requiring TLS |
| `JWT_SECRET` | yes | use `openssl rand -base64 48` to generate |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_BUCKET_NAME` | optional | needed only for image uploads |
| `GOOGLE_CLIENT_ID` | optional | needed only for Google sign-in |

### Frontend (`frontend/.env`)

| key | required | notes |
|---|---|---|
| `VITE_API_URL` | yes | `http://localhost:5000/api` |
| `VITE_GOOGLE_CLIENT_ID` | optional | must match backend |

---

## Project layout

```
Nestoria/
├── README.md
├── render.yaml                  Render Blueprint (web + static + Postgres)
├── docs/                        Architecture, API, Setup, and Deployment docs
├── database/
│   ├── 001_schema.sql           Tables, indexes, updated_at trigger
│   ├── 002_triggers.sql         Bayesian rating recompute
│   ├── 003_storage.sql          Supabase Storage RLS (run on Supabase, not Postgres)
│   ├── 004_seed.sql             6 hotels, 13 rooms, 50 customers, 80 bookings, 220 reviews
│   ├── 005_seed_images.sql      Auto-generated seed images
│   ├── 006_saved_hotels.sql     `saved_hotels` table for server-side favourites
│   ├── 007_hotel_coords.sql     `hotels.latitude` / `longitude` + seed coords
│   └── 008_room_extras.sql      `rooms.name` + `rooms.special_amenities`
├── scripts/
│   ├── image-manifest.js        Auto-generated photo manifest (6 hotels × 5 + 13 rooms)
│   ├── fetch-hotel-photos.js    Queries Unsplash Search API → writes image-manifest.js
│   ├── upload-images.js         Downloads from Unsplash → uploads to Supabase
│   ├── print-manifest-urls.js   Read-only spot-check helper
│   ├── check-seed-passwords.js  bcrypt-verifies every seeded password
│   └── wipe-seed.js             Removes the 6 demo hotels + 50 customers + 3 hosts
├── backend/                     Node.js REST API
└── frontend/                    React + Vite SPA
```

---

## Credits

- Built on top of **[React](https://react.dev)**, **[Vite](https://vitejs.dev)**, **[Express](https://expressjs.com)**, and **[PostgreSQL](https://www.postgresql.org)** — the open-source giants that make small full-stack projects possible.
- Typefaces provided by **[Google Fonts](https://fonts.google.com/)** (Outfit, Inter) and **[JetBrains](https://www.jetbrains.com/lp/mono/)** (JetBrains Mono).
- Hosting on **[Render](https://render.com)** and **[Supabase](https://supabase.com)** — both have generous free tiers that make self-hosted SaaS realistic.

Created and maintained by **[Sarath Chandra KVL](https://github.com/sarathchandra-kvl)**.
