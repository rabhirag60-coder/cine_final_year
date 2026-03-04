## Deployment Guide – CineSense (MERN)

This guide explains how to deploy **CineSense** using:

- **MongoDB Atlas** – database
- **Render** – backend (`server/`)
- **Vercel** – frontend (`client/`)

It assumes your code is already pushed to GitHub.

---

## 1. Prepare MongoDB Atlas (database)

1. Go to `https://www.mongodb.com/atlas` and create / log into your account.
2. Create a **free Shared Cluster** (M0 is enough).
3. Create a **database user** with username + strong password.
4. Under **Network Access**, add IP:
   - For quick setup, you can allow `0.0.0.0/0` (all IPs) – acceptable for a student project.
5. In **Database** → your cluster → **Connect** → **Connect your application**:
   - Copy the connection string, e.g.
     - `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/CineSense?retryWrites=true&w=majority`
   - Replace `<username>` and `<password>` with the user you created.
6. This connection string will be used as `MONGO_URI` on Render.

---

## 2. Configure backend for CORS (Render)

The backend already uses this CORS configuration in `server/server.js`:

```js
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  }),
);
```

- Locally, it will allow `http://localhost:5173`.
- On Render, you will set `FRONTEND_URL` to your **Vercel** frontend URL (e.g. `https://cinesense.vercel.app`).
- You **do not** need to hard-code URLs in code; just update env vars on Render.

---

## 3. Deploy backend to Render

### 3.1 Create the service

1. Go to `https://render.com` and sign in (GitHub login is easiest).
2. Click **New +** → **Web Service**.
3. Connect your **GitHub repo** that contains this project.
4. Select the **root** of this project repo.
5. Set the **Name**, e.g. `cinesense-backend`.
6. For **Root Directory** (if shown), select `server` or set:
   - Root directory: `server`
7. Environment:
   - Runtime: **Node**

### 3.2 Build & start commands

Render will run commands inside the `server/` folder:

- **Build Command**:
  - `npm install`
- **Start Command**:
  - `npm start`

You already have in `server/package.json`:

- `"start": "node server.js"`

Render will assign a port (e.g. `10000`) and set `PORT` automatically; `server.js` already reads `process.env.PORT || 5000` so no change needed.

### 3.3 Environment variables on Render

In the Render service settings → **Environment** → **Environment Variables**, add:

- `MONGO_URI` – your Atlas connection string.
- `JWT_SECRET` – any long random string (used for JWT signing).
- `TMDB_API_KEY` – your TMDB API key.
- `FRONTEND_URL` – your Vercel frontend URL (e.g. `https://cinesense.vercel.app`).

(Render sets `PORT` itself; you don’t need to add it.)

Then click **Save** and **Deploy** (or Trigger Deploy).

After deploy, you’ll get a backend URL like:

- `https://cinesense-backend.onrender.com`

You’ll use this URL in your frontend’s `VITE_API_URL`.

---

## 4. Deploy frontend to Vercel

### 4.1 Prepare client config

The frontend uses `VITE_API_URL` as the **backend origin only** (no path):

- **Correct:** `https://cine-final-year-api.onrender.com` or `http://localhost:5000`
- **Wrong:** `https://cine-final-year-api.onrender.com/api` (would cause `/api/api/auth/...` and 404)

The client adds `/api/...` to this base, so use the Render URL **without** `/api`. If you accidentally include `/api`, the client will strip it.

Locally: `VITE_API_URL=http://localhost:5000` in `client/.env`.  
On Vercel: set `VITE_API_URL` to your Render backend URL (e.g. `https://cine-final-year-api.onrender.com`).

### 4.2 Deploy

1. Go to `https://vercel.com` and sign in with GitHub.
2. Click **New Project** → import your GitHub repo.
3. When asked for the project:
   - Root directory: `client`
4. Framework preset: **Vite** / **React** (Vercel should detect it).
5. **Build & output settings**:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`

### 4.3 Environment variables on Vercel

In the Vercel project → **Settings** → **Environment Variables**:

- Add `VITE_API_URL` with the Render backend **origin only** (no `/api`), e.g.:
  - `https://cine-final-year-api.onrender.com`

Redeploy the project (Vercel usually redeploys automatically when env vars change, or you can trigger a new deployment).

Your frontend URL will look like:

- `https://cinesense.vercel.app` (or similar)

Copy this URL and ensure **Render’s** `FRONTEND_URL` is set to the same value.

---

## 5. CORS and common issues

### 5.1 CORS setup

Backend CORS is:

```js
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  }),
);
```

Check:

- On **Render**: `FRONTEND_URL` = your Vercel URL (no trailing slash), e.g. `https://cinesense.vercel.app`.
- On **local dev**:
  - Run server on `http://localhost:5000`
  - Run client on `http://localhost:5173`
  - CORS will accept `http://localhost:5173` by default.

If you see CORS errors in the browser console:

- Confirm `VITE_API_URL` in Vercel points to the **Render** URL.
- Confirm `FRONTEND_URL` on Render matches the **Vercel** URL.

### 5.2 Mixed content / HTTPS

- Both Vercel and Render serve over **HTTPS** by default.
- Make sure `VITE_API_URL` uses `https://` (not `http://`) when pointing to Render.

---

## 6. Overview of final URLs

- **Frontend (Vercel)**: e.g. `https://cinesense.vercel.app`
  - Uses `VITE_API_URL` env var to call backend.
- **Backend (Render)**: e.g. `https://cinesense-backend.onrender.com`
  - Uses:
    - `MONGO_URI` (Atlas)
    - `JWT_SECRET`
    - `TMDB_API_KEY`
    - `FRONTEND_URL` (Vercel URL) for CORS

---

## 7. Quick checklist

1. MongoDB Atlas cluster created, `MONGO_URI` tested.
2. Render:
   - Service created from `server/`.
   - Env vars set: `MONGO_URI`, `JWT_SECRET`, `TMDB_API_KEY`, `FRONTEND_URL`.
3. Vercel:
   - Project created from `client/`.
   - Env var set: `VITE_API_URL` = Render backend URL.
4. Visit frontend URL:
   - Try register / login.
   - Get recommendations.
   - Admin and Moderator dashboards should load without CORS errors.

