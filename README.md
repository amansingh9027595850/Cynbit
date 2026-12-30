<div align="center">

# CYNBIT — Blueprint & Scope Intelligence Engine

**Full Stack Developer Intern Assessment · Website Analysis & Working Prototype for [`cynbit.in`](https://www.cynbit.in/)**

![React](https://img.shields.io/badge/React-19-0B555B?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-1F5689?style=for-the-badge&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-14191A?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-15803D?style=for-the-badge&logo=mongodb&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-8F6309?style=for-the-badge)

[**Quick Start**](#-quick-start) · [**Where We Improved**](#-challenge-overview--where-we-improved) · [**Pages & Routes**](#-multi-page-application-routes) · [**API Reference**](#-complete-api-reference) · [**Deploy Guide**](./DEPLOYMENT.md) · [**Technical Report**](./TECHNICAL_REPORT.md)

</div>

---

## 🎯 Challenge Overview & Where We Improved

> **Assignment:** Analyze Cynbit's existing website from both a **user** and **developer** perspective, identify a meaningful improvement, and implement it as a working full-stack prototype.

### Problem Found on `cynbit.in`
- **User Perspective:** High-intent visitors exploring AI automation, full-stack web dev, cloud systems, or SEO face a **blank "Project Message" contact box** with no upfront pricing (USD/INR), no realistic timeline, and no guidance on whether Cynbit's proprietary SaaS products (*Cynbit Studio*, *Revio*, *TenantEase*) can accelerate their build.
- **Developer Perspective:** Static inquiry forms yield **unstructured free-text payloads** with no server-side validation, no automated lead qualification/scoring, no database persistence for follow-up workflows, and no internal triage dashboard for the engineering team.

### Before vs. After — Our Meaningful Improvement

| Area | Existing `cynbit.in` Flow | Our Prototype Improvement |
| --- | --- | --- |
| **Project Discovery** | Blank contact form textarea | **Interactive Scope Builder (`/scope`)** with 1-click presets (*Startup MVP*, *AI Support Agent*, *PropTech Portal*, *Enterprise Cloud*), searchable module cards, and live USD/INR toggling |
| **Pricing & Timeline** | Unknown until after a call | **Server-authoritative estimator (`POST /api/estimate`)** with itemized ledger, visual budget allocation bar, pod size, and interactive **P1–P4 Sprint Roadmap** |
| **SaaS Cross-Sell** | Static product mentions | **Automatic Ecosystem Synergy Engine** pairing scopes with *Revio*, *TenantEase*, *Cynbit Studio*, or *BitElevate* |
| **Lead Handoff** | Unscored free-text email | **Deterministic 0–100 Lead Qualification Score** (`Hot` / `Warm` / `Exploratory`) + downloadable **`.md` / `.json` / Print** briefs + `Copy Spec` |
| **Internal Operations** | Manual inbox sorting | **Engineering Triage Dashboard (`/triage`)** with KPI cards, search/filter, expandable specs, inline status updates, and persistent reviewer notes |
| **Persistence & Forms** | Static / disconnected | **Live MongoDB Atlas database** storing blueprints, contact inquiries, career applications, and newsletter subscribers |
| **Brand Experience & UX** | Standard page interactions | **Multi-page animated React Router app** matching Cynbit's teal/gold bento identity with Framer Motion transitions, floating dropdowns, *The Architect's Digest* subscribe modal, and scroll-reveal animations |

---

## 🏗 System Architecture

```mermaid
flowchart LR
    U[Visitor / Engineer] --> FE[React 19 + Vite + Framer Motion SPA]
    FE -->|POST /api/estimate| API[Express 5 REST API + Zod Validation]
    FE -->|CRUD /api/blueprints| API
    FE -->|POST /api/contacts| API
    FE -->|POST /api/applications| API
    FE -->|POST /api/newsletter| API
    API --> EST[Pricing, Roadmap & Lead-Scoring Engine]
    API --> DB[(MongoDB Atlas · cynbit_blueprint)]
```

---

## 🗺 Multi-Page Application Routes

| Route | Page | Key Interactive Capability |
| --- | --- | --- |
| `/` | **Home (Bento Showcase)** | *Custom IT infrastructure*, *Proprietary SaaS suite*, *Human-centric impact*, *Four domains & animated counters*, Delivery Process, Case Studies, FAQ Accordion, CTA |
| `/scope` | **Scope Builder** | 1-click presets, track selector, searchable/filterable 12 modules, tier & cadence selector, budget bar, P1–P4 roadmap tabs, USD/INR switch, Brief submission modal |
| `/triage` | **Engineering Triage** | KPI pipeline strip, search/status filters, expandable blueprint details, inline status transitions (`PATCH`), reviewer notes, delete (`DELETE`), `.md` export |
| `/story` | **Our Story** | Timeline + floating animated telemetry node visual |
| `/team` | **Our Team** | Leadership cards + floating animated visual |
| `/careers` | **Careers** | `20 LIVE OPENINGS` hero + interactive **Apply Now modal** → MongoDB `applications` |
| `/impact` | **Social Impact** | Manav Seva Trust partnership + animated impact stats |
| `/expertise` | **Services Hub** | 4 technical domains linked straight into pre-selected `/scope` tracks |
| `/bitelevate` | **BitElevate Program** | Remote internship tracks & sprint workflow |
| `/blog` | **The Architect's Digest** | Articles + newsletter signup → MongoDB `newsletter` |
| `/contact` | **Contact** | Validated inquiry form → MongoDB `contacts` + direct Scope Builder CTA |

> **Global Modal:** Clicking **JOIN US** (Navbar) or **JOIN THE NEWSLETTER →** (Footer) opens the animated **Architect's Digest** subscribe modal with the *"YOU'RE IN THE LOOP."* confirmation screen backed by MongoDB.

---

## 📡 Complete API Reference

**Base URL (Local):** `http://localhost:3001`  
**Security & Validation:** All `POST`/`PATCH` payloads are strictly validated with **Zod**, rate-limited in memory, and returned with security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).

| Method | Endpoint | Purpose | MongoDB Collection |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Server health + live MongoDB Atlas connection state | — |
| `GET` | `/api/catalog` | Service pillars, 12 modules, tiers, paces, industries & FX rate | — |
| `POST` | `/api/estimate` | Authoritative USD/INR estimate, stack, synergies & sprint roadmap | — |
| `GET` | `/api/blueprints` | List all submitted project blueprints (newest first) | `blueprints` |
| `POST` | `/api/blueprints` | Validate, score (0–100), and persist a new blueprint | `blueprints` |
| `PATCH` | `/api/blueprints/:id` | Update triage `status` or `internalNote` | `blueprints` |
| `DELETE` | `/api/blueprints/:id` | Delete a blueprint record (`204 No Content`) | `blueprints` |
| `GET` | `/api/contacts` | List saved contact inquiries | `contacts` |
| `POST` | `/api/contacts` | Save a contact page inquiry | `contacts` |
| `GET` | `/api/applications` | List submitted career/BitElevate applications | `applications` |
| `POST` | `/api/applications` | Save a new job/internship application | `applications` |
| `GET` | `/api/newsletter` | List newsletter subscribers | `newsletter` |
| `POST` | `/api/newsletter` | Subscribe an email (idempotent if already subscribed) | `newsletter` |

<details>
<summary><strong>Click to expand example API requests & responses</strong></summary>

### `GET /api/health`
```json
{
  "status": "ok",
  "service": "cynbit-blueprint-engine",
  "mongodb": {
    "connected": true,
    "readyState": 1,
    "database": "cynbit_blueprint"
  },
  "timestamp": "2026-12-30T07:31:44.647Z"
}
```

### `POST /api/estimate`
Request:
```json
{
  "pillarId": "ai-agents",
  "moduleIds": ["llm-rag", "admin-analytics"],
  "tierId": "growth",
  "paceId": "standard"
}
```
Response (abbreviated):
```json
{
  "minCostUSD": 9900,
  "targetCostUSD": 11000,
  "maxCostUSD": 12700,
  "estimatedWeeks": 8,
  "recommendedTeamSize": 3,
  "confidenceLabel": "High",
  "synergies": [{ "product": "Cynbit Studio", "benefit": "..." }]
}
```

### `POST /api/blueprints`
```json
{
  "currencyPreference": "USD",
  "scope": {
    "pillarId": "ai-agents",
    "moduleIds": ["llm-rag"],
    "tierId": "mvp",
    "paceId": "standard"
  },
  "lead": {
    "fullName": "Priya Sharma",
    "email": "priya@acme.io",
    "company": "Acme Ops",
    "industry": "SaaS & Technology",
    "message": "Need a grounded RAG assistant integrated with Slack."
  }
}
```

### `PATCH /api/blueprints/CYN-2026-1042`
```json
{
  "status": "Qualified",
  "internalNote": "Strong fit — schedule architecture discovery call."
}
```

### `POST /api/newsletter`
```json
{
  "email": "architect@company.com"
}
```

</details>

---

## ⚡ Quick Start

### 1. Configure Environment
Copy `.env.example` to `.env` and add your MongoDB Atlas URI:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/cynbit_blueprint?retryWrites=true&w=majority
PORT=3001
```

### 2. Install & Run Development (Frontend + Backend)
```bash
npm install
npm run dev
```
*(On Windows PowerShell with script restrictions, use `npm.cmd` instead of `npm`.)*

- **Frontend UI:** `http://localhost:5173`
- **Backend API:** `http://localhost:3001`
- **Health Check:** `http://localhost:3001/api/health`

### 3. Production Build & Tests
```bash
npm run typecheck
npm run build
npm test
npm start
```

---

## 🧰 Tech Stack & Repository Layout

```text
c:\Users\singh\Cybnit\
├── server/
│   ├── index.ts          # Express 5 API, Zod validation, rate limiter, SPA static serving
│   ├── db.ts             # MongoDB Atlas connection via Mongoose
│   ├── models.ts         # Blueprint, Contact, Application & Newsletter schemas
│   ├── estimator.ts      # Authoritative pricing, roadmap, synergy & lead-score engine
│   ├── store.ts          # MongoDB CRUD & first-boot sample seeding
│   └── data/catalog.ts   # Service tracks, 12 modules, tiers, paces & industries
├── src/
│   ├── App.tsx           # React Router multi-page shell + AnimatePresence transitions
│   ├── components/       # Navbar, CynbitShowcase, ScopeBuilder, EstimatePanel,
│   │                     # BriefModal, NewsletterModal, TriageDashboard, Footer, MotionPrimitives
│   ├── pages/            # Story, Team, Careers, Impact, Expertise, BitElevate, Blog, Contact
│   └── lib/              # Typed API client & USD/INR + Markdown brief exporters
├── tests/
│   └── estimator.test.mjs# Automated Node test suite (5/5 passing)
├── render.yaml           # 1-click full-stack Render deployment blueprint
├── vercel.json           # SPA rewrite config
├── Dockerfile            # Multi-stage production container
├── DEPLOYMENT.md         # Step-by-step live deployment guide
└── TECHNICAL_REPORT.md   # Formal assessment report
```

---

## 🚀 Deployment

This project is a **single unified monorepo**: one `npm run build && npm start` builds and serves both frontend and backend from a single URL. See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for one-click **Render**, **Railway / Docker**, and **Vercel** instructions.

---

<div align="center">

**Built for Cynbit Technologies · Pratap Nagar, Jaipur, Rajasthan 302033**  
[opportunities@cynbit.in](mailto:opportunities@cynbit.in) · [cynbit.in](https://www.cynbit.in/)

</div>
