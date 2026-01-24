# Jared Scheduler

A personal scheduling and task management app designed around fluid time-blocking, intuitive touch interactions, and minimal friction. Inspired by the LDS Mission PMG Planner App.

## Features (v0.1)

### Core Scheduling
- **Daily Calendar View** — Full-day vertical timeline (6 AM - 11 PM)
- **Fluid Time Blocks** — Any duration allowed (not locked to 15-min increments)
- **Quick Create** — Tap any hour to create blocks with preset durations (15m, 30m, 45m, 1h, 1.5h, 2h)
- **Block Editor** — Full editing with title, time range, category, subcategory, and notes
- **Current Time Indicator** — Red line showing current time (updates every minute)

### Interactions
- **Drag & Drop** — Move blocks by clicking and dragging
- **Resize** — Grab bottom handle to extend/shrink blocks (5 min minimum)
- **Touch Support** — Designed for mobile with tap, long press, and swipe gestures
- **Week Navigation** — Swipe left/right on week strip to change weeks

### Organization
- **Categories** — Color-coded main categories (Study, Work, Travel, Personal, Health)
- **Subcategories** — Nested organization within categories
- **Persistent Storage** — All data saved to localStorage

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 with custom design tokens
- **Drag & Drop:** @dnd-kit
- **Date Handling:** date-fns
- **Design:** "Warm Editorial" theme (Fraunces + DM Sans fonts)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Claude Code Setup

When working on this project with Claude Code, install the frontend design plugin for better UI/UX assistance:

```bash
# Add the plugin marketplace (if not already added)
/plugin marketplace add anthropics/claude-code

# Install the frontend design skill
/plugin install frontend-design@claude-code-plugins
```

This plugin helps with:
- UI component design and styling
- Responsive layout recommendations
- Design system consistency
- Tailwind CSS patterns

## Project Structure

```
src/
├── App.tsx                 # Root component with providers
├── components/
│   ├── blocks/            # QuickCreate, BlockEditor
│   ├── calendar/          # DailyView, TimeGrid, TimeBlock
│   ├── common/            # Button, Modal, IconButton
│   ├── layout/            # AppShell, Header, WeekStrip, BottomNav
│   └── pickers/           # CategoryPicker
├── context/               # SchedulerContext (global state)
├── hooks/                 # useScheduler, useTimeBlocks, useCategories, etc.
├── types/                 # TypeScript interfaces & constants
└── utils/                 # timeUtils, dateUtils, idUtils
```

## Roadmap

| Version | Features | Status |
|---------|----------|--------|
| v0.1 | Daily view, time blocks, categories, drag/drop, persistence | **Complete** |
| v0.2 | Task blocks, To-Do tab, clock picker | Pending |
| v0.3 | Weekly view, cross-day dragging, repeat events | Pending |
| v0.4 | Notifications, settings, color customization | Pending |
| v1.0 | Polish, mobile optimization, export/import | Pending |

## License

Private project by Jared.
