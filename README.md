# Cynbit Project Blueprint & Scope Intelligence Engine

An interactive, full-stack scope estimator, architecture-brief generator, and engineering lead triage platform built as a practical improvement prototype for **[cynbit.in](https://www.cynbit.in/)**.

## Key Features

- **Interactive Scope Builder (Client-Facing):**
  - Choose from Cynbit's four core tracks: *Autonomous AI Agents & Automation*, *Full-Stack Web & SaaS Development*, *Cloud Architecture & Real-Time Engines*, and *Technical SEO & Conversion Systems*.
  - Toggle 12 concrete functional modules with live cross-track recommendations.
  - Select engineering rigor tier (*MVP Launch*, *Growth Scale*, *Enterprise Architecture*) and cadence (*Standard* vs *Accelerated*).
  - Real-time server-computed **USD / INR** investment range, sprint roadmap, recommended tech stack, and **Cynbit Ecosystem Synergy** matching (*Revio*, *TenantEase*, *Cynbit Studio*, *BitElevate*).
- **Structured Blueprint Submission & Export:**
  - Client- and server-side **Zod** validation for lead capture.
  - Automated **0–100 Lead Qualification Score** (`Hot` / `Warm` / `Exploratory`) with transparent signals.
  - Unique tracking ID (`CYN-2026-XXXX`).
  - Instant export to **Markdown (`.md`)**, **JSON**, or **Print/PDF**.
- **Engineering Triage Dashboard (Internal):**
  - Aggregate KPI strip (total blueprints, pipeline value, avg lead score, hot leads).
  - Live search and status filters (`New`, `Reviewed`, `Qualified`, `Proposal Sent`).
  - Inline status transitions, internal reviewer note persistence (`PATCH /api/blueprints/:id`), and delete action (`DELETE /api/blueprints/:id`).

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons |
| Backend | Node.js (ESM), Express 5, TypeScript, Zod validation |
| Persistence | Atomic JSON file store (`server/data/blueprints.json`) with seeded realistic pipeline |
| Testing | Node built-in test runner (`node --test`) |

## Quick Start

```bash
npm install
npm run dev
```

- Web UI: `http://localhost:5173`
- API Server: `http://localhost:3001`

### Production Build & Run

```bash
npm run build
npm start
```

Express serves both the `/api/*` endpoints and the compiled React SPA from `dist/` on a single port (`PORT`, default `3001`).

### Automated Tests & Typecheck

```bash
npm run typecheck
npm run build
npm test
```

## API Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/catalog` | Service pillars, modules, tiers, paces, industries, FX rate |
| `POST` | `/api/estimate` | Authoritative server-side estimate, stack, roadmap & synergies |
| `GET` | `/api/blueprints` | List all submitted blueprints (newest first) |
| `POST` | `/api/blueprints` | Validate, score, persist, and return a new blueprint |
| `PATCH` | `/api/blueprints/:id` | Update workflow status or internal reviewer note |
| `DELETE` | `/api/blueprints/:id` | Delete a blueprint record |

## Deployment (Render / Railway)

This repo includes a `render.yaml` blueprint for single-service deployment:
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start`
- **Health Check:** `/api/health`

## Technical Report

See [TECHNICAL_REPORT.md](./TECHNICAL_REPORT.md) for the full problem statement, UX/developer audit of `cynbit.in`, architecture diagram, trade-offs, and results.
