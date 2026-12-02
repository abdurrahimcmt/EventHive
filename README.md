# EventHive – Event Management & Booking API

EventHive is a RESTful backend application for managing events and handling ticket bookings. It provides role-based access for organizers and attendees, event management, booking operations, and ticket availability management.

The application is built with **Node.js, Express.js, TypeScript, and PostgreSQL** using a layered architecture.

## 🌐 Live Deployment

**Live API URL:** https://evenhiveass2.vercel.app/

**Example API Request:**

```http
GET https://evenhiveass2.vercel.app/events
```

## Technical interview video link:

https://drive.google.com/drive/folders/1l5ZbVugErn9maeEfgVKP5XD1hOgQJOns?usp=drive_link

## Features

### Authentication & Authorization

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based authorization with two roles:
  - `attendee`
  - `organizer`
- Support for Bearer token and raw JWT authorization headers.

### Event Management

- Organizers can create events.
- Public users can view all events.
- Public users can view individual event details, including organizer information.
- Organizers can update their own events.
- Organizers can delete their own events if the events have no confirmed bookings.
- Event seat availability is maintained when events are created or updated.

### Booking Management

- Authenticated users can book event tickets.
- Users cannot book their own events.
- The system checks available seats before confirming a booking.
- Booking prices are calculated automatically.
- Users can view their own bookings.
- Users can cancel their own bookings before the event starts.
- Cancelled bookings restore the available seats.

## Technologies Used

| Technology   | Purpose                   |
| ------------ | ------------------------- |
| Node.js      | JavaScript runtime        |
| Express.js 5 | REST API framework        |
| TypeScript   | Type safety               |
| PostgreSQL   | Relational database       |
| pg           | PostgreSQL client         |
| JWT          | Authentication            |
| bcrypt       | Password hashing          |
| Zod          | Request validation        |
| dotenv       | Environment configuration |

## Project Structure

```text
EventHive/
│
├── src/
│   ├── config/
│   │   ├── db.ts
│   │   └── env.ts
│   │
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   ├── validateRequest.middleware.ts
│   │   └── index.d.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.interface.ts
│   │   │   ├── auth.repository.ts
│   │   │   ├── auth.route.ts
│   │   │   ├── auth.service.ts
│   │   │   └── auth.validation.ts
│   │   │
│   │   ├── event/
│   │   │   ├── event.controller.ts
│   │   │   ├── event.repository.ts
│   │   │   ├── event.route.ts
│   │   │   ├── event.service.ts
│   │   │   └── event.validation.ts
│   │   │
│   │   └── booking/
│   │       ├── booking.controller.ts
│   │       ├── booking.repository.ts
│   │       ├── booking.route.ts
│   │       ├── booking.service.ts
│   │       └── booking.validation.ts
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── utils/
│   │   ├── AppError.ts
│   │   └── sendResponse.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsup.config.ts
└── vercel.json
```

## Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js (22.x or 24.x)
- npm
- PostgreSQL

### 1. Clone the repository

```bash
git clone https://github.com/abdurrahimcmt/EventHive.git

cd EventHive
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root.

```env
PORT=5000

DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE

JWT_SECRET=your_super_secret_jwt_key

