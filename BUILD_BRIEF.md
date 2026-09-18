# Beast Playbook — v1 build brief

Public browsable site of repeatable MrBeast (Jimmy Donaldson) lessons on going viral and making money. Owner: Brandon Theriot / Btheriot83. This is an independent research playbook — not affiliated with or endorsed by MrBeast.

## Product shape
- Live Next.js (App Router) + TypeScript + Tailwind site on Vercel
- Clear split: **Go viral** vs **Make money**
- Lesson cards/pages with exactly this structure:
  1. **Claim** (one sentence)
  2. **Why it works**
  3. **How to apply** (actionable, creator-scale, not "spend $10M")
  4. **Source** (link + short attribution: interview / video / article + date if known)
- Home: short intro + two section hubs + featured lessons
- About/disclaimer: public sources only; independent synthesis; no endorsement claim
- Clean, fast, readable — no course funnel, no affiliate spam, no paid ads, no "buy my course"

## Seed lessons (research + cite; verify quotes against primary sources; prefer Jimmy's own words or named team interviews over tertiary blogs)

### Go viral (aim for 5–7 cards)
1. Optimize for CTR + AVD/AVP as the three north-star metrics (production handbook / Jimmy public writing)
2. Title + thumbnail before production; packaging sets viewer expectation; deliver on the promise (trust)
3. Extreme / specific concepts beat vague ones (e.g. ketchup bathtub vs front yard framing from handbook)
4. High-volume packaging tests (dozens of title/thumbnail concepts; A/B when available) — cite Chucky Appleby / YouTube interview coverage
5. Face-as-brand in thumbnails once trust is earned (2019 shift) — cite Appleby
6. Hook / first seconds must match the click promise (retention)
7. Rule of 100 / obsessive iteration on craft (My First Million / Shaan Puri interview)

### Make money (aim for 4–6 cards)
1. Reinvest ad/content revenue into bigger content (flywheel)
2. Audience trust as the real asset that brands ride on
3. Feastables / CPG as content-led product extension (use MFM + credible reporting; be careful with unverified numbers)
4. Cloning / training decision-makers who internalize taste (MFM)
5. Consultants as "cheat codes" — call people who already solved the problem (MFM)
6. Merch/CPG + sponsorships as layers on top of attention, not instead of content quality

## Content rules
- Public primary sources only (Jimmy interviews, podcasts, his videos, named team interviews, credible reporting)
- Cite every lesson; no invented quotes or stats
- Never impersonate MrBeast; never sell courses as his; no endorsement claim
- Tone: sharp operator notes, not hype or guru copy

## Tech
- Next.js App Router, TypeScript, Tailwind
- Content as MDX or typed JSON/TS in `/content` so new lessons are easy to add
- Categories: `viral` | `money`
- SEO basics: titles, meta, OG
- README with local run + deploy notes
- Prefer shipping a polished v1 with real citations over empty scaffolding

## Out of scope
- Do not touch other Btheriot83 repos (especially hook-farm-site, design-catalog, AZMDR, flatter, Kalshi)
- No auth, no CMS, no payments, no email capture spam

## Done when
- `npm run build` succeeds
- Home + Viral + Money + individual lesson pages render
- ≥8 seeded lessons with real source links
- Disclaimer present
- PR ready to merge to main (or push to main if that's the workflow for empty starter)
