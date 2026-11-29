# VEYNT

### Build beyond limits.

**VEYNT** is an AI-powered design workspace built to simplify the process of turning ideas into structured digital experiences.

It brings together project organization, AI-assisted concept generation, and a dedicated design studio in one workspace — with the goal of making the journey from an initial idea to a working design more intuitive.

> An independent project exploring the intersection of AI engineering, full-stack development, and modern product design.

---

## Overview

Creating a digital product often involves switching between multiple tools for planning, brainstorming, organizing, and designing.

VEYNT explores a more unified approach.

The platform provides a workspace where users can organize projects, explore concepts with AI assistance, and work within a dedicated studio environment.

## Features

- **AI-assisted concept generation** — Explore and develop ideas using integrated AI model support.
- **Project workspace** — Organize projects and access individual project workspaces.
- **Design studio** — A dedicated environment for viewing and exploring design concepts.
- **Authentication** — User registration, login, session handling, and protected application routes through Supabase.
- **Responsive interface** — A modern interface built with reusable components.
- **AI provider flexibility** — Supports configurable Gemini and OpenAI integrations, alongside a mock mode for development.

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js |
| Frontend | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide |
| Authentication | Supabase Auth |
| Database foundation | Supabase / PostgreSQL |
| AI integration | Google Gemini, OpenAI |
| Code quality | ESLint |

## Project Structure

```text
VEYNT/
├── app/
│   ├── dashboard/
│   ├── login/
│   ├── projects/
│   ├── studio/
│   └── api/
├── components/
│   ├── dashboard/
│   └── preview/
├── lib/
│   ├── data/
│   └── supabase/
├── supabase/
│   └── migrations/
├── public/
├── .env.example
└── package.json
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- npm
- Git
- A Supabase project
- An optional Gemini or OpenAI API key for AI-powered functionality

### 1. Clone the repository

```bash
git clone https://github.com/Baldeepsinghpng/VEYNT.git
cd VEYNT
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root using `.env.example` as a reference.

Configure the required Supabase URL and publishable key, and add the AI provider key if you want to use the corresponding AI integration.

**Never commit `.env.local` or expose private API keys.**

### 4. Configure Supabase

Create a Supabase project and apply the SQL migration:

```text
supabase/migrations/0001_initial_schema.sql
```

The migration defines the initial database structure and Row Level Security policies.

Configure the Supabase authentication settings, including the appropriate application and redirect URLs.

### 5. Run the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Environment Variables

Refer to `.env.example` for the exact variable names expected by the application.

Typical configuration includes:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser-safe Supabase publishable key |
| `GEMINI_API_KEY` | Google Gemini integration |
| `OPENAI_API_KEY` | OpenAI integration |

Only configure the AI provider credentials you intend to use. Keep private credentials on the server side.

## Current Development Status

VEYNT is an actively developed project.

The current implementation includes the application interface, authentication flow, protected routes, initial database schema, and AI integration foundations.

**Development note:** The project data layer still uses an in-memory service in parts of the application. Full Supabase-backed project persistence and related workflows remain under development.

## Roadmap

- [ ] Complete Supabase-backed project persistence
- [ ] Implement project creation and management workflows
- [ ] Connect persistent concept and milestone storage
- [ ] Improve AI-generated design workflows
- [ ] Expand studio editing capabilities
- [ ] Improve validation, testing, and error handling
- [ ] Prepare for production deployment

## Why VEYNT?

VEYNT is an exploration of how intelligent tools can make the creative and technical process of building digital products more accessible.

The project is also a practical learning experience in full-stack engineering, authentication, database design, AI integration, and product development.

## Contributing

Suggestions, feedback, and contributions are welcome.

If you find an issue or have an idea for improvement, feel free to open an issue or submit a pull request.

## License

A license has not yet been specified. Please check this repository for future licensing updates before reusing or redistributing the code.

---

**VEYNT — Build beyond limits.**
