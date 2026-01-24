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
- **Persistence:** localStorage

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

- `src/context/SchedulerContext.tsx` - Global state (view, tab, zoom, categories, blocks)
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
npm run dev      # Start dev server (port 5173)
npm run build    # Production build
npm run preview  # Preview build
```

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
