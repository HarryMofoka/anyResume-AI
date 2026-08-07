# anyResume-AI - Architecture Documentation

## 1. System Overview

**anyResume-AI** is a full-stack, AI-powered intelligent resume builder built on Next.js 16, React 19, and TypeScript. Users can visually construct resumes via drag-and-drop editing, enhance content via AI dialogue, analyze job description (JD) matching, participate in AI mock interviews, and export high-fidelity PDFs, HTML, or DOCX documents.

### 1.1 Core Features

| Feature | Description |
|---|---|
| **Drag & Drop Resume Editor** | Visual canvas for ordering, adding, and customizing resume sections |
| **AI Resume Assistant** | Conversational AI helper for real-time section optimization & grammar fixes |
| **JD Match & Analysis** | Evaluate resume alignment with targeted Job Descriptions |
| **AI Mock Interview Simulator** | AI-driven interview room with customized role-play & evaluation reports |
| **High-Fidelity Export** | Client & server-side rendering for PDF, DOCX, and HTML exports |
| **Flexible Authentication** | Pluggable auth system (Google OAuth & anonymous device fingerprinting) |
| **Database Abstraction** | Unified Drizzle ORM layer supporting SQLite and PostgreSQL |
| **Security Hardened** | SSRF prevention, salted password hashing, CSS injection protection, security headers |

### 1.2 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript 5 |
| **UI & Styling** | React 19, Tailwind CSS v4, Radix UI, Lucide Icons |
| **State Management** | Zustand |
| **Database & ORM** | Drizzle ORM (SQLite / PostgreSQL) |
| **AI Integration** | Vercel AI SDK (`@ai-sdk/openai`, `@ai-sdk/anthropic`, `@ai-sdk/google`) |
| **PDF Generation** | Puppeteer Core, Sparticuz Chromium |

---

## 2. Directory Structure

```
src/
├── app/                  # Next.js App Router (pages & API endpoints)
│   ├── api/              # AI, Auth, Export, GitHub proxy, & Share API routes
│   ├── dashboard/        # User resume dashboard
│   ├── editor/           # Resume visual editor
│   ├── interview/        # AI mock interview room & reports
│   └── share/            # Public resume sharing page
├── components/           # Modular UI components
│   ├── editor/           # Canvas & section controls
│   ├── interview/        # Mock interview UI & report charts
│   ├── landing/          # Home landing page sections
│   ├── preview/          # 50+ resume preview templates
│   └── ui/               # Reusable shadcn/radix UI elements
├── hooks/                # Custom React hooks (AI chat, editor store, auth)
├── lib/                  # Business logic, database repositories, & AI schemas
│   ├── ai/               # Prompt templates & AI tools
│   ├── db/               # Drizzle schemas & database repositories
│   ├── pdf/              # PDF export helpers
│   └── utils/            # Shared utility functions (hashing, security, helpers)
└── stores/               # Zustand global state stores
```

---

## 3. Database Architecture & Abstraction

anyResume-AI utilizes Drizzle ORM with a unified repository pattern to seamlessly support both SQLite (default local) and PostgreSQL (production).

```
                      ┌──────────────────────┐
                      │   Repository Layer   │
                      └──────────┬───────────┘
                                 │
                 ┌───────────────┴───────────────┐
                 ▼                               ▼
       ┌───────────────────┐           ┌───────────────────┐
       │ SQLite Repository │           │ Postgres Repo     │
       └─────────┬─────────┘           └─────────┬─────────┘
                 ▼                               ▼
       ┌───────────────────┐           ┌───────────────────┐
       │ better-sqlite3    │           │ postgres.js       │
       └───────────────────┘           └───────────────────┘
```

---

## 4. Security Architecture

1. **SSRF Prevention**: All external proxy requests (GitHub API, custom AI provider base URLs) validate protocol and hostname against private IP ranges (10.x, 172.16-31.x, 192.168.x, 169.254.x) and metadata endpoints.
2. **Salted Password Hashing**: Share links protected by passwords use SHA-256 with cryptographically strong 16-byte random salts and constant-time string comparisons.
3. **CSS Injection Guard**: User-configured theme values (hex colors, font families, line spacing) are sanitized before string interpolation into style blocks.
4. **Security Headers**: Standard HTTP security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`) injected via `next.config.ts`.
