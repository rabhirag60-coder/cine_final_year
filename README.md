# CineSense – Smart Movie Recommendation Platform

A MERN-stack web app that recommends movies based on user mood, preferences, and ratings. Built for final-year project demonstration.

**Tech stack:** MongoDB, Express.js, React (Vite), Node.js.

---

## Prerequisites

- **Node.js** (v18 or later)
- **MongoDB** (local installation or MongoDB Atlas account)

---

## Setup

### 1. Clone and install

```bash
cd project
npm install --prefix server
npm install --prefix client
```

### 2. Environment variables

**Server** – copy `server/.env.example` to `server/.env` and set:

- `MONGO_URI` – MongoDB connection string (e.g. `mongodb://localhost:27017/cinesense` or your Atlas URL)
- `JWT_SECRET` – any long random string for signing tokens

**Client** (optional) – copy `client/.env.example` to `client/.env` if the API runs on a different host/port. Default is `http://localhost:5000`.

### 3. Seed the database

From the project root:

```bash
cd server
npm run seed
npm run seed:users
```

- **Movies:** Inserts 12 sample movies so recommendations work.
- **Users:** Creates three demo accounts (if they don’t already exist).

---

## Run the app

**Terminal 1 – backend:**

```bash
cd server
npm run dev
```

Server runs at `http://localhost:5000`.

**Terminal 2 – frontend:**

```bash
cd client
npm run dev
```

Open the URL shown (e.g. `http://localhost:5173`).

---

## Demo accounts

After running `npm run seed:users` in `server`:

| Role       | Email              | Password   |
|-----------|--------------------|------------|
| Admin     | admin@demo.com     | password123 |
| Moderator | moderator@demo.com| password123 |
| User      | user@demo.com     | password123 |

---

## Demo flow for evaluators

1. **User flow**
   - Register a new user or log in as `user@demo.com` / `password123`.
   - Go to **Recommend** → choose a mood → **Get recommendations**.
   - Rate movies (stars) and add some to **Watchlist**.
   - Open **Watchlist** and **History** to see saved data.

2. **Admin**
   - Log in as `admin@demo.com` / `password123`.
   - Open **Admin** (link in nav).
   - **Dashboard:** view user/movie/recommendation counts.
   - **Users:** change a user’s role (e.g. to moderator).
   - **Movies:** add a movie (form), delete a movie.

3. **Moderator**
   - Log in as `moderator@demo.com` / `password123`.
   - Open **Moderator** (link in nav).
   - **Dashboard:** recommendation and rating stats, breakdown by mood.
   - **Recommendation logs:** view all logs, expand to see movies.
   - **All ratings:** view every rating; use **Remove** for inappropriate ones.

---

## Project structure

```
project/
├── client/          # React (Vite) frontend
│   └── src/
│       ├── api/         # API helper
│       ├── components/  # Layout, MovieCard, ProtectedRoute
│       ├── context/     # AuthContext
│       └── pages/       # Home, Login, Register, Recommend, etc.
├── server/          # Express backend
│   ├── config/      # DB connection
│   ├── middleware/   # auth (JWT, role)
│   ├── models/      # User, Movie, Recommendation
│   ├── routes/      # auth, users, movies, recommendations, admin, moderator
│   ├── seed/        # seedMovies.js, seedUsers.js
│   └── server.js
├── project_spec.txt
└── README.md
```

---

## API overview

- **Auth:** `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- **Users:** `GET/PUT /api/users/me`, watchlist, ratings
- **Movies:** `GET /api/movies`, `GET /api/movies/:id`
- **Recommendations:** `POST /api/recommendations` (body: `{ mood }`), `GET /api/recommendations`
- **Admin:** `GET /api/admin/analytics`, users, movies (CRUD) – admin only
- **Moderator:** `GET /api/moderator/analytics`, recommendations, ratings; `DELETE /api/moderator/ratings` – moderator only

---

## Troubleshooting

- **“Not authorized” / 401:** Log in again; token may have expired.
- **Empty recommendations:** Run `npm run seed` in `server` to add movies.
- **Cannot connect to MongoDB:** Check `MONGO_URI` in `server/.env` and that MongoDB is running (or Atlas is reachable).
- **CORS or network errors:** Ensure backend runs on the port set in `client`’s `VITE_API_URL` (default 5000).
