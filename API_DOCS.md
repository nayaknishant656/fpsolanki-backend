# FPSolanki Backend API Documentation

Base URL (local): `http://localhost:5001`  
Interactive Tester: `GET /docs`  
JSON Spec: `GET /docs/spec.json`

## Authentication Headers

Endpoints that accept or verify user credentials support:
- `x-user-email`: User's Gmail address (e.g. `nishant.nayak@gmail.com`)
- `x-user-password`: User's password

### Test Accounts
| Username | Gmail | Password |
| --- | --- | --- |
| `nishant` | `nishant.nayak@gmail.com` | `Nishant@123` |
| `admin` | `admin.user@gmail.com` | `Admin#2026` |
| `testuser` | `test.account@gmail.com` | `TestPass!99` |

---

## Endpoints

### Health
#### `GET /`
Checks server and PostgreSQL database connectivity (`SELECT 1`).
- **Response `200`**: `{ "status": "ok", "database": "connected" }`
- **Response `500`**: `{ "status": "error", "database": "<error message>" }`

---

### Auth
#### `POST /api/auth/check`
Verifies Gmail & password against `public.users`.
- **Headers (optional if provided in body)**: `x-user-email`, `x-user-password`
- **Body**:
  ```json
  {
    "gmail": "nishant.nayak@gmail.com",
    "password": "Password@123"
  }
  ```
- **Responses**: `200` (`Authenticated` + `user`), `400` (validation error), `401` (`Invalid Gmail or password.`), `500`

---

### Form / Requests
#### `POST /api/form/create`
Creates a new request in `public.requests`.
- **Body**:
  ```json
  {
    "title": "Sample Request",
    "details": "Detailed description of the request.",
    "priority": "medium"
  }
  ```
  - `priority`: `"low" | "medium" | "high"`
- **Responses**: `201` (`Request created successfully`), `400`, `500`

---

### Users
#### `GET /api/users`
Fetches all users (`user_id`, `username`) ordered by `user_id ASC`.
- **Responses**: `200` (`{ success, message, total, data }`), `500`

#### `GET /api/users/:id`
Fetches all rows from `public.requests` for the given `user_id`.
- **Path Param**: `id` (positive integer)
- **Responses**: `200` (`{ success, message, total, data }`), `400` (`Invalid user ID`), `500`

---

### Logs
#### `GET /api/logs/all`
Fetches all activity logs.
- **Responses**: `200` (`{ success, message, total, data }`), `500`

---

### RBAC (Role-Based Access Control)
#### `GET /api/rbac/me`
Gets the current user's role (`authorize("user", "manager", "admin")`).
- **Responses**: `200` (`{ success, data }`), `401`, `403`, `500`

#### `GET /api/rbac/roles`
Lists all available roles (`authorize("admin")`).
- **Responses**: `200` (`{ success, total, data }`), `401`, `403`, `500`

#### `GET /api/rbac/users`
Lists all users with their roles (`authorize("admin")`).
- **Responses**: `200` (`{ success, total, data }`), `401`, `403`, `500`

#### `PATCH /api/rbac/update/:userId`
Updates a user's role (`authorize("admin")`).
- **Path Param**: `userId` (positive integer, cannot be your own `user_id`)
- **Body**:
  ```json
  {
    "role_id": 2
  }
  ```
  - `role_id`: `1 | 2 | 3`
- **Responses**: `200` (`Role updated successfully`), `400`, `401`, `403`, `404`, `500`
