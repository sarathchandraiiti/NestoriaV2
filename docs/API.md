# API Documentation

The Nestoria backend exposes a RESTful API powered by Express.js. All endpoints (except public reads) require a JSON Web Token (JWT) provided in the `Authorization: Bearer <token>` header.

The base URL for all API requests is: `/api`

## 1. Authentication (`/api/auth`)

Handles dual-track authentication for both Customers and Hosts.

| Method | Endpoint | Description | Auth Required |
|:---|:---|:---|:---|
| `POST` | `/auth/register` | Register a new account (Email/Password). Request body requires `role` ('customer' or 'host'). | No |
| `POST` | `/auth/login` | Login and receive a JWT. Body requires `email`, `password`, and `role`. | No |
| `POST` | `/auth/google` | Exchange a Google OAuth JWT for a platform JWT. Body requires `credential` and `role`. | No |
| `GET` | `/auth/me` | Return the profile data of the currently authenticated user based on their JWT. | Yes |

## 2. Public Catalog (`/api/hotels`)

Endpoints for searching and reading hotel and room data.

| Method | Endpoint | Description | Auth Required |
|:---|:---|:---|:---|
| `GET` | `/hotels` | Search hotels. Accepts query params for `location`, `checkIn`, `checkOut`, `guests`, `minPrice`, `maxPrice`. | No |
| `GET` | `/hotels/:slug` | Get full details for a specific hotel by its unique slug, including amenities and images. | No |
| `GET` | `/hotels/:slug/rooms` | List all available rooms for a specific hotel. | No |
| `GET` | `/hotels/featured` | Fetch a curated list of featured hotels for the homepage. | No |

## 3. Customer Actions (`/api/bookings` & `/api/user`)

Endpoints for customer-specific actions, protected by customer-role JWTs.

| Method | Endpoint | Description | Auth Required |
|:---|:---|:---|:---|
| `POST` | `/bookings` | Create a new booking reservation. | Yes (Customer) |
| `GET` | `/bookings/my-trips` | Fetch all historical and upcoming trips for the authenticated customer. | Yes (Customer) |
| `GET` | `/bookings/:id` | Get specific details for a single reservation. | Yes (Customer) |
| `POST` | `/bookings/:id/reviews` | Submit a combined hotel and room review for a completed stay. | Yes (Customer) |
| `GET` | `/user/favorites` | Fetch the list of saved/favorited hotels. | Yes (Any) |
| `POST` | `/user/favorites/:hotelId` | Toggle a hotel in the user's favorites list. | Yes (Any) |

## 4. Host Workspace (`/api/host`)

Endpoints strictly protected by host-role JWTs for property management.

| Method | Endpoint | Description | Auth Required |
|:---|:---|:---|:---|
| `GET` | `/host/properties` | List all hotels owned by the authenticated host. | Yes (Host) |
| `POST` | `/host/properties` | Create a new hotel listing. | Yes (Host) |
| `PUT` | `/host/properties/:id` | Update an existing hotel listing (basics, location, amenities). | Yes (Host) |
| `POST` | `/host/properties/:id/rooms` | Add a new room type to a hotel. | Yes (Host) |
| `GET` | `/host/bookings` | Fetch all bookings across all properties owned by the host (for the dashboard). | Yes (Host) |
| `GET` | `/host/stats` | Fetch aggregate KPIs (revenue, upcoming arrivals, occupancy) for the dashboard. | Yes (Host) |

## Standard Error Responses

The API uses standardized HTTP status codes and always returns JSON errors in the following format:

```json
{
  "success": false,
  "message": "Human readable error message"
}
```

- **400 Bad Request:** Validation failure (e.g., missing required fields, invalid date formats).
- **401 Unauthorized:** Missing or invalid JWT.
- **403 Forbidden:** Valid JWT, but incorrect role (e.g., Customer trying to access Host endpoints).
- **404 Not Found:** The requested resource does not exist.
- **500 Internal Server Error:** Unhandled exception or database failure.
