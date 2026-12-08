<div align="center">
  <img src="./public/logo.png" alt="ThreadPulse Logo" width="112" height="112" />
  <h1>ThreadPulse</h1>
  <p><strong>Guess today’s mystery subreddit in 5 clues and 5 tries.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Platform-Reddit%20Devvit%20Web-FF4500?style=for-the-badge&logo=reddit&logoColor=white" alt="Devvit Web" />
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/Backend-Hono%20%2B%20Redis-E36002?style=for-the-badge" alt="Hono + Redis" />
  </p>

  <p>
    <a href="https://developers.reddit.com/apps/threadpulse10">App Page</a> •
    <a href="https://www.reddit.com/r/threadpulse10_dev">Live Test Subreddit</a> •
    <a href="https://redditgameofday2026.devpost.com/">Reddit Game of the Day Hackathon 2026</a>
  </p>
</div>

---

## Overview

**ThreadPulse** is a bite-sized daily Reddit deduction game built as an Interactive Post on **Devvit Web**. Every day at `00:00 UTC`, Redditors work together to identify a mystery subreddit from **5 progressively revealing clues** in **5 guesses**.

- **Clue 1 (Unlocked at start):** Community Category, Upvote Ratio, and 3-Emoji Vibe Summary
- **Clue 2 (Unlocked at start):** Hot Post Flair & Title Snippet
- **Clue 3 (After Guess #1):** Authentic Top Comment & Reply Thread
- **Clue 4 (After Guess #2):** Sidebar Lore, Rules & Inside Jokes
- **Clue 5 (After Guess #3):** Member Count Tier & Masked Letter Pattern

---

## Key Features

- **8 Quick-Pick Suspect Chips + Search:** Tap one of 8 daily candidate communities (4 from the target's category, 4 from other categories) or type any `r/` subreddit in the fuzzy-autocomplete search bar.
- **Category Proximity Feedback:**
  - `🟩` **Exact Match** — You cracked today's community!
  - `🟨` **Same Category** — Right neighborhood, keep narrowing it down.
  - `⬛` **Different Vibe** — Rules out that category.
- **48 Curated Daily Puzzles:** Deterministic daily stride rotation across 8 categories (`Hobbies & Craft`, `Tech & Code`, `Mind & Ideas`, `Food & Drink`, `Gaming & Geek`, `Visuals & Design`, `Wholesome & Weird`, `Science & History`) backed by an 80+ subreddit catalog.
- **Redis-Backed Streaks & Community Pulse:** Tracks per-user daily boards, UTC win streaks, 1–5 guess distribution, and live **Today's Community Pulse** (total players, solve rate %, and recent solvers).
- **Home Hub, Reset, Replay & Tutorial:** Includes an interactive 3-step first-time user tutorial, in-app Home hub, mid-round Reset, end-of-game Replay, and a Wordle-style shareable emoji grid via clipboard + Devvit `showToast`.
- **Espresso & Terracotta Editorial Theme:** Custom warm palette (`#141210` / `#1E1A17` / `#E85D2F`) paired with an interactive pulse-wave SVG logo.

---

## Architecture

| Layer | Files | Purpose |
| --- | --- | --- |
| **Config** | [`devvit.json`](devvit.json) | Devvit Web entrypoints (`splash.html`, `game.html`), menu actions, triggers, and `marketingAssets.icon` |
| **Shared Engine** | [`src/shared/puzzles.ts`](src/shared/puzzles.ts), [`src/shared/api.ts`](src/shared/api.ts) | Deterministic UTC puzzle rotation, candidate generation, guess evaluation, and API types |
| **Server (Hono + Redis)** | [`src/server/routes/api.ts`](src/server/routes/api.ts), [`src/server/core/gameStore.ts`](src/server/core/gameStore.ts) | `/api/game`, `/api/guess`, and `/api/reset` endpoints with server-side clue gating |
| **Client (React 19)** | [`src/client/splash.tsx`](src/client/splash.tsx), [`src/client/game.tsx`](src/client/game.tsx), [`src/client/components/`](src/client/components) | Inline feed card, expanded game view, Home hub, ClueStack, GuessInput, ShareResultCard, StatsModal, TutorialModal |
| **Unit Tests** | [`tests/puzzles.test.ts`](tests/puzzles.test.ts) | Node test runner verifying puzzle rotation, normalization, hints, and candidate generation |

---

## Local Development & Deployment

### Prerequisites
- Node.js `>=22` (or `>=24` recommended)
- A Reddit Developer account (`npm run login`)

### Commands

```bash
# Install dependencies
npm install

# Run type-check, linter, unit tests, and production build
npm run test:types
npm run lint
npm run test:unit
npm run build

# Start live playtest on Reddit
npm run dev

# Upload & publish to Reddit Developers
npm run deploy
npm run launch
```

---

## License

BSD-3-Clause — see [`LICENSE`](LICENSE) for details.
