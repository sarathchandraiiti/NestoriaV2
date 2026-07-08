# Database Architecture

The data layer is built on PostgreSQL 14+, utilizing a strict 13-table 3NF schema.

## 1. Repository Analysis

The database schema is reverse-engineered directly from the raw PostgreSQL schema definitions found in the `database/` directory. By relying strictly on the SQL definition files, we enforce accuracy around Foreign Keys, Primary Keys, Constraints (like `UNIQUE`), cascading behaviors (`ON DELETE CASCADE`), and data types. This approach bypasses application-level abstractions and presents the physical truth of the persistence layer.

## 2. Entity Relationship Diagram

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

## 3. Relationship Explanations

- **`hosts` → `hotels` (1:M)**: A host can own multiple properties. Enforced via `hotels.host_id` foreign key with `ON DELETE CASCADE`.
- **`hotels` → `rooms` (1:M)**: A hotel consists of multiple bookable rooms. Enforced via `rooms.hotel_id`.
- **Amenities Many-to-Many (`hotel_amenities`, `room_amenities`)**: `amenities` acts as a global dictionary. Junction tables link amenities to either a hotel globally or to a specific room.
- **Image Galleries (1:M)**: `hotel_images` and `room_images` map multiple URLs/positions to a single entity.
- **`customers` → `bookings` → `rooms` (M:1)**: A booking connects a customer to a specific room for a set of dates.
- **`bookings` → `reviews` (1:1)**: A customer can leave exactly one `hotel_review` and one `room_review` per booking. Enforced by a `UNIQUE(customer_id, booking_id)` constraint on the review tables.
- **Polymorphic Favourites (`saved_hotels`)**: Users can favourite properties, but since customers and hosts exist in different tables, `saved_hotels` relies on a composite key `(user_id, role, hotel_id)`. `user_id` acts as a soft foreign key depending on the `role`.

## 4. Schema Files (`database/`)

The database is built and seeded using raw SQL scripts. There is no external ORM migration tool (like Prisma or Alembic); schema changes are managed via these ordered SQL files.

| File | Purpose |
|---|---|
| `001_schema.sql` | Table definitions, indexes, enums, and the `updated_at` trigger. |
| `002_triggers.sql` | PL/pgSQL functions that intercept review inserts/updates to recalculate Bayesian sentiment scores and update `hotels.score` / `rooms.score`. |
| `003_storage.sql` | Supabase RLS (Row Level Security) policies for the `hotel-images` bucket. |
| `004_seed.sql` | Core demonstration data: 6 curated hotels, 13 rooms, 50 customers, 80 bookings, and realistic review histories. |
| `005_seed_images.sql` | Connects high-resolution Unsplash assets to the seeded hotels. |
| `006_saved_hotels.sql` | Polymorphic table definition for tracking user favorites across roles. |
| `007_hotel_coords.sql` | Seed data for mapping `hotels.latitude` and `longitude` via Leaflet. |
| `008_room_extras.sql` | Granular amenities and extra fields for rooms (`rooms.name` + `special_amenities`). |

## 5. Assumptions & Notes

- **Polymorphic Reference Constraint:** Because `saved_hotels.user_id` is polymorphic, there is no hard SQL constraint explicitly linking it to `customers.id` or `hosts.id` at the database level. Integrity is maintained at the application layer.
- **Bayesian Sentiment Triggers:** To keep read latency low for sorting algorithms, aggregate fields like `score`, `rating_avg`, and `rating_count` are denormalized onto the `hotels` and `rooms` tables. They are perfectly maintained by `002_triggers.sql` on every review transaction.
- **Denormalized Bookings:** `bookings` contains a `hotel_id` FK. While structurally redundant (since `bookings` -> `rooms` -> `hotels`), it eliminates expensive nested joins when querying a host's upcoming dashboard arrivals.
- **Soft Deletions:** Cancellations in bookings are managed via the `status` ENUM ('cancelled') rather than deleting the row entirely, preserving financial audit trails. Most other structural deletes cascade gracefully.
