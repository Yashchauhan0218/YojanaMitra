# YojanaMitra — Complete Project & Viva Explanation Guide

> **Purpose:** This document explains every part of **YojanaMitra**—how it is built, how each layer works, why specific architectural choices were made, and how to explain it clearly to a teacher or evaluator.

---

## 1. Project Overview & Problem Statement

**YojanaMitra** ("Scheme Friend") is a bilingual (**English & Hindi**) civic-tech web application that helps Indian citizens discover central and state government welfare schemes and check their eligibility accurately.

### The Core Problem It Solves
1. **Information Overload:** Government scheme rules are scattered across ministry portals and PDFs in complex legal language.
2. **Language & Accessibility Barriers:** Many citizens prefer **Hindi** or **voice input** rather than filling out long English forms.
3. **AI Hallucination Risk:** Pure LLM chatbots often invent fake scheme amounts, deadlines, or wrongly tell citizens they are eligible.

### YojanaMitra's Solution: Hybrid Architecture
YojanaMitra separates **decision-making** from **language understanding**:
* **Google Gemini (LLM)** is used *only* for understanding natural language (English/Hindi/Hinglish) and explaining results politely.
* A **Deterministic Rule Engine** makes the actual eligibility decision using verified rules stored in PostgreSQL—guaranteeing **zero hallucination** in eligibility verdicts.

---

## 2. Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend (Primary)** | **React 19 + TypeScript + Vite** (`frontend-react/`) | Fast SPA with client-side routing (`react-router-dom`) |
| **Frontend (Next.js)** | **Next.js 16 + TypeScript** (`frontend-next/`) | App Router alternative implementation |
| **Styling** | **Tailwind CSS v4** + **Lucide Icons** | Civic Editorial & Minimal Fintech design system |
| **Voice Input** | **Web Speech API** (`SpeechRecognition` / `webkitSpeechRecognition`) | Browser-native Hindi (`hi-IN`) & English (`en-IN`) voice-to-text |
| **Backend API** | **Node.js + Express.js** (`backend/`) | RESTful API server |
| **Validation & Security** | **Zod**, **Helmet**, **CORS**, **express-rate-limit** | Schema validation, security headers, rate limiting (150 req/15 min) |
| **Database & ORM** | **PostgreSQL** + **Prisma ORM (`@prisma/client`)** | Relational storage for schemes, criteria, sources, runs, and audit logs |
| **AI / LLM** | **Google Gemini (`@google/genai`, `gemini-2.5-flash`)** | Bilingual fact extraction & grounded natural-language explanations |
| **Deployment** | **Vercel** (Frontend) + **Render** (Backend) + **Neon** (PostgreSQL) | Cloud hosting with HTTPS |

---

## 3. System Architecture

```mermaid
flowchart LR
    U["Citizen (Browser / Voice / Text)"] --> FE["Frontend (React + Tailwind on Vercel)"]
    FE -->|"HTTPS JSON (/api/*)"| API["Express API Server (Render)"]

    subgraph Backend["YojanaMitra Backend (Node.js)"]
        API --> ZOD["Zod Request Validation"]
        ZOD --> EXT["Profile Extraction Service (Gemini + Regex Fallback)"]
        EXT --> ENG["Deterministic Rule Engine"]
        ENG --> EXP["Grounded Explanation Service (Gemini + Template Fallback)"]
    end

    ENG <-->|"Prisma ORM"| DB[("Neon PostgreSQL")]
    ENG -.->|"Fallback if DB offline"| MEM["verifiedSchemes.js (In-Memory)"]
```

---

## 4. How Each Core Component Works

### A. Deterministic Rule-Based Eligibility Engine (`backend/src/services/eligibility.service.js`)
Instead of letting an AI guess eligibility, every scheme has structured rules (`SchemeCriterion`) stored in the database.

1. **Supported Comparison Operators (9):**
   * `eq` (equals, case-insensitive for strings)
   * `neq` (not equals)
   * `gte` (`>=`), `gt` (`>`), `lte` (`<=`), `lt` (`<`)
   * `in` (value is inside an allowed list), `not_in` (value is not in a list)
   * `exists` (checks whether a profile field is present)

2. **Evaluation Flow (`evaluateSchemeEligibility`):**
   For each criterion of a scheme:
   * If the citizen's profile does **not** have that field (`undefined`, `null`, or `''`), it is placed in **`unknownCriteria`** (`evaluated: false`).
   * If the field is present and matches the rule, it goes into **`passedCriteria`**.
   * If it fails the rule, it goes into **`failedCriteria`**.

3. **Three Strict Output Statuses (`ELIGIBILITY_STATUS`):**
   * **`NOT_ELIGIBLE`**: At least one **mandatory** criterion is confirmed failed.
   * **`NEEDS_INFORMATION`**: No mandatory criteria failed, but at least one mandatory criterion is missing/unknown. *(Unknown data NEVER counts as eligible.)*
   * **`POTENTIALLY_ELIGIBLE`**: Every mandatory criterion is confirmed met.

> **Why "Potentially Eligible" instead of "Guaranteed"?**
> Final approval always depends on official physical/digital document verification by the administering government ministry.

