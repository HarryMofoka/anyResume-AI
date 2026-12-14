# Architecture — anyResume-AI

## Overview

anyResume-AI is a local-first Next.js 16 / React 19 / TypeScript AI resume builder and mock interview platform supporting SQLite and PostgreSQL (via Drizzle ORM), 50+ resume templates, and Puppeteer PDF/DOCX/HTML export.

## Key Hardening & Modules

1. **Routing & Localization (`src/app/page.tsx`, `src/app/[locale]/layout.tsx`, `src/i18n/`)**
   - Root `/` redirects cleanly to `/en`, with validated locale routing (`en`, `zh`) and clean English fallback error boundaries (`src/app/global-error.tsx`).
2. **Safe Export Pipeline (`src/app/api/resume/[id]/export/utils.ts`)**
   - Exports HTML-safe `md()`, `degreeField()`, `sanitizeAvatarUrl()` (blocking `file://` and private/internal IPs), and strict allowlist sanitization in `buildExportThemeCSS()`.
3. **API Ownership & Authorization**
   - Enforces `resume.userId === user.id` and `session.userId === user.id` checks on `/api/ai/chat/sessions`, `/api/ai/chat/sessions/[sessionId]`, `/api/ai/chat`, and `/api/interview/[id]/report`.
4. **Database Schema Parity (`src/lib/db/pg-schema.ts`)**
   - Uses native PostgreSQL `boolean`, `jsonb`, `timestamp`, and foreign-key `onDelete: 'cascade'` matching SQLite `schema.ts`.
5. **Docker & CI (`Dockerfile`, `docker_run_local.sh`, `.github/workflows/ci.yml`)**
   - Multi-stage npm-based `Dockerfile`, secret-free `docker_run_local.sh` requiring `AUTH_SECRET` via env, and GitHub Actions CI running type-check, Vitest, and Next.js build.
