# Beast Playbook

Public, citation-first Next.js site of sourced lessons from MrBeast (Jimmy Donaldson) on going viral and making money.

**Unofficial educational synthesis.** Not affiliated with, endorsed by, or sponsored by MrBeast, Beast Industries, Feastables, Viewstats, or related entities.

Owner: Brandon Theriot ([Btheriot83](https://github.com/Btheriot83))

## What’s in v1

- Landing, `/viral`, `/money`, `/lessons/[slug]`, `/about`
- 15 seeded lessons (8 viral · 7 money) as JSON in `content/lessons/`
- Each lesson: **Claim · Why it works · How to apply · Sources**
- Dark editorial UI (Tailwind), disclaimer on every relevant surface

## Stack

- Next.js App Router + TypeScript + Tailwind CSS
- Content: JSON files with typed loader (`src/lib/lessons.ts`)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Adding a lesson

1. Create `content/lessons/your-slug.json` with:

```json
{
  "slug": "your-slug",
  "title": "…",
  "category": "viral",
  "claim": "…",
  "whyItWorks": "…",
  "howToApply": ["…"],
  "sources": [{ "title": "…", "url": "https://…", "date": "YYYY-MM-DD" }]
}
```

2. Use public primary sources only. Never invent quotes or stats.
3. `npm run build` to verify.

## Deploy

Connect the GitHub repo to Vercel (or any Next.js host). No special env vars required for v1.

## License / use

Educational research project. Respect source copyrights; this site summarizes and cites — it does not republish full primary texts.
