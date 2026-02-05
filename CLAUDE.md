# Jared Scheduler v0.2 - Claude Code Context

## Quick Setup

Install the frontend design plugin before working on UI:

```
/plugin marketplace add anthropics/claude-code
/plugin install frontend-design@claude-code-plugins
```

## Project Overview

- **Type:** React 19 + TypeScript scheduler app
- **Build:** Vite
- **Styling:** Tailwind CSS v4 with "Warm Editorial" design tokens
- **State:** React Context + custom hooks
- **Persistence:** IndexedDB via Dexie.js (migrated from localStorage)

## Current Status: v0.2 COMPLETE

All features implemented:
- Daily/Weekly/Monthly calendar views with working toggle
- Bottom nav tab switching (Home, Calendar, Tasks, Settings)
- Category management (create/edit/delete with colors)
- Subcategory management
- Color picker for categories
- Clock-style time picker (click hour, then minutes)
- Repeat/recurrence options (None, Daily, Weekly, Custom)
- /todo command in notes creating checkboxes
- Notes formatting (tabs, bullets, **bold**, *italic*)
- Zoom in/out for day view (30-120px per hour)
- Drag-to-change-date with adjacent day preview

## Key Files

- `src/db/schedulerDb.ts` - Dexie database definition (categories, timeBlocks, taskBlocks tables)
- `src/db/migration.ts` - One-time localStorage → IndexedDB migration
- `src/db/seed.ts` - Default category seeding on first launch
- `src/context/SchedulerContext.tsx` - Global state (view, tab, zoom, categories, blocks)
- `src/hooks/useTimeBlocks.ts` - Time block CRUD via Dexie + useLiveQuery
- `src/hooks/useCategories.ts` - Category CRUD via Dexie + useLiveQuery
- `src/components/calendar/DailyView.tsx` - Main calendar with drag-drop
- `src/components/calendar/WeeklyView.tsx` - 7-day week view
- `src/components/calendar/MonthlyView.tsx` - Month grid view
- `src/components/pickers/ClockPicker.tsx` - Visual clock time picker
- `src/components/blocks/NotesEditor.tsx` - Rich notes with /todo support
- `src/components/blocks/RepeatPicker.tsx` - Recurrence options
- `src/components/settings/CategoryManager.tsx` - Category CRUD
- `src/types/` - All TypeScript interfaces
- `src/hooks/` - Custom hooks including useScheduler

## Design System

- **Fonts:** Fraunces (display), DM Sans (body)
- **Colors:** Warm cream backgrounds, ink text, amber accents
- **Category colors:** Light pastel palette (earth tones)

## Commands

```bash
npm run dev        # Start dev server (port 5173)
npm run build      # Production build
npm run preview    # Preview build
npm test           # Run full test suite (158 tests)
npm run test:watch # Run tests in watch mode
```

## Testing

Tests use **Vitest** with `jsdom` and `fake-indexeddb` for simulating browser APIs.

Test files live alongside source code (`*.test.ts`):
- `src/utils/dateUtils.test.ts` — Date formatting, navigation, parsing (41 tests)
- `src/utils/timeUtils.test.ts` — Time formatting, pixel conversions, grid helpers (41 tests)
- `src/utils/idUtils.test.ts` — UUID generation, prefixed IDs (7 tests)
- `src/types/constants.test.ts` — Config values, default categories, color palettes (39 tests)
- `src/db/schedulerDb.test.ts` — IndexedDB schema, CRUD for all tables (16 tests)
- `src/db/seed.test.ts` — Default category seeding, idempotency (4 tests)
- `src/db/migration.test.ts` — localStorage→IndexedDB migration, date revival (8 tests)
- `src/test/build.test.ts` — TypeScript compilation, Vite production build (2 tests)

## CI/CD

GitHub Actions workflow at `.github/workflows/ci.yml` runs on push/PR to `main`:
1. Install dependencies
2. Run all tests
3. TypeScript type check
4. Vite production build

## Docker Deployment

```bash
docker-compose up --build    # Runs on port 3001
```

## Features Details

### Clock Picker
- Click hour numbers (1-12) to set hour
- AM/PM toggle button
- Click to set minutes (0-59)
- Auto-advances from hour to minute mode

### Notes Editor
- Type `/todo Buy milk` to create a checkbox task
- Use `- item` for bullet points
- Wrap text in `**bold**` or `*italic*`
- Tab key for indentation
- Cmd+B for bold, Cmd+I for italic

### Repeat Options
- None (default)
- Daily (repeats every day)
- Weekly (same day each week)
- Custom (select specific days, interval)

### Drag-to-Change-Date
- Drag a block towards screen edge
- Preview panel shows adjacent day
- Release to move block to that day
