# Jared Scheduler

A personal scheduling and task management app designed around fluid time-blocking, intuitive touch interactions, and minimal friction. Inspired by the LDS Mission PMG Planner App.

## Features (v0.2)

### Calendar Views
- **Daily View** — Full-day vertical timeline (6 AM - 11 PM) with zoom control (30-120px per hour)
- **Weekly View** — 7-day week overview with time blocks
- **Monthly View** — Month grid for overview navigation
- **View Toggle** — Switch between views from header

### Time Blocks
- **Fluid Duration** — Any duration allowed (not locked to 15-min increments)
- **Quick Create** — Tap any hour to create blocks with preset durations
- **Block Editor** — Full editing with title, time range, category, notes, and repeat options
- **Drag & Drop** — Move blocks within day or to adjacent days
- **Resize** — Grab bottom handle to extend/shrink blocks
- **Drag-to-Change-Date** — Drag towards edge to preview and move to adjacent day

### Time Picker
- **Clock Picker** — Visual analog clock interface
- **Click to Select** — Click hour (1-12), then minutes (0-59)
- **AM/PM Toggle** — Easy morning/afternoon switching

### Notes & Tasks
- **Rich Notes Editor** — Full text formatting support
- **/todo Command** — Type `/todo Buy milk` to create checkbox tasks
- **Formatting** — `**bold**`, `*italic*`, `- bullets`, tab indentation
- **Keyboard Shortcuts** — Cmd+B for bold, Cmd+I for italic

### Repeat/Recurrence
- **None** — One-time event (default)
- **Daily** — Repeats every day
- **Weekly** — Same day each week
- **Custom** — Select specific days and interval

### Pages
- **Home** — Dashboard overview
- **Calendar** — Main scheduling view
- **Tasks** — Task list grouped by category
- **Settings** — Category management and preferences

### Category Management
- **Create/Edit/Delete** — Full CRUD for categories
- **Color Picker** — Visual color selection for categories
- **Subcategories** — Nested organization within categories

### Interactions
- **Touch Support** — Tap, long press, and swipe gestures
- **Week Navigation** — Swipe left/right to change weeks
- **Zoom Control** — Adjust day view density
- **Current Time Indicator** — Red line showing current time

## Tech Stack

- **Frontend:** React 19 + TypeScript (Vite)
- **Backend:** Express.js + TypeScript
- **Database:** PostgreSQL with Prisma ORM
- **Styling:** Tailwind CSS v4 with custom design tokens
- **Drag & Drop:** @dnd-kit
- **Date Handling:** date-fns
- **Infrastructure:** Docker Compose (postgres + express + nginx)
- **Design:** "Warm Editorial" theme (Fraunces + DM Sans fonts)

## Getting Started

### Development (local)

```bash
# Frontend
npm install
npm run dev           # Starts on port 5173, proxies /api to :4000

# Server (in a separate terminal)
cd server
npm install
npx prisma generate
npx prisma db push    # Create tables in local postgres
npx prisma db seed    # Seed default categories
npm run dev           # Starts on port 4000
```

### Production (Docker)

```bash
docker-compose up --build    # Starts postgres, express, nginx on port 3001
```

## Testing

The project includes a test suite with **130 frontend tests** powered by [Vitest](https://vitest.dev/).

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Test Coverage

| Area | Tests | Description |
|------|-------|-------------|
| Date Utilities | 41 | Formatting, navigation, parsing, comparisons |
| Time Utilities | 41 | Formatting, pixel conversions, snapping, grid |
| ID Utilities | 7 | UUID generation, prefixed IDs, uniqueness |
| Constants | 39 | Config validation, default categories, colors |
| Build Verification | 2 | TypeScript compilation, Vite build |

### CI/CD

GitHub Actions CI runs automatically on every push and pull request to `main`:
- **Frontend job:** installs deps, runs 130 tests, TypeScript check, Vite build
- **Server job:** installs deps, generates Prisma client, TypeScript check, server build

## Claude Code Setup

When working on this project with Claude Code, install the frontend design plugin:

```bash
# Add the plugin marketplace (if not already added)
/plugin marketplace add anthropics/claude-code

# Install the frontend design skill
/plugin install frontend-design@claude-code-plugins
```

## Project Structure

```
├── .github/workflows/ci.yml  # GitHub Actions CI pipeline
├── docker-compose.yml        # 3-service stack (postgres + express + nginx)
├── nginx.conf                # Reverse proxy config (SPA + /api)
├── server/                   # Express.js backend
│   ├── prisma/
│   │   ├── schema.prisma     # PostgreSQL schema (categories, time_blocks, task_blocks)
│   │   ├── seed.ts           # Default category seeding
│   │   └── migrations/       # Prisma migrations
│   └── src/
│       ├── index.ts          # Express app entry point
│       ├── lib/prisma.ts     # Prisma client singleton
│       ├── middleware/        # Error handling
│       └── routes/           # categories, timeBlocks, taskBlocks API routes
src/                          # React frontend
├── App.tsx                   # Root component
├── api/client.ts             # REST API fetch wrapper
├── components/
│   ├── blocks/               # QuickCreate, BlockEditor, NotesEditor, RepeatPicker
│   ├── calendar/             # DailyView, WeeklyView, MonthlyView, TimeGrid, TimeBlock
│   ├── common/               # Button, Modal, IconButton
│   ├── layout/               # AppShell, Header, WeekStrip, BottomNav
│   ├── pages/                # HomePage, TasksPage, SettingsPage
│   ├── pickers/              # CategoryPicker, ClockPicker, ColorPicker
│   └── settings/             # CategoryManager, CategoryEditor
├── context/                  # SchedulerContext (global state)
├── hooks/                    # useScheduler, useTimeBlocks, useCategories
├── test/                     # Test setup & build verification tests
├── types/                    # TypeScript interfaces & constants
└── utils/                    # timeUtils, dateUtils, idUtils
```

## Roadmap

| Version | Features | Status |
|---------|----------|--------|
| v0.1 | Daily view, time blocks, categories, drag/drop, persistence | **Complete** |
| v0.2 | Weekly/Monthly views, clock picker, notes editor, repeat, settings | **Complete** |
| v0.3 | PostgreSQL backend, Express API, Docker Compose deployment | **Complete** |
| v0.4 | Cross-day dragging improvements, notifications | Pending |
| v1.0 | Polish, mobile optimization, export/import | Pending |

## License

Private project by Jared.
