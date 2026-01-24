# Jared Scheduler - Claude Code Context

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

## Current Status: v0.1 COMPLETE

Core scheduling features are done:
- Daily calendar view (6 AM - 11 PM)
- Time blocks with drag/drop and resize
- Categories with subcategories
- Quick create + block editor modals
- Touch gestures and swipe navigation

## Next Phase: v0.2

- Task blocks (zero-duration markers)
- To-Do tab grouped by category
- Clock picker for time selection

## Key Files

- `src/context/SchedulerContext.tsx` - Global state
- `src/components/calendar/DailyView.tsx` - Main calendar
- `src/components/blocks/` - QuickCreate, BlockEditor
- `src/types/` - All TypeScript interfaces
- `src/hooks/` - useTimeBlocks, useCategories, useGestures

## Design System

- **Fonts:** Fraunces (display), DM Sans (body)
- **Colors:** Warm cream backgrounds, ink text, amber accents
- **Category colors:** Light pastel palette (purple, green, pink, blue, yellow)

## Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview build
```
