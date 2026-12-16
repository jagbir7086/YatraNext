# YatraNext (MERN Stack)

YatraNext is a full-stack travel discovery, hotel search, and trip booking application built with MongoDB, Express, React (Vite), and Node.js.

## Project Structure

- `client/` — React + Vite frontend (deployable to Vercel)
- `server/` — Express + Mongoose REST API (deployable to Render / Railway / Fly.io)
- `vercel.json` — Vercel frontend build and SPA routing configuration
- `render.yaml` — Render backend service blueprint

## Local Development

1. Install dependencies:
   ```bash
   npm run install:all
   ```
2. Configure environment variables:
   - Copy `server/.env.example` to `server/.env` and set `MONGO_URI` and `JWT_SECRET`.
   - Copy `client/.env.example` to `client/.env`.
3. Run both frontend and backend:
   ```bash
   npm start
   ```

## Deployment Guide

### 1. Database (MongoDB Atlas)
1. Create a free cluster on MongoDB Atlas and get your connection string (`MONGO_URI`).

### 2. Backend (`server/` on Render or Railway)
1. Deploy the `server` directory (or use `render.yaml` as a Render Blueprint).
2. Set environment variables:
   - `MONGO_URI` — MongoDB Atlas connection string
   - `JWT_SECRET` — Random secret string for signing auth tokens
   - `CLIENT_URL` — Your deployed Vercel frontend URL (e.g., `https://yatranext.vercel.app`)
   - `ALLOW_VERCEL_PREVIEWS` — Optional (`true` if you want Vercel preview URLs allowed)
   - `RAPIDAPI_KEY` / `RAPIDAPI_HOST` — Optional (falls back to curated demo hotels if omitted)
3. Verify `https://<your-backend-url>/api/health` returns `{"status":"OK", ...}`.

### 3. Frontend (`client/` on Vercel)
1. Import the repository root into Vercel (`vercel.json` handles `client/dist` build & SPA rewrites automatically).
2. Set the environment variable in Vercel:
   - `VITE_API_URL` = `https://<your-backend-url>/api`
3. Deploy and redeploy if you add `VITE_API_URL` after the first build.
