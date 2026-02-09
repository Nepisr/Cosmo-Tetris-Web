# Cosmo Tetris

## Overview

Cosmo Tetris is a full-stack web Tetris game with a cosmic/space theme. It features a React frontend with HTML5 Canvas rendering, glassmorphism UI design, procedural audio via Tone.js, and a Node.js/Express backend with PostgreSQL for storing a global leaderboard. The game includes three difficulty levels (Space Cadet, Ranger, Galaxy Commander), neon-styled tetrominoes, animated starfield backgrounds, and synthesized sound effects.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend (client/)
- **Framework:** React 18 with TypeScript, bundled by Vite
- **Routing:** No client-side router — the app uses a single-page state machine pattern. A `screen` state variable in `App.tsx` controls which page component renders (splash, menu, difficulty select, game, game over, leaderboard)
- **Game Rendering:** HTML5 Canvas for the Tetris board at 60 FPS. Game logic lives in `client/src/lib/tetris.ts` with pure functions for board manipulation, collision detection, rotation, line clearing, and scoring
- **Game State:** Custom `useGame` hook (`client/src/hooks/use-game.ts`) manages all game state including board, current piece, ghost piece, hold piece, next queue, score, level, and lines
- **UI Components:** shadcn/ui component library (new-york style) with Radix UI primitives. Custom glassmorphism panels (`GlassPanel.tsx`) for the cosmic aesthetic
- **Styling:** Tailwind CSS with CSS custom properties for theming. Dark cosmic theme with semi-transparent blurred backgrounds
- **Audio:** Tone.js for procedural audio — ambient space-synth loops (FMSynth), SFX for moves/rotations/drops/line clears/game over (Synth + NoiseSynth). Audio system in `client/src/lib/audio.ts`
- **Data Fetching:** TanStack React Query for leaderboard data. API calls go through `apiRequest` helper in `client/src/lib/queryClient.ts`
- **Path Aliases:** `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend (server/)
- **Framework:** Express.js running on Node.js with TypeScript (via tsx)
- **API Endpoints:**
  - `POST /api/score` — Submit a score (nickname, score, difficulty, level, lines). Validated with Zod schema
  - `GET /api/leaderboard` — Retrieve top 50 scores ordered by score descending
- **Database:** PostgreSQL via `pg` driver, with Drizzle ORM for queries and schema management
- **Schema:** Single `scores` table with id (UUID), nickname, score, difficulty, level, lines, createdAt. Defined in `shared/schema.ts`
- **Storage Pattern:** `IStorage` interface in `server/storage.ts` with `DatabaseStorage` implementation using Drizzle
- **Dev Server:** Vite dev server middleware integrated into Express for HMR during development (`server/vite.ts`)
- **Production:** Static file serving from `dist/public` with SPA fallback (`server/static.ts`)
- **Seeding:** `server/seed.ts` populates initial leaderboard data if the scores table is empty

### Shared (shared/)
- `shared/schema.ts` — Drizzle table definitions and Zod validation schemas shared between frontend and backend
- Uses `drizzle-zod` to generate insert schemas from Drizzle table definitions

### Build System
- **Dev:** `tsx server/index.ts` runs the server with Vite middleware for hot reloading
- **Build:** Custom `script/build.ts` — Vite builds the client to `dist/public`, esbuild bundles the server to `dist/index.cjs`
- **Database Migrations:** `drizzle-kit push` syncs schema to the database (no migration files needed for dev)

## External Dependencies

### Database
- **PostgreSQL** — Primary data store, connected via `DATABASE_URL` environment variable. Uses `pg` (node-postgres) connection pool. Schema managed by Drizzle ORM with `drizzle-kit` for push-based migrations

### Key NPM Packages
- **Tone.js** — Procedural audio synthesis (ambient music, sound effects). No external audio files needed
- **Drizzle ORM + drizzle-zod** — Type-safe database queries and Zod schema generation
- **TanStack React Query** — Server state management for leaderboard fetching
- **shadcn/ui + Radix UI** — Accessible UI component primitives
- **Tailwind CSS** — Utility-first styling
- **Lucide React** — Icon library

### Replit-Specific
- `@replit/vite-plugin-runtime-error-modal` — Error overlay in development
- `@replit/vite-plugin-cartographer` and `@replit/vite-plugin-dev-banner` — Dev-only Replit integrations (conditionally loaded)