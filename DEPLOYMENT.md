# Single-Repo Deployment Guide

This repository is already structured as a **unified monorepo**: one `package.json` builds and serves both the **React 19 + Vite frontend** (`src/` → `dist/`) and the **Express 5 + MongoDB Atlas backend** (`server/` → `dist-server/`) from a single port (`PORT`, default `3001`).

## 1. Push to GitHub
```powershell
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```
*(Your `.env` file is gitignored, so secrets are never pushed.)*

## 2. Deploy on Render (Recommended — 1 Service for Frontend + Backend)
1. Go to [render.com](https://render.com) → **New → Blueprint** (or **Web Service**).
2. Connect your GitHub repository. Render automatically reads `render.yaml`:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Health Check:** `/api/health`
3. Add the Environment Variable:
   - `MONGODB_URI` = your MongoDB Atlas connection string
4. Click **Deploy**. Your entire multi-page app + API will be live at one URL!

## 3. Deploy with Railway or Docker
Railway automatically detects `Dockerfile` (or runs `npm run build` → `npm start`). Just set `MONGODB_URI` in Railway Variables and deploy.

```powershell
docker build -t cynbit-blueprint .
docker run -p 3001:3001 --env-file .env cynbit-blueprint
```

## 4. Verify Live Deployment
Open:
- `<your-live-url>/` — Full animated multi-page Cynbit website
- `<your-live-url>/scope` — Interactive Scope Builder
- `<your-live-url>/triage` — Engineering Triage Dashboard
- `<your-live-url>/api/health` — Should return `"status": "ok"` and `"mongodb": { "connected": true }`

