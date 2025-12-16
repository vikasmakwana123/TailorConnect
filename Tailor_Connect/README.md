# Tailor Connect

A simple Tailor & User management project (Express + MongoDB backend, React frontend).

---

## Project structure

- `backend/` — Express API (routes, controllers, models)
- `frontend/` — React app (Vite)

---

## Getting started (backend)

1. Install dependencies

```bash
cd backend
npm install
```

2. Environment variables (create a `.env` file in `backend/` with at least):

```
PORT=5000
MONGO_URI=<your-mongo-uri>
JWT_SECRET=<your-secret>
```

3. Run the server

```bash
# simple
node index.js
# or use nodemon (recommended during development)
npx nodemon index.js
```

Note: `package.json` currently has no `start` script defined — you can add one if desired.

---

## Backend API Routes

Base URL: `http://localhost:5000/api` (server in `index.js` mounts routes under `/api/users`)

### Users

#### POST /api/users/signup
Create a new user.

- Request body (JSON):

```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "secret123"
}
```

- Successful response (201):

```json
{
  "message": "User signed up successfully",
  "user": {
    "id": "<user-id>",
    "username": "johndoe",
    "email": "john@example.com"
  }
}
```

- Errors:
  - 400 Bad Request — missing fields
  - 409 Conflict — email already registered
  - 500 Server error

Example curl:

```bash
curl -X POST http://localhost:5000/api/users/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"johndoe","email":"john@example.com","password":"secret123"}'
```

#### POST /api/users/login
Authenticate an existing user.

- Request body (JSON):

```json
{
  "email": "john@example.com",
  "password": "secret123"
}
```

- Successful response (200):

```json
{
  "message": "Login successful",
  "token": "<jwt-token>",
  "user": {
    "id": "<user-id>",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

Notes:
- The JWT is created with `JWT_SECRET` and set to expire in 7 days.
- Errors: 400 (missing fields), 401 (invalid credentials), 500 (server error)

Example curl:

```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"secret123"}'
```

---

### Tailors

There is a `Tailor` Mongoose schema (`backend/models/TailorSchema.js`) with fields:

- `name`, `email`, `password`, `shopName`, `address`, `phoneNumber`, `whatsappNo`, `city`

At the moment, `backend/routes/TailorRoutes.js` is empty and there are no controller implementations for tailor-specific routes. If you want, I can implement standard endpoints (e.g. `POST /api/tailors/signup`, `POST /api/tailors/login`, `GET /api/tailors`) and document them here.

---

## Notes & TODOs / Known issues

- There are a few mismatches in the backend code that will prevent the server from running as-is:
  - `backend/index.js` imports `{UserSignupRoute}` from `./routes/UserRoutes.js` but the file exports a default router; also `app.use('/api/users', userRoutes);` references `userRoutes` which is not defined.
  - `backend/routes/UserRoutes.js` imports named functions (`SignupUser`, `loginUser`) but the controllers export a default `router` object. Either the route file should use the default `router` exported by controllers, or the controllers should export named handler functions instead.

I can fix these inconsistencies if you want — tell me whether you prefer:
- export handler functions from the controllers and keep `UserRoutes.js` as-is, or
- import the router from each controller and use it directly in `index.js` (easier for small apps).

---

## Frontend

See `frontend/README.md` (or `frontend/` files) for the React app. The frontend uses Vite and expects the backend API at e.g. `http://localhost:5000/api` — update your environment or constants accordingly.

---

## Contributing / Next steps

If you want, I can:
- Fix the route/controller export/import issues and add a `start` script
- Implement Tailor routes and their controllers
- Add tests or Swagger/OpenAPI docs for endpoints

---

If you'd like the README adjusted (more examples, Postman collection, or Swagger docs), tell me which parts to expand. ✅