---

### B. Hybrid AI Integration (`llm.service.js`, `extraction.service.js`, `explanation.service.js`)
Gemini (`gemini-2.5-flash` via `@google/genai`) is used in **three** places, always with strict guardrails and offline fallbacks:

1. **Natural Language Profile Extraction (`extractProfileFromText`):**
   * Converts free-form sentences like *"Main 25 saal ka kisan hoon UP se"* into structured JSON (`{ age: 25, occupation: "FARMER", state: "Uttar Pradesh" }`).
   * Validates AI output using a **Zod schema (`UserProfileSchema`)** so malformed values are rejected.
   * **Offline Fallback:** If `GEMINI_API_KEY` is missing or fails, a deterministic regex parser extracts age, gender, occupation, and Indian states automatically.

2. **Grounded Explanations (`generateGroundedExplanation`):**
   * Receives the **already-decided** status (`POTENTIALLY_ELIGIBLE`, `NOT_ELIGIBLE`, or `NEEDS_INFORMATION`) plus `passedCriteria`, `failedCriteria`, and `unknownCriteria`.
   * System prompt explicitly instructs Gemini: *"You DO NOT determine eligibility... Under no circumstances may you alter or contradict the status."*
   * **Offline Fallback:** `buildDeterministicExplanation()` builds a clear bilingual explanation directly from the rule labels and official portal URL.

3. **Conversational Assistant (`POST /api/chat`):**
   * Step 1: Extracts new facts and merges them into `currentProfile`.
   * Step 2: Runs `evaluateMultipleSchemes()` deterministically across all published schemes.
   * Step 3: Uses Gemini (or a structured bilingual template fallback) to present the matching schemes and ask for the most important missing field.

---

### C. Database Schema & Resilience (`backend/prisma/schema.prisma`)
The PostgreSQL database has **7 tables**:

1. **`Scheme`**: Core scheme metadata (`code`, bilingual `titleEn`/`titleHi`, `summaryEn`/`summaryHi`, `benefitsEn`/`benefitsHi`, `category`, `level` [`CENTRAL`/`STATE`], `state`, `status` [`DRAFT`/`PUBLISHED`/`ARCHIVED`], `sourceUrl`, `applicationUrl`, `verifiedAt`).
2. **`SchemeCriterion`**: Rule rows linked to `Scheme` (`field`, `operator`, `value` as JSON, `labelEn`, `labelHi`, `isMandatory`).
3. **`SchemeSource`**: Official government portal/gazette citations linked to `Scheme`.
4. **`UserProfile`**: Optional citizen profile storage (`age`, `gender`, `annualIncome`, `state`, `occupation`, `preferredLanguage`, etc.).
5. **`EligibilityRun`** & **`EligibilityRunScheme`**: Stores evaluation runs and per-scheme pass/fail/unknown snapshots.
6. **`AdminAuditLog`**: Tracks admin actions (`CREATE_SCHEME`, `PUBLISH_SCHEME`, `ARCHIVE_SCHEME`, etc.) with timestamps.

**Database Seeding & Fallback (`seed.js` & `scheme.service.js`):**
* `npm run prisma:seed` (`node prisma/seed.js`) is **idempotent**: it uses `prisma.scheme.upsert` on the unique `code` field, so running it multiple times updates records cleanly without duplicates.
* In `scheme.service.js`, `checkDatabaseConnection()` runs `SELECT 1`. If PostgreSQL is reachable, schemes come from PostgreSQL (`source: 'database'`). If the DB is unreachable, it automatically falls back to `VERIFIED_SCHEMES` in `backend/src/data/verifiedSchemes.js` (`source: 'in_memory_verified_cache'`).

---

