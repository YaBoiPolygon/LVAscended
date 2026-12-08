# LVAscended (LevelAtop)

**LVAscended (LevelAtop)** is a personal growth RPG web application that turns real-world study sessions, workouts, creative problem-solving, and wellness habits into measurable XP, attribute levels, and visual analytics.

## Core Attributes & Sub-Attributes

Progress is tracked across four core attributes (17 specialized sub-attributes total), with overall character level derived from your balanced attribute growth:

- **Knowledge** — *Academic*, *Practical*, *World*
- **Intelligence** — *Creativity*, *Social*, *Analytical*, *Foresight*, *Influence*
- **Strength** — *Power*, *Endurance*, *Agility*, *Durability*
- **Health** — *Physical*, *Mental*, *Nutrition*, *Sleep*, *Balance*

## Key Features

- **Instant Live Demo Mode**: Click **Try Live Demo** on the landing or sign-in page to explore immediately as *Demo Explorer* with pre-populated attribute levels, community leaderboard peers, and a 7-day activity history.
- **Initial Baseline Assessment**: 12-question onboarding quiz across all four attributes with Back/Skip support to calibrate starting levels.
- **Focus Study Timer**: Configurable 5–60 minute Pomodoro-style study timer (`StudyTimer`) that awards Knowledge XP (`2 XP/min`) and records session descriptions into your activity log.
- **Multi-Attribute Activity Logger**: Log Knowledge, Intelligence, Strength, or Health activities with category selection, notes, and 1–10 effort scaling (`10–100 XP`).
- **Radar & Recharts Analytics**: Interactive `@nivo/radar` attribute balance visualization paired with `recharts` 7-day XP velocity and attribute-level bar charts, plus a filterable Activity History feed.
- **Social Leaderboards & Profile Inspector**: Global, Friends, and per-attribute leaderboards with user search, friend toggling, and interactive profile dialogs showing peer radar charts and encouragement messaging.
- **Local Persistence & Hash Routing**: Zustand `persist` storage (`level-atop-storage`) and `HashRouter` support for reliable static hosting on GitHub Pages.

## Tech Stack

- **Framework**: React 18, TypeScript, Vite (`@vitejs/plugin-react-swc`)
- **Styling & UI**: Tailwind CSS, shadcn/ui (Radix UI primitives), Lucide icons
- **State Management**: Zustand (`persist` middleware)
- **Data Visualization**: Nivo Radar (`@nivo/radar`) & Recharts (`recharts`)
- **Routing**: React Router DOM (`HashRouter`)

## Local Development & Build

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:8080)
npm run dev

# Type-check
npx tsc --noEmit

# Lint
npm run lint

# Production build (outputs to dist/)
npm run build
```

## Deployment

Configured for GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on push to `main` (Node 20, `npm ci`, `npm run build`, uploading `dist/`).
