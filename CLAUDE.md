# Jared Scheduler v0.3 - Claude Code Context

## Quick Setup

Install the frontend design plugin before working on UI:

```
/plugin marketplace add anthropics/claude-code
/plugin install frontend-design@claude-code-plugins
```

## Project Overview

- **Frontend:** React 19 + TypeScript (Vite)
- **Backend:** Express.js + TypeScript
- **Database:** PostgreSQL with Prisma ORM
- **Styling:** Tailwind CSS v4 with "Warm Editorial" design tokens
- **State:** React Context + custom hooks → REST API
- **Infrastructure:** Docker Compose (postgres + express + nginx)

## Current Status: v0.3 COMPLETE

All v0.2 features plus:
- PostgreSQL database via Prisma ORM (replaced IndexedDB/Dexie)
- Express.js REST API backend
- Docker Compose 3-service deployment (db, server, frontend)
- Nginx reverse proxy with /api routing
- Optimistic UI updates on frontend

## Key Files

### Backend (server/)
- `server/prisma/schema.prisma` - PostgreSQL schema (categories, time_blocks, task_blocks)
- `server/prisma/seed.ts` - Default category seeding
- `server/src/index.ts` - Express app entry point
- `server/src/lib/prisma.ts` - Prisma client singleton
- `server/src/routes/categories.ts` - Category CRUD + subcategory endpoints
- `server/src/routes/timeBlocks.ts` - Time block CRUD + PATCH for move/resize
- `server/src/routes/taskBlocks.ts` - Task block CRUD + PATCH for toggle

### Frontend (src/)
- `src/api/client.ts` - REST API fetch wrapper
- `src/context/SchedulerContext.tsx` - Global state (view, tab, zoom, categories, blocks)
- `src/hooks/useTimeBlocks.ts` - Time block CRUD via REST API
- `src/hooks/useCategories.ts` - Category CRUD via REST API
- `src/components/calendar/DailyView.tsx` - Main calendar with drag-drop
- `src/components/calendar/WeeklyView.tsx` - 7-day week view
- `src/components/calendar/MonthlyView.tsx` - Month grid view
- `src/components/pickers/ClockPicker.tsx` - Visual clock time picker
- `src/components/blocks/NotesEditor.tsx` - Rich notes with /todo support
- `src/components/blocks/RepeatPicker.tsx` - Recurrence options
- `src/components/settings/CategoryManager.tsx` - Category CRUD
- `src/types/` - All TypeScript interfaces
- `src/hooks/` - Custom hooks including useScheduler

### Infrastructure
- `docker-compose.yml` - 3-service stack (postgres, express, nginx)
- `nginx.conf` - Reverse proxy: /api → express, / → SPA
- `server/Dockerfile` - Server container (migrate, seed, start)
- `Dockerfile` - Frontend container (build, nginx serve)

## API Endpoints

- `GET/POST /api/categories` - List/create categories
- `PUT/DELETE /api/categories/:id` - Update/delete category
- `POST /api/categories/:id/subcategories` - Add subcategory
- `DELETE /api/categories/:id/subcategories/:subId` - Remove subcategory
- `GET/POST /api/time-blocks` - List/create time blocks
- `PUT/PATCH/DELETE /api/time-blocks/:id` - Update/move/resize/delete block
- `GET/POST /api/task-blocks` - List/create task blocks
- `PUT/PATCH/DELETE /api/task-blocks/:id` - Update/toggle/delete task

## Design System

- **Fonts:** Fraunces (display), DM Sans (body)
- **Colors:** Warm cream backgrounds, ink text, amber accents
- **Category colors:** Light pastel palette (earth tones)

## Commands

### Frontend
```bash
npm run dev        # Start dev server (port 5173, proxies /api to :4000)
npm run build      # Production build
npm test           # Run test suite (130 tests)
npm run test:watch # Run tests in watch mode
```

### Server
```bash
cd server
npm run dev        # Start Express dev server (port 4000)
npm run build      # Compile TypeScript
npx prisma studio  # Open database GUI
npx prisma db push # Sync schema to database
npx prisma db seed # Seed default categories
```

### Docker
```bash
docker-compose up --build    # Full stack on port 3001
```

## Testing

Frontend tests use **Vitest** with `jsdom`:
- `src/utils/dateUtils.test.ts` — Date formatting, navigation, parsing (41 tests)
- `src/utils/timeUtils.test.ts` — Time formatting, pixel conversions, grid helpers (41 tests)
- `src/utils/idUtils.test.ts` — UUID generation, prefixed IDs (7 tests)
- `src/types/constants.test.ts` — Config values, default categories, color palettes (39 tests)
- `src/test/build.test.ts` — TypeScript compilation, Vite production build (2 tests)

## CI/CD

GitHub Actions workflow at `.github/workflows/ci.yml` runs on push/PR to `main`:
- **Frontend job:** Install deps, run 130 tests, TypeScript check, Vite build
- **Server job:** Install deps, generate Prisma client, TypeScript check, server build