### D. Bilingual & Voice Interface
* **Language Switching (`LanguageContext.tsx`):** Toggles the entire UI, scheme titles/summaries/benefits, criteria labels, and AI responses between English (`en`) and Hindi (`hi`).
* **Voice Recognition (`useVoiceRecognition.ts`):** Uses the browser's `SpeechRecognition` / `webkitSpeechRecognition` API with `recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN'`. Handles microphone permission errors (`not-allowed`), silence (`no-speech`), and browser compatibility gracefully. *(Requires HTTPS in production and a browser that supports Google's Web Speech service, such as Chrome or Edge.)*

---

### E. Security & Middleware (`backend/src/app.js`)
* **Helmet:** Sets secure HTTP response headers.
* **CORS:** Controls which frontend origins can call the backend.
* **Rate Limiting:** Limits each IP to **150 requests per 15 minutes** on `/api/*`.
* **Input Validation (`validate.js`):** Every POST/PATCH body is validated with **Zod** before reaching route logic.
* **Admin Authentication (`auth.js`):** Admin routes check the `x-admin-key` header against `ADMIN_API_KEY`.

---

## 5. Complete API Endpoints Reference

| Method & Path | Purpose |
| :--- | :--- |
| `GET /api/health` | Returns server uptime, PostgreSQL connection status (`SELECT 1`), and Gemini configuration status |
| `GET /api/schemes` | Lists `PUBLISHED` schemes with `search`, `category`, `state`, `limit`, and `offset` filters |
| `GET /api/schemes/categories` | Returns sorted list of distinct scheme categories |
| `GET /api/schemes/:idOrCode` | Fetches full details, criteria, and official sources for one scheme (by UUID or `code` like `APY`) |
| `POST /api/eligibility/check` | Checks a `profile` against a single `schemeId` (returns `{ evaluation, explanation }`) or all schemes (returns grouped `results`) |
| `POST /api/profile/extract` | Extracts structured profile fields from natural-language text |
| `POST /api/chat` | Conversational bilingual assistant: extracts profile → evaluates schemes → generates grounded reply |
| `GET /api/admin/schemes` | Lists all schemes (including `DRAFT` and `ARCHIVED`) for the Admin Portal |
| `POST /api/admin/schemes` | Creates a new scheme (requires `x-admin-key`) and logs to `AdminAuditLog` |
| `PATCH /api/admin/schemes/:id/status` | Updates scheme status (`DRAFT` / `PUBLISHED` / `ARCHIVED`) (requires `x-admin-key`) |
| `GET /api/admin/audit-logs` | Returns recent admin audit trail entries |

---

## 6. Frontend Pages & Design System

Designed with a **Civic Editorial + Minimal Fintech** visual language (`docs/design-system.md`):
* **Color Palette:** Forest Green (`#173F35`), Secondary Green (`#2F6B52`), Warm Ivory (`#F7F5EF`), Soft Sage (`#E8F0E8`), Muted Saffron (`#D99A42`), White Cards (`#FFFFFF`) with thin `#E3E7E1` borders.
* **Typography:** `Manrope` (headings), `Inter` (English body), `Noto Sans Devanagari` (Hindi script).

| Page | Route | What It Does |
| :--- | :--- | :--- |
| **Home Page** | `/` | Hero search bar (text + voice), quick-filter chips, 6 category shortcuts, featured schemes, 3-step How It Works, and trust section |
| **Schemes Directory** | `/schemes` | Searchable, filterable directory by keyword, category, and state with loading/empty states |
| **Scheme Details** | `/schemes/[id]` | Full scheme overview, benefits, mandatory rule-engine criteria, official portal links, and sticky **Check Your Eligibility** evaluator |
| **AI Voice Assistant** | `/assistant` | Chat + voice interface that builds the user's profile live and displays eligible / needs-info schemes side-by-side |
| **About & Trust** | `/about` | Displays live backend/DB/AI health status, core civic principles, and official government data sources |
| **Admin Portal** | `/admin` | Protected by admin key; allows creating schemes, changing publish status, and viewing audit logs |

---

## 7. Deployment Architecture

1. **Database — Neon (Managed PostgreSQL):**
   * Stores all 7 Prisma tables and seeded Government of India schemes.
   * Initialized using `npx prisma db push` and `npm run prisma:seed`.
2. **Backend — Render (Node.js Web Service):**
   * Runs `npm start` (`node src/index.js`) from `backend/`.
   * Connects to Neon via `DATABASE_URL` and Gemini via `GEMINI_API_KEY`.
3. **Frontend — Vercel:**
   * Builds `frontend-react/` (`npm run build` → `dist/`) with `VITE_API_URL=https://<backend-domain>/api` and serves it over HTTPS.

---

## 8. Likely Teacher / Viva Questions & Answers

**Q1. Why didn't you just send the user's query directly to Gemini/ChatGPT to check eligibility?**
> **Answer:** LLMs can hallucinate numbers, age limits, or income caps. In YojanaMitra, Gemini only extracts user facts and explains results in friendly Hindi/English. The actual pass/fail decision is computed by our **deterministic rule engine** (`eligibility.service.js`) against verified database rules.

**Q2. What happens if your Gemini API key stops working or hits a quota limit?**
> **Answer:** The app does not crash. `extraction.service.js` falls back to a regex-based parser, `explanation.service.js` falls back to `buildDeterministicExplanation()`, and `/api/chat` falls back to a structured bilingual template. Eligibility checking still works 100%.

**Q3. What happens if the PostgreSQL database is temporarily unreachable?**
> **Answer:** `scheme.service.js` runs `checkDatabaseConnection()` (`SELECT 1`). If it fails, it automatically falls back to the verified in-memory dataset (`verifiedSchemes.js`) so citizens can still browse schemes and check eligibility.

**Q4. What is the difference between `POTENTIALLY_ELIGIBLE` and `NEEDS_INFORMATION`?**
> **Answer:** If a user's profile satisfies all mandatory criteria, the status is `POTENTIALLY_ELIGIBLE`. If no criterion failed but some required field (like `annual_income` or `state`) wasn't provided yet, the status is `NEEDS_INFORMATION`—unknown data is never assumed to pass.

**Q5. How do you ensure API security and data integrity?**
> **Answer:** We use `helmet` for HTTP headers, `cors` for origin control, `express-rate-limit` (150 requests per 15 minutes), `zod` for strict request body validation, `x-admin-key` authentication for admin mutations, and `AdminAuditLog` to record every admin action.
