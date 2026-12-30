# Technical Report — Cynbit Project Blueprint & Scope Intelligence Engine

**Assessment:** Full Stack Developer Intern — Improve Cynbit's Website  
**Target Website:** [https://www.cynbit.in/](https://www.cynbit.in/)  
**Author:** Candidate Submission  
**Date:** December 2026

---

## 1. Executive Summary

After auditing **Cynbit Technologies' (`cynbit.in`)** offerings and conversion flow from both a user and developer perspective, I identified the highest-leverage improvement opportunity: **transforming the static project inquiry flow into an interactive, full-stack Project Blueprint & Scope Intelligence Engine.**

Instead of forcing prospective clients to describe complex AI, full-stack, or cloud initiatives in a blank textarea, the prototype guides them through structured scoping, computes real-time USD/INR estimates server-side, maps relevant Cynbit ecosystem synergies (*Revio*, *TenantEase*, *Cynbit Studio*, *BitElevate*), generates exportable architecture briefs, and routes pre-qualified records into a persistent **Engineering Triage Dashboard**.

---

## 2. Website Analysis & Problem Statement

### What Cynbit Does Well
- Clear positioning as a Jaipur-based AI automation, full-stack development, and cloud architecture partner.
- Strong product ecosystem (*Revio*, *TenantEase*, *Cynbit Studio*) and talent ecosystem (*BitElevate*).
- Thought-leadership hub (*The Architect's Digest*) covering AI agents, web engineering, and cloud strategy.

### Identified Friction Points

| Perspective | Observed Gap | Impact |
| --- | --- | --- |
| **User / Buyer** | Visitors lack immediate visibility into indicative pricing (USD/INR), realistic delivery timelines, and recommended architecture scope before reaching out. | High-intent leads hesitate or abandon when faced with a blank "Project Message" box. |
| **User / Buyer** | Prospective clients cannot easily tell when an existing Cynbit SaaS product (*Revio*, *TenantEase*, *Studio*) could accelerate their custom build. | Missed cross-sell and faster time-to-value opportunities. |
| **Developer / Team** | Static inquiry forms produce unstructured free-text payloads with no automated lead scoring, schema enforcement, or persistent internal triage workflow. | Slow manual qualification and repetitive discovery back-and-forth for engineers. |

---

## 3. Proposed Solution

The **Cynbit Project Blueprint & Scope Intelligence Engine** closes the entire client-to-engineering loop in one cohesive web application:

1. **Interactive Scope Builder (`ScopeBuilder.tsx`):**
   - Select from Cynbit's 4 core tracks (*AI Agents*, *Full-Stack App*, *Cloud & Real-Time*, *Growth & SEO*).
   - Toggle 12 modular capabilities with visual cost/week deltas and cross-track grouping.
   - Configure architectural rigor (*MVP Launch*, *Growth Scale*, *Enterprise Architecture*) and sprint cadence (*Standard* vs *Accelerated*).
2. **Authoritative Live Estimate Brief (`EstimatePanel.tsx` + `/api/estimate`):**
   - All pricing, timeline, roadmap, and synergy calculations execute on the backend to guarantee consistency and prevent client-side tampering.
   - Dual **USD / INR** currency toggle for both global and Indian clients.
   - Instant `.md` draft download before submitting personal details (value-first conversion).
3. **Structured Lead Capture & Scoring (`BriefModal.tsx` + `POST /api/blueprints`):**
   - Shared validation rules enforced via **Zod** on the server and HTML5 constraints on the client.
   - Deterministic **0–100 Lead Qualification Score** (`Hot` / `Warm` / `Exploratory`) analyzing scope value, module clarity, urgency, company context, work email domain, and brief depth.
   - Confirmation view with Tracking ID (`CYN-2026-XXXX`), Markdown/JSON export, and print-ready summary.
4. **Internal Engineering Triage Dashboard (`TriageDashboard.tsx`):**
   - Real-time KPI summary (Total Blueprints, Pipeline Value, Average Score, Hot Lead count).
   - Search, status filtering, expandable architecture details, inline status transitions (`PATCH`), internal reviewer notes (`PATCH`), and record deletion (`DELETE`).

---

## 4. Technical Stack & Architecture Choices

```mermaid
flowchart LR
    U[Prospective Client / Engineer] --> FE[React 19 + TypeScript + Vite SPA]
    FE -->|POST /api/estimate| API[Express 5 REST API + Zod]
    FE -->|GET/POST/PATCH/DELETE /api/blueprints| API
    API --> EST[Estimator & Lead-Scoring Engine]
    API --> STORE[(Atomic JSON Persistence)]
```

### Why These Choices?
- **React 19 + TypeScript + Vite 6 + Tailwind CSS v4:** Fast developer feedback, strict end-to-end typing, minimal runtime bundle, and zero unnecessary client state complexity.
- **Express 5 + Zod:** Mature, lightweight REST API with declarative input validation, clear 400 error payloads, security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`), and in-memory submission rate limiting.
- **Atomic JSON File Store (`write tmp → rename`):** Zero native C++ dependencies (avoids Windows/container build failures common with native SQLite addons), deterministic seeded demo data on first boot, and a clean repository interface (`store.ts`) ready to swap directly to PostgreSQL or SQLite in production.
- **Single-Service Production Serving:** `npm run build && npm start` compiles both the Vite SPA (`dist/`) and Express server (`dist-server/`) so the entire full-stack app deploys to one live URL with zero CORS friction.

---

## 5. Verification & Results

- **Type Safety:** Verified cleanly across both client (`tsconfig.json`) and server (`tsconfig.server.json`) with strict TypeScript enabled.
- **Automated Unit Tests (`tests/estimator.test.mjs`):** Validates:
  - AI Agents Growth estimate math, USD/INR conversion, confidence level, and 4-phase roadmap generation.
  - Accelerated cadence cost increase & timeline compression.
  - Automatic *TenantEase*, *Revio*, and *Cynbit Studio* synergy detection.
  - High-intent enterprise lead scoring (`Hot`, score ≥ 75).
- **Production Build:** Single-command `npm run build` produces optimized static assets and compiled ESM backend.
- **Accessibility & UX:** Keyboard-focusable controls (`focus-visible`), semantic landmarks, ARIA roles/labels (`aria-pressed`, `aria-expanded`, `role="dialog"`), responsive grid layout across mobile/tablet/desktop, and print stylesheet support.

---

## 6. Future Production Enhancements

1. **Database Upgrade:** Swap `server/store.ts` to PostgreSQL (with Drizzle ORM or Prisma) for multi-instance horizontal scaling.
2. **Authentication & Roles:** Protect `/api/blueprints` triage endpoints with OAuth / JWT RBAC so only Cynbit engineers can view or mutate client submissions.
3. **LLM-Assisted Brief Expansion:** Optionally connect the structured blueprint payload to Gemini/OpenAI APIs to draft tailored technical risks and acceptance criteria from the user's free-text goal.
4. **Automated Notifications:** Trigger Slack, email (`opportunities@cynbit.in`), or CRM (HubSpot) webhooks upon `Hot` (75+) submissions.
