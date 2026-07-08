# Deployment Guide

Nestoria is optimized for deployment on **Render** (for the backend Node.js API, Vite static frontend, and PostgreSQL database) and **Supabase** (for S3-compatible image storage).

## 1. Prerequisites
- A GitHub account with a fork of the Nestoria repository.
- A [Render](https://render.com) account (the free tier covers everything).
- A [Supabase](https://supabase.com) account (free tier).

## 2. Supabase Storage Setup (Images)
Nestoria uses Supabase strictly for its S3-compatible object storage, not for its Postgres instance or Auth.

1. Create a new Supabase project.
2. Navigate to **Storage** and create a new bucket named `hotel-images`. **Make the bucket Public**.
3. Go to **Project Settings -> API** and copy:
   - `Project URL`
   - `service_role` secret (Do NOT use the `anon` key, the backend requires admin rights to upload).

## 3. Render Blueprint Deployment
Nestoria includes a `render.yaml` Blueprint file, meaning the infrastructure is defined as code.

1. In your Render Dashboard, click **New +** and select **Blueprint**.
2. Connect your GitHub account and select your Nestoria fork.
3. Render will parse the `render.yaml` and queue up three services:
   - `nestoria-db` (PostgreSQL instance)
   - `nestoria-api` (Node.js Web Service)
   - `nestoria-frontend` (Static Site)
4. **Environment Variables**: Render will prompt you for the missing secrets defined in the blueprint:
   - `JWT_SECRET`: Generate a random string (e.g., run `openssl rand -base64 48` locally).
   - `SUPABASE_URL`: From Step 2.
   - `SUPABASE_SERVICE_ROLE_KEY`: From Step 2.

Click **Apply** and wait ~5-10 minutes for the builds to finish.

## 4. The Database Auto-Init Phase
You do not need to manually run SQL files on Render. The backend `package.json` uses the start script:
`"start": "node init-db.js && node server.js"`

On boot, `init-db.js` automatically connects to `nestoria-db`. It forcefully drops existing tables and runs a clean re-seed loading the schema, triggers, and demo data (6 curated hotels, 13 rooms, and customer accounts).

In your `nestoria-api` logs in Render, you should see:
```text
==> Starting service with 'npm start'
init-db: nestoria@dpg-xxxxx-a.oregon-postgres.render.com
init-db: empty database — loading schema + seed…
  ✓ 001_schema.sql
  ✓ 002_triggers.sql
  ✓ 006_saved_hotels.sql
  ✓ 007_hotel_coords.sql
  ✓ 008_room_extras.sql
  ✓ 004_seed.sql
  ✓ 005_seed_images.sql
init-db: done.
Nestoria API listening on :5000
```

## 5. Going Live
Once the API is listening, navigate to your `nestoria-frontend` URL provided by Render. The application is now fully live!

### Removing the Demo Data
When you are ready to take real hosts and real bookings, you should wipe the seeded demo accounts (which all share the highly insecure password `password123`).

To do this, clone the repo locally, connect your local `.env` to the Render database, and run:
```sh
node scripts/wipe-seed.js --yes
```
This will cleanly delete the 6 seed hotels, 50 demo customers, and 3 demo hosts from your production database.
