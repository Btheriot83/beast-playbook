# Beast Playbook

Public, citation-first, trackable Next.js learning playbook of sourced lessons from MrBeast (Jimmy Donaldson) on going viral and making money — plus a 2024–2026 cross-platform module for Facebook Public Pages, Reels crossover, and viral Page images.

**Unofficial educational synthesis.** Not affiliated with, endorsed by, or sponsored by MrBeast, Beast Industries, Feastables, Viewstats, Meta, or related entities.

Owner: Brandon Theriot ([Btheriot83](https://github.com/Btheriot83))

## What’s inside

- **Curriculum Dashboard (`/`)**: Live mastery ring, `% complete`, split progress by track (**Go viral** vs **Make money**), study streak, smart **Continue Learning** CTA, instant `⌘K` search & status/stage/track filtering.
- **4-Stage Sequential Curriculum (18 Sourced Lessons)**:
  - **Stage 1**: North Stars & Packaging (Lessons 01–05)
  - **Stage 2**: Hooks, Craft & Iteration (Lessons 06–08)
  - **Stage 3**: Monetization, Trust & Flywheel (Lessons 09–15)
  - **Stage 4**: Facebook Public Pages & Cross-Platform 2024–2026 (Lessons 16–18)
- **Dedicated Hubs**: `/viral`, `/money`, `/facebook` (YouTube ↔ Facebook Crossover Matrix + Viral Facebook Image Playbook + 2024–2026 Content Monetization), `/lessons/[slug]`, `/about`.
- **Interactive Lesson Workspace**: Claim · Why it works · Real-World Breakdown · Checkable Action Steps · Common Traps · Scenario Drill Quiz · Auto-saved Personal Notes · Verified Primary Sources · Keyboard navigation (`←`/`→`, `m`, `b`).
- **Creator Lab (`/lab`)**:
  - **Video Pre-Flight Scorecard**: Grade upcoming ideas across 6 core playbook criteria with live readiness grade and weak-spot callouts.
  - **Rule of 100 Iteration Log**: Interactive 10×10 grid tracking published YouTube videos, Facebook Reels, and original Page image posts with one craft upgrade per rep.
- **100% Local Persistence**: Zero auth walls, zero tracking — all progress, notes, scorecards, and logs live in `localStorage` with one-click JSON export/import backup and reset.

## Stack

- Next.js App Router + TypeScript + Tailwind CSS + Lucide Icons
- Content: Typed JSON files in `content/lessons/` loaded at build time (`src/lib/lessons.ts`)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
npm start
```

## License / use

Educational research project. Respect source copyrights; this site summarizes and cites — it does not republish full primary texts.
