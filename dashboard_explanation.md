# DevPulse Dashboard — Architecture & Flow

A React-based developer dashboard for tracking GitHub activity, managing personal tasks, and viewing live weather data. Built with **Vite + React**, **vanilla CSS**, and **free public APIs**. No backend required.

---

## Tech Stack

| Layer       | Technology |
|-------------|------------|
| Framework   | React 19 + Vite |
| Routing     | react-router-dom v7 |
| Styling     | Vanilla CSS (design tokens via CSS variables) |
| Icons       | Google Material Symbols (CDN) |
| Fonts       | Inter, Plus Jakarta Sans (Google Fonts) |
| Persistence | localStorage (tasks) |
| APIs        | GitHub REST API, wttr.in |

---

## Application Flow

```
┌──────────────────────────────────────────────────────────────┐
│                        index.html                            │
│   Google Fonts + Material Symbols loaded via <link> tags     │
└──────────────┬───────────────────────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────────────────────┐
│                      main.jsx                                │
│   Renders <App /> into #root                                 │
└──────────────┬───────────────────────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────────────────────┐
│                       App.jsx                                │
│   BrowserRouter ─► Sidebar (persistent) + <Routes>          │
│                                                              │
│   /           →  Dashboard.jsx                               │
│   /github     →  Github.jsx                                  │
│   /tasks      →  Tasks.jsx                                   │
│   /weather    →  Weather.jsx                                 │
│   /*          →  NotFound.jsx (404)                          │
└──────────────────────────────────────────────────────────────┘
```

---

## Page Breakdown

### 1. Dashboard (`/`)
- **Hero section** with title and a static weather chip
- **Productivity Overview** card showing task completion progress (reads from localStorage)
- **Stat cards** for Total Tasks and Completed count
- **Dev Workflow** quick-link cards to GitHub Search and Task Manager
- **FAB button** linking to Task Manager

### 2. GitHub Search (`/github`)
- Search input to look up any GitHub username
- Fetches profile data from `https://api.github.com/users/{username}`
- Fetches repos from `https://api.github.com/users/{username}/repos?sort=updated&per_page=12`
- Displays avatar, name, bio, followers/following stats
- Renders repo cards with star count, fork count, and language

### 3. Task Manager (`/tasks`)
- Add new tasks via a text input form
- Tasks are stored in `localStorage` under key `devdash_tasks`
- Toggle completion status (check/uncheck)
- Delete tasks
- Shows empty state when no tasks exist

### 4. Weather Tracker (`/weather`)
- Fetches live weather from `https://wttr.in/{city}?format=j1`
- Displays current temperature, weather description, humidity, wind speed
- Shows a 3-day forecast with high/low temps and sun hours
- Error handling for rate limits

### 5. 404 Not Found (`/*`)
- Shown for any unmatched route
- Displays "System Error 404" with a return-to-dashboard button

---

## Data Flow

```
┌─────────────┐     GET /users/{user}      ┌──────────────────┐
│ Github.jsx  │ ──────────────────────────► │ api.github.com   │
│             │ ◄────────────────────────── │                  │
└─────────────┘     JSON (profile + repos)  └──────────────────┘

┌─────────────┐     GET /{city}?format=j1  ┌──────────────────┐
│ Weather.jsx │ ──────────────────────────► │ wttr.in          │
│             │ ◄────────────────────────── │                  │
└─────────────┘     JSON (weather data)     └──────────────────┘

┌─────────────┐     getItem / setItem      ┌──────────────────┐
│ Tasks.jsx   │ ◄────────────────────────► │ localStorage     │
│             │                            │ (devdash_tasks)  │
└─────────────┘                            └──────────────────┘
```

---

## Styling Architecture

All styles live in `src/index.css` using **CSS custom properties** (variables) for theming:

```css
:root {
  --background: #0f131d;     /* Deep navy */
  --primary: #c0c1ff;        /* Soft indigo */
  --primary-container: #8083ff;
  --on-surface: #dfe2f1;     /* Light text */
  --font-headline: 'Plus Jakarta Sans';
  --font-body: 'Inter';
  /* ... more tokens */
}
```

Components use **semantic CSS classes** (e.g., `.card-glass`, `.kinetic-btn`, `.task-item`) rather than utility classes, keeping the markup clean.

---

## How to Run

```bash
npm install           # Install dependencies
npm run dev           # Start development server
npm run build         # Production build
```

No environment variables or API keys needed — all APIs are public and free.
