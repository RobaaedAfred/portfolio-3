# Robaaed Afred Tanik — Portfolio

Interactive developer portfolio built with **Next.js 15 (App Router) + TypeScript**. No UI libraries: just React, plain CSS and a few canvas/IntersectionObserver effects.

## Features
- Boot-sequence loader (shows once per session)
- Interactive particle-network background that reacts to the mouse
- Custom cursor (desktop only), mouse-follow spotlight cards, 3D tilt on project cards
- Typewriter roles, animated stat counters, orbiting tech rings around a code card
- Skills with category filter + scrolling tech marquee
- Featured projects with tech filter and case-study modal
- **Live GitHub repos** pulled from the GitHub API (falls back to pinned repos)
- Education & milestones timeline
- **Interactive terminal** (`help`, `whoami`, `skills`, `projects`, `goto contact`, `theme`, `sudo hire-me` …) with history and Tab autocomplete
- **Command palette** (Ctrl/⌘ + K)
- Dark / light theme (saved), scroll progress bar, active-section nav, mobile menu, back-to-top
- Contact form (opens the visitor's email app), copy-email button, live Dhaka clock
- Respects `prefers-reduced-motion`; fully responsive; no photo (uses an "RT" monogram)

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit your content
Everything is in **`data/portfolio.ts`**: name, roles, links, skills, projects, timeline.

Before deploying, fill in:
- `projects[].live`: your deployed URLs (the live button appears automatically)
- `projects[].repo`: each project's GitHub repo URL (currently your profile)
- `profile.resumeUrl`: put `resume.pdf` in `/public` and set it to `"/resume.pdf"` to show a Resume button

## Deploy
Push to GitHub, then import the repo on [Vercel](https://vercel.com/new). No environment variables are needed.

## Structure
```
app/            layout.tsx (fonts, metadata), page.tsx, globals.css
components/     Hero, About, Skills, Projects, GitHubRepos, Journey, Terminal, Contact, …
data/           portfolio.ts  ← your content
lib/            theme.ts
public/         favicon.svg
```