JWT_EXPIRES_IN=1d
```

Replace the database credentials with your actual PostgreSQL connection details.

**Environment variables:**

| Variable         | Description                           |
| ---------------- | ------------------------------------- |
| `PORT`           | Port on which the server runs         |
| `DATABASE_URL`   | PostgreSQL connection string          |
| `JWT_SECRET`     | Secret key used to sign JWTs          |
| `JWT_EXPIRES_IN` | Intended JWT expiration configuration |

### 4. Start the application

```bash
npm run dev
```

The development server runs using `tsx watch`.

Base URL:

```text
http://localhost:5000
```

The application initializes the database tables through its database initialization function.

## Database Design

EventHive uses three main database tables.

### Users

Stores registered users and their roles.

| Column       | Description                |
| ------------ | -------------------------- |
| `id`         | Primary key                |
| `name`       | User name                  |
| `email`      | Unique email address       |
| `password`   | Hashed password            |
| `role`       | `attendee` or `organizer`  |
| `created_at` | Account creation timestamp |
| `updated_at` | Last update timestamp      |

### Events

Stores events created by organizers.

| Column            | Description                   |
| ----------------- | ----------------------------- |
| `id`              | Primary key                   |
| `title`           | Event title                   |
| `description`     | Event description             |
| `category`        | Event category                |
| `date`            | Event date and time           |
| `location`        | Event location                |
| `total_seats`     | Total ticket capacity         |
| `available_seats` | Remaining available seats     |
| `price`           | Price per ticket              |
| `organizer_id`    | Foreign key referencing users |
| `created_at`      | Creation timestamp            |
| `updated_at`      | Last update timestamp         |

### Bookings

Stores ticket booking information.

| Column           | Description                    |
| ---------------- | ------------------------------ |
| `id`             | Primary key                    |
| `event_id`       | Foreign key referencing events |
| `attendee_id`    | Foreign key referencing users  |
| `tickets_booked` | Number of tickets booked       |
| `total_price`    | Total booking price            |
| `status`         | `confirmed` or `cancelled`     |
| `created_at`     | Booking creation timestamp     |
| `updated_at`     | Last update timestamp          |

## API Documentation

All API endpoints use the following base path:

```text
/api/v1
```

### Authentication APIs

| Method | Endpoint       | Description         | Access |
| ------ | -------------- | ------------------- | ------ |
| POST   | `/auth/signup` | Register a new user | Public |
| POST   | `/auth/login`  | Login user          | Public |

#### Register User

**POST** `/api/v1/auth/signup`

Request body:

```json
{
  "name": "Event Organizer",
  "email": "organizer@example.com",
  "password": "Password123",
  "role": "organizer"
}
```

For attendee registration, use:

```json
{
  "name": "Event Attendee",
  "email": "attendee@example.com",
  "password": "Password123",
  "role": "attendee"
}
```

The role defaults to `attendee` if omitted.

#### Login User

**POST** `/api/v1/auth/login`

Request body:

```json
{
  "email": "organizer@example.com",
  "password": "Password123"
}
```

A successful login returns a JWT token and user information.

### Event APIs

| Method | Endpoint      | Description       | Access      |
| ------ | ------------- | ----------------- | ----------- |
| POST   | `/events`     | Create an event   | Organizer   |
| GET    | `/events`     | Get all events    | Public      |
| GET    | `/events/:id` | Get event details | Public      |
| PATCH  | `/events/:id` | Update an event   | Event owner |
| DELETE | `/events/:id` | Delete an event   | Event owner |

#### Create Event

**POST** `/api/v1/events`

Request body:

```json
{
  "title": "Backend Developer Meetup",
  "description": "A meetup for backend developers.",
  "category": "Technology",
  "date": "2027-01-20T10:00:00.000Z",
  "location": "Dhaka, Bangladesh",
  "total_seats": 50,
  "price": 500
}
```

#### Get All Events

**GET** `/api/v1/events`

Returns all events, ordered by creation date (newest first).

#### Get Event By ID

**GET** `/api/v1/events/:id`

Returns event details, including organizer information.

#### Update Event

**PATCH** `/api/v1/events/:id`

Request body example:

```json
{
  "title": "Updated Backend Developer Meetup",
  "total_seats": 60,
  "price": 600
}
```

Only the provided fields are intended to be updated. At least one field must be provided.

The available seat count is recalculated when the total seat capacity changes.

#### Delete Event

**DELETE** `/api/v1/events/:id`

An organizer can delete their own event only when it has no confirmed bookings.

### Booking APIs

| Method | Endpoint               | Description         | Access             |
| ------ | ---------------------- | ------------------- | ------------------ |
| POST   | `/bookings`            | Book event tickets  | Authenticated user |
| GET    | `/bookings`            | Get user's bookings | Authenticated user |
| PATCH  | `/bookings/:id/cancel` | Cancel a booking    | Booking owner      |

#### Create Booking

**POST** `/api/v1/bookings`

Request body:

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

The system calculates the total price automatically.

Booking rules:

- The event must exist.
- Users cannot book their own events.
- The event must not have already started.
- Sufficient seats must be available.
- Booking and seat updates are performed within a database transaction.

#### Get User Bookings

**GET** `/api/v1/bookings`

Returns bookings belonging to the authenticated user, with event information.

#### Cancel Booking

**PATCH** `/api/v1/bookings/:id/cancel`

Cancels a booking owned by the authenticated user.

Cancellation rules:

- The booking must exist.
- The authenticated user must own the booking.
- The booking must not already be cancelled.
- The event must not have started.
- Available seats are restored after cancellation.

## Authentication

Protected endpoints require a JWT in the `Authorization` header.

Bearer token format:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

Raw token format is also accepted:

```http
Authorization: YOUR_JWT_TOKEN
```

The JWT payload contains:

```json
{
  "id": 1,
  "role": "organizer"
}
```

### Role Permissions

| Feature            | Attendee | Organizer             |
| ------------------ | -------- | --------------------- |
| Register/Login     | Yes      | Yes                   |
| View all events    | Yes      | Yes                   |
| View event details | Yes      | Yes                   |
| Create event       | No       | Yes                   |
| Update own event   | No       | Yes                   |
| Delete own event   | No       | Yes                   |
| Book tickets       | Yes      | Yes, except own event |
| View own bookings  | Yes      | Yes                   |
| Cancel own booking | Yes      | Yes                   |

## Response Format

### Success Response

```json
{
  "success": true,
  "message": "Event retrieved successfully",
  "data": {}
}
```

### Error Response

```json
{
  "success": false,
  "message": "Invalid event ID"
}
```

### Validation Error Response

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    {
      "field": "tickets_booked",
      "message": "Must be at least 1"
    }
  ]
}
```

