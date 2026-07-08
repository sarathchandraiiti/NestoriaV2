# Local Setup Guide

This guide covers setting up Nestoria for local development. It assumes you already have **Node.js (v20+)** and **PostgreSQL (v14+)** installed and running on your machine.

## 1. Clone & Database Initialization

First, clone the repository:
```sh
git clone https://github.com/sarathchandra-kvl/Nestoria-V2.git
cd Nestoria
```

Next, create the local PostgreSQL database and run the schema and seed scripts in order. We assume your PostgreSQL `bin` directory is in your PATH.

```sh
# Create the database
createdb nestoria_db

# Load schema, functions, and seed data
psql nestoria_db -f database/001_schema.sql
psql nestoria_db -f database/002_triggers.sql
psql nestoria_db -f database/003_storage.sql
psql nestoria_db -f database/004_seed.sql
psql nestoria_db -f database/005_seed_images.sql
psql nestoria_db -f database/006_saved_hotels.sql
psql nestoria_db -f database/007_hotel_coords.sql
psql nestoria_db -f database/008_room_extras.sql
```

## 2. Backend Setup

Open a terminal in the `backend/` directory:

```sh
cd backend
npm install
```

Create your environment variables:
```sh
cp .env.example .env
```
Ensure your `.env` connects to the local database you just created:
```env
PORT=5000
CORS_ORIGIN=http://localhost:5173
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nestoria_db
DB_USER=postgres
DB_PASSWORD=your_local_postgres_password
JWT_SECRET=super_secret_dev_key
```

Start the backend (uses `nodemon` for hot-reloading):
```sh
npm run dev
```
The API should now be listening at `http://localhost:5000`.

## 3. Frontend Setup

Open a **new** terminal in the `frontend/` directory:

```sh
cd frontend
npm install
```

Create your environment variables:
```sh
cp .env.example .env
```
Ensure the API URL points to your local backend:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the Vite development server:
```sh
npm run dev
```
The application is now accessible at `http://localhost:5173`.

## 4. Test Accounts

The `004_seed.sql` script loads the database with 50 mock customers and 3 mock hosts so you can immediately test the application.

Every seeded account uses the exact same password: **`password123`** (hashed using bcrypt with a cost factor of 10).

| Role | Email | Password |
|---|---|---|
| Host | `rohan@alpineescapes.in` | `password123` |
| Host | `ayesha@zenithretreats.in` | `password123` |
| Host | `kiran@canopylodges.in` | `password123` |
| Customer | `customer1@nestoria.dev` … `customer50@nestoria.dev` | `password123` |

To log in as a host, ensure you toggle the **"I'm hosting"** switch on the login screen.
