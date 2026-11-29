# AI Design Workspace (FORMAS Concept Prototype)

> **Autonomous AI-Powered Architecture & Design Systems Workspace**  
> An independent engineering and design exploration demonstrating structured AI design-token synthesis, interactive component workspaces, and enterprise project telemetry.

[![Next.js](https://img.shields.io/badge/Next.js-14.2.15-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth_%26_PostgreSQL-3ECF8E?style=flat&logo=supabase)](https://supabase.com/)
[![Gemini API](https://img.shields.io/badge/Google_Gemini-3.8_Flash-4285F4?style=flat&logo=google)](https://ai.google.dev/)

---

### Project Identity & Disclaimer

> [!IMPORTANT]
> **Independent Portfolio Project:** This repository is an independent architectural portfolio project and concept prototype (`ai-design-workspace`). It is not an official product of, nor affiliated with, sponsored by, or endorsed by FORMAS or any commercial entity. All client names and case studies featured in demo seeds are fictional composites created strictly for UX and architectural demonstration.

---

## 1. Project Overview & Problem Statement

Traditional generative AI design tools predominantly generate raw markdown text or static raster images. Product design and engineering teams struggle to bridge the gap between creative AI ideation and deterministic design systems:

1. **Unstructured Output:** Large Language Models produce arbitrary suggestions that cannot be mapped directly into component code or tokens.
2. **Disconnected Telemetry:** Design assets are isolated from project management milestones, sprint tasks, and delivery schedules.
3. **Accessibility Blindness:** Generated color palettes frequently fail WCAG contrast ratios and accessibility guidelines.

**AI Design Workspace** bridges this gap. It synthesizes machine-generated design specifications into **strongly typed WCAG-calibrated design tokens**, interactive component hierarchies, and real-time project telemetry within a cohesive editorial aesthetic.

---

## 2. Core Features

### A. Executive Portfolio Dashboard
- **Real-Time Project Telemetry:** Aggregated metrics calculating active projects, in-review deliverables, completion percentages, and milestone progress.
- **Multi-Facet Search & Filtering:** Dynamic status tabs (`All`, `In Progress`, `Review`, `Ideation`, `Completed`), clickable taxonomy tag pills, full-text client/project search, and multi-attribute sorting (`Priority`, `Progress %`, `Deadline`, `Recently Updated`).
- **Adaptive Layout Modes:** Instant switching between an editorial high-density card grid and a compact execution list.

### B. AI Design Concept Studio
- **Multi-Engine Synthesis:** Server-side concept generation supporting **Google Gemini (3.8 Flash)**, **OpenAI (GPT-4o)**, and a deterministic **Mock Architectural Engine** fallback for zero-configuration offline exploration.
- **Structured Specification Engine:** Synthesizes complete design architectures in JSON conforming to strict schemas:
  - Brand identity, ethos, and tone-of-voice.
  - Primary persona definitions and technical literacy calibration.
  - WCAG AAA calibrated 5-tier color palettes with semantic role mappings.
  - Typography scales (heading, body, monospace ratios).
  - Responsive layout constraints and spatial density parameters.
  - Modular UI component specifications with editable props.

### C. Interactive Design Workspace
- **Live Component Canvas:** Interactive viewport previewing synthesized components (`DataTable`, `DataVisualization`, `MetricCard`, `FormControls`, `HeaderSection`, `NavigationSidebar`).
- **Layer Tree Navigator:** Interactive DOM hierarchy inspection for quick selection of layout elements.
- **Properties Inspector:** Live editing of component properties and design token overrides.
- **Undo / Redo History Stack:** Robust state-snapshot history manager supporting seamless canvas state rollbacks.
- **Dynamic Theming:** Context-aware styling adapting live canvas elements to synthesized palette tokens.

### D. Production-Grade Authentication & Security
- **Supabase SSR Authentication:** PKCE flow with secure HTTP-only cookie persistence via Next.js Edge Middleware.
- **Zero Client Secret Exposure:** API keys (Gemini, OpenAI, Supabase Service Role) reside strictly in server environments.
- **Protected Routes:** Edge Middleware safeguards `/dashboard`, `/studio`, and `/projects/*`, redirecting unauthenticated visitors with sanitized `next` return parameters.

---

## 3. Technology Stack

- **Framework:** [Next.js 14.2.15](https://nextjs.org/) (App Router, Server Components, Route Handlers)
- **Language:** [TypeScript 5.6.3](https://www.typescriptlang.org/) (Strict mode, zero unsafe casts)
- **Styling:** [Tailwind CSS 3.4.14](https://tailwindcss.com/) with custom editorial warm palette (`warm-50`, `charcoal-950`, `brand-orange`)
- **Icons:** [Lucide React 0.453.0](https://lucide.react.dev/)
- **Authentication:** [Supabase SSR 0.12.7](https://supabase.com/docs/guides/auth/server-side/nextjs) + [Supabase JS 2.119.0](https://supabase.com/docs/reference/javascript)
- **Database:** PostgreSQL on Supabase with Row-Level Security (RLS) and composite relational foreign keys
- **AI Integration:** Google Generative Language API (Gemini 3.8 Flash) & OpenAI Chat Completions API

---

## 4. Architecture & Data Flow

```mermaid
flowchart TD
    User["Authenticated User (Browser)"]

    subgraph Edge ["Next.js Edge Runtime"]
        MW["middleware.ts (Session Refresh & Route Guard)"]
    end

    subgraph AppServer ["Next.js App Router (Server-Side)"]
        DashPage["app/dashboard/page.tsx"]
        ProjPage["app/projects/[id]/page.tsx"]
        StudioPage["app/studio/page.tsx"]
        ApiConcept["app/api/ai/generate-concept/route.ts"]
        ApiProj["app/api/projects/route.ts"]
        Mapper["lib/data/project-mapper.ts (Type Harmonizer)"]
        AIService["lib/ai/concept-service.ts"]
    end

    subgraph External ["External Services"]
        SupaAuth["Supabase Auth (JWT / Cookies)"]
        SupaDB["Supabase PostgreSQL (RLS Enforced)"]
        GeminiAPI["Google Gemini 3.8 Flash API"]
    end

    User -->|HTTP Request| MW
    MW -->|Valid Session| DashPage
    MW -->|Valid Session| ProjPage
    MW -->|Valid Session| StudioPage
    MW -->|Unauthenticated| AuthRedirect["/login?next=..."]

    StudioPage -->|POST Design Prompt| ApiConcept
    ApiConcept -->|Server Call (Private Key)| GeminiAPI
    GeminiAPI -->|Structured JSON Spec| ApiConcept
    ApiConcept -->|Validated Concept| StudioPage

    DashPage --> Mapper
    ProjPage --> Mapper
    Mapper <-->|Composite FK & RLS| SupaDB
```

---

## 5. Database Schema & Row-Level Security

The database migration is located at [`supabase/migrations/0001_initial_schema.sql`](./supabase/migrations/0001_initial_schema.sql).

### Table Structure
- **`projects`**: Project workspace container (`id uuid`, `user_id uuid`, `slug`, `title`, `client jsonb`, `status`, `priority`, `deadline_date`, `tags text[]`).
  - Unique constraints: `(user_id, slug)` and composite `(id, user_id)`.
- **`milestones`**: Delivery checkpoints (`project_id`, `user_id`, `phase`, `due_date`, `is_completed`).
  - Composite FK: `(project_id, user_id) REFERENCES projects(id, user_id) ON DELETE CASCADE`.
- **`tasks`**: Granular engineering tasks (`project_id`, `user_id`, `status`, `priority`, `assignee`).
  - Composite FK: `(project_id, user_id) REFERENCES projects(id, user_id) ON DELETE CASCADE`.
- **`concepts`**: Synthesized AI design specs (`project_id`, `user_id`, `tokens jsonb`, `component_structure jsonb`, `raw_concept jsonb`).
  - Composite FK: `(project_id, user_id) REFERENCES projects(id, user_id) ON DELETE CASCADE`.

### Zero-Trust Isolation Architecture
1. **Composite Foreign Keys:** Child records cannot reference a project owned by another user, even if an attacker supplies their own `user_id`.
2. **Row-Level Security (RLS):** All four tables enforce `auth.uid() = user_id` across `SELECT`, `INSERT`, `UPDATE`, and `DELETE`.
3. **No Unauthenticated Leaks:** Anonymous access is strictly rejected with HTTP 401 / PostgreSQL error `42501`.

---

## 6. Local Installation & Setup

### Prerequisites
- Node.js `18.18+` or `20+`
- npm, pnpm, or yarn
- A Supabase account (free tier works out of the box)
- *(Optional)* Google Gemini API key from [Google AI Studio](https://aistudio.google.com/)

### Step 1: Clone Repository
```bash
git clone https://github.com/your-username/ai-design-workspace.git
cd ai-design-workspace
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Fill in your Supabase project parameters:
```env
# Sourced from your Supabase Dashboard: Project Settings > API
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-or-anon-key

# Optional: Google AI Studio key for live LLM synthesis
GEMINI_API_KEY=your-gemini-api-key
GEMINI_MODEL=gemini-3.8-flash

# Optional: OpenAI key
OPENAI_API_KEY=
```

> **Note:** If `GEMINI_API_KEY` is omitted, the application operates seamlessly in **Demo Mode**, utilizing the built-in deterministic Mock Architectural Engine.

### Step 4: Deploy Supabase Database Schema
1. Open your project on [Supabase Dashboard](https://supabase.com/dashboard).
2. Navigate to the **SQL Editor**.
3. Paste the contents of [`supabase/migrations/0001_initial_schema.sql`](./supabase/migrations/0001_initial_schema.sql) and click **Run**.
4. Verify in **Table Editor** that `projects`, `milestones`, `tasks`, and `concepts` are created with RLS enabled.

### Step 5: Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 7. Project Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Launches Next.js local development server with hot-reload |
| `npm run build` | Compiles optimized production build |
| `npm run start` | Starts Next.js production server |
| `npm run lint` | Runs ESLint analysis using `next/core-web-vitals` ruleset |
| `npx tsc --noEmit` | Runs full TypeScript compiler type check |

---

## 8. Current Implementation Status & Known Limitations

### What Is Live & Functional
- [x] Full Supabase Authentication lifecycle (Register, Login, Session Refresh, Sign Out).
- [x] Next.js Edge Middleware route guarding with URL sanitization.
- [x] Complete AI Concept Generation Studio supporting Gemini 3.8 Flash, OpenAI, and Mock Engine.
- [x] Live Interactive Design Workspace with component rendering, property inspection, and undo/redo history.
- [x] Executive Dashboard with multi-factor search, filtering, and sorting.
- [x] Relational PostgreSQL schema with composite ownership constraints and 16 RLS policies.
- [x] Bidirectional Data Mapper ([`lib/data/project-mapper.ts`](./lib/data/project-mapper.ts)) with runtime JSONB validation and dynamic metrics calculation.

### Current Limitations & Roadmap
- **In-Memory Active Service:** The current UI service ([`lib/data/projects-service.ts`](./lib/data/projects-service.ts)) operates against an in-memory repository seeded with 5 mock projects. While the Supabase database schema and domain mapper ([`lib/data/project-mapper.ts`](./lib/data/project-mapper.ts)) are fully built, connecting the frontend directly to the Supabase PostgREST queries is slated for the upcoming Phase 3B.
- **Dashboard Project Creation Modal:** Creating a new project currently occurs via API or seed. A dedicated "Create Project" modal in the dashboard UI is planned for Phase 3E.
- **Email Confirmation:** Standard Supabase projects require email verification for new accounts before login unless disabled in Supabase Auth settings.

---

## 9. License

This project is licensed under the [MIT License](./LICENSE).