## HTTP Status Codes

| Status Code | Description                                |
| ----------- | ------------------------------------------ |
| 200         | Request successful                         |
| 201         | Resource created successfully              |
| 400         | Invalid input or business rule violation   |
| 401         | Authentication required or invalid token   |
| 403         | Permission denied                          |
| 404         | Resource not found                         |
| 409         | Resource conflict, such as duplicate email |
| 500         | Internal server error                      |

## Testing

You can test the API using Postman.

Recommended testing sequence:

1. Register an organizer and an attendee.
2. Login with both accounts and obtain JWT tokens.
3. Create an event using the organizer token.
4. Retrieve all events and individual event details.
5. Update and delete events as the owner.
6. Book tickets using the attendee token.
7. Retrieve the attendee's bookings.
8. Cancel a booking and verify available seats are restored.
9. Test unauthorized access, invalid input, and business rule violations.

## Architecture

The application follows a layered architecture:

```text
Client (Postman / Frontend)
          |
          v
       Routes
          |
          v
     Middleware
          |
          v
     Controllers
          |
          v
       Services
          |
          v
     Repositories
          |
          v
      PostgreSQL
```

**Routes:** Define API endpoints and attach middleware.

**Middleware:** Handle authentication, authorization, request validation, and errors.

**Controllers:** Handle HTTP requests and responses.

**Services:** Implement business logic and coordinate operations.

**Repositories:** Execute parameterized SQL queries and database operations.

## Author

**Abdur Rahim**

GitHub: [@abdurrahimcmt](https://github.com/abdurrahimcmt)

Project Repository: [EventHive](https://github.com/abdurrahimcmt/EventHive)

Live API URL: https://evenhiveass2.vercel.app/

_EventHive – Event Management & Booking API_
