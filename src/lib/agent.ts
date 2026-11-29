import { getAllLessons } from "./lessons";
import {
  SCORECARD_CRITERIA,
  STAGES,
  categoryLabel,
  computeScorecardGrade,
  getStageMeta,
} from "./curriculum";
import { SITE } from "./site";
import type { ScorecardCriterionKey } from "./types";

export const LIVE_ORIGIN = "https://beast-playbook.vercel.app";

export const FACEBOOK_CROSSOVER_SUMMARY = {
  sameCoreCraft: true,
  summary:
    "The core viral physics (extreme specific premise, Cialdini Contrast/Scarcity/Social Proof, 1-second visual clarity, honest payoff, tight retention pacing) are identical on YouTube and Facebook. Format adapts natively for Facebook's 2024-2026 rules.",
  facebook2024To2026Rules: [
    "Meta unified In-Stream Ads, Ads on Reels, and Performance Bonus into Facebook Content Monetization (announced Oct 2024, rolled out 2025-2026), paying across Reels, longer videos, original photos, and text posts.",
    "Export clean, watermark-free 9:16 vertical Reels from original shoots; make the first 2-3 seconds readable with sound OFF.",
    "Post original 4:5 or 1:1 thumbnail-grade Page images (before/after, visual proof, side-by-side contrast) with 1-2 sentence non-bait captions.",
    "Avoid Meta's 2025-2026 penalties: no scraped/unoriginal reposts, no third-party watermarks, no explicit engagement bait ('Comment YES!'), no long irrelevant captions, no hashtag stuffing, and use licensed/Meta Sound Collection audio.",
  ],
};

export function buildLlmsTxt(): string {
  const lessons = getAllLessons();
  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> Citation-first viral content & creator monetization playbook combining MrBeast's public lessons, Dr. Robert Cialdini's 7 Principles of Persuasion (Influence, New and Expanded), and 2024-2026 Facebook Public Pages & Content Monetization rules.`,
    `> Unofficial educational synthesis. Not affiliated with or endorsed by MrBeast, Beast Industries, or Meta.`,
    "",
    "## Agent Endpoints",
    `- Full Markdown Playbook (single-fetch context): ${LIVE_ORIGIN}/llms-full.txt`,
    `- Full Structured JSON API: ${LIVE_ORIGIN}/api/playbook`,
    `- Individual Lesson JSON: ${LIVE_ORIGIN}/api/lessons/{slug}`,
    `- Video Pre-Flight Scorecard API (GET schema / POST grade + prefill URL): ${LIVE_ORIGIN}/api/scorecard`,
    `- Human Facebook Quick-Reference Hub: ${LIVE_ORIGIN}/facebook`,
    `- Human Creator Lab (Pre-Flight Scorecard & Rule of 100): ${LIVE_ORIGIN}/lab`,
    "",
    "## How an Agent Should Use This Playbook When Creating Content",
    "1. Fetch `/llms-full.txt` or `/api/playbook` once to load all 21 lessons, Cialdini principles, and 2024-2026 Facebook rules.",
    "2. Before writing any script or visual brief, lock the Title + Thumbnail / 4:5 Image concept first (Lessons 02, 03, 04).",
    "3. Score the draft idea by POSTing to `/api/scorecard` to check all 6 criteria, surface weak spots, and generate a pre-filled `/lab` URL for Brandon to review.",
    "4. Always plan 1-shoot -> multi-format output: flagship video + watermark-free 9:16 Facebook Reels (sound-off readable first 3s) + original 4:5 Facebook Page image post (zero engagement bait).",
    "5. Never invent quotes, fake stats, or fabricated urgency/social proof.",
    "",
    "## 5-Module Linear Course Path (21 Lessons)",
  ];

  for (const stage of STAGES) {
    lines.push("", `### Module ${stage.number}: ${stage.shortName}`);
    const stageLessons = lessons.filter((l) => l.stage === stage.id);
    for (const l of stageLessons) {
      lines.push(
        `- ${String(l.order).padStart(2, "0")}. [${l.title}](${LIVE_ORIGIN}/lessons/${l.slug}) ([JSON](${LIVE_ORIGIN}/api/lessons/${l.slug})) — ${l.claim}`
      );
    }
  }

  return lines.join("\n") + "\n";
}

export function buildLlmsFullTxt(): string {
  const lessons = getAllLessons();
  const lines: string[] = [
    `# ${SITE.name} — Full Agent Context`,
    "",
    `Live URL: ${LIVE_ORIGIN}`,
    `Structured JSON: ${LIVE_ORIGIN}/api/playbook`,
    `Scorecard API: ${LIVE_ORIGIN}/api/scorecard`,
    `Disclaimer: ${SITE.disclaimer}`,
    "",
    "## Core Operating Rules for Content-Creation Agents",
    "- Optimize every concept for CTR (click/scroll-stop), AVD (average view duration), and AVP (average view percentage).",
    "- Lock Title + Thumbnail (or 4:5 Facebook Page image frame) BEFORE scripting or shooting.",
    "- Apply Cialdini's 7 Principles ethically: Perceptual Contrast, honest Scarcity, genuine Social Proof, Liking, Reciprocation (value first), Commitment & Consistency (early micro-commitments), Authority (receipts + honest caveats), and Unity (shared 'we' identity).",
    "- Cross-platform 2024-2026 Facebook Public Page rules: same core viral craft, but native watermark-free uploads, sound-off readable first 2-3s for Reels, original 4:5/1:1 images with 1-2 line captions, and ZERO engagement bait, irrelevant long captions, hashtag stuffing, or scraped reposts.",
    "- Never invent quotes, fake statistics, or fabricated claims.",
    "",
    "## Pre-Flight Video Scorecard Rubric (Score 1-5 Each, Max 30)",
  ];

  for (const c of SCORECARD_CRITERIA) {
    lines.push(
      `- **${c.key}** (${c.label}): ${c.description}`,
      `  - 1/5: ${c.lowAnchor}`,
      `  - 5/5: ${c.highAnchor}`,
      `  - Related lesson: ${LIVE_ORIGIN}/lessons/${c.relatedLessonSlug}`
    );
  }

  lines.push("", "## Full 21-Lesson Linear Curriculum");

  for (const stage of STAGES) {
    lines.push(
      "",
      `### Module ${stage.number}: ${stage.shortName}`,
      stage.subtitle
    );
    const stageLessons = lessons.filter((l) => l.stage === stage.id);
    for (const l of stageLessons) {
      lines.push(
        "",
        `#### Lesson ${String(l.order).padStart(2, "0")}: ${l.title}`,
        `- Slug: \`${l.slug}\` | Track: ${categoryLabel(l.category)} | Difficulty: ${l.difficulty} | Est: ${l.estimatedMinutes}m`,
        `- URL: ${LIVE_ORIGIN}/lessons/${l.slug}`,
        `- Tags: ${l.tags.join(", ")}`,
        `- **Claim:** ${l.claim}`,
        `- **Why It Works:** ${l.whyItWorks}`,
        `- **Breakdown (${l.breakdown.title}):** ${l.breakdown.context}`
      );
      if (l.breakdown.contrast) {
        lines.push(
          `  - Weak (${l.breakdown.contrast.weakLabel}): ${l.breakdown.contrast.weak}`,
          `  - Strong (${l.breakdown.contrast.strongLabel}): ${l.breakdown.contrast.strong}`
        );
      }
      lines.push(`  - Takeaway: ${l.breakdown.takeaway}`);
      lines.push("- **Action Checklist:**");
      for (const step of l.howToApply) {
        lines.push(`  - [ ] ${step}`);
      }
      lines.push("- **Common Mistakes / Traps:**");
      for (const trap of l.commonMistakes) {
        lines.push(`  - ${trap}`);
      }
      lines.push("- **Verified Primary Sources:**");
      for (const src of l.sources) {
        lines.push(
          `  - ${src.title}${src.date ? ` (${src.date})` : ""}: ${src.url}`
        );
      }
    }
  }

  return lines.join("\n") + "\n";
}

export function buildPlaybookJson() {
  const lessons = getAllLessons();
  return {
    name: SITE.name,
    url: LIVE_ORIGIN,
    description: SITE.description,
    disclaimer: SITE.disclaimer,
    agentEndpoints: {
      llmsTxt: `${LIVE_ORIGIN}/llms.txt`,
      llmsFullTxt: `${LIVE_ORIGIN}/llms-full.txt`,
      playbookJson: `${LIVE_ORIGIN}/api/playbook`,
      lessonJsonTemplate: `${LIVE_ORIGIN}/api/lessons/{slug}`,
      scorecardApi: `${LIVE_ORIGIN}/api/scorecard`,
    },
    lessonCount: lessons.length,
    modules: STAGES.map((s) => ({
      ...s,
      lessonSlugs: lessons.filter((l) => l.stage === s.id).map((l) => l.slug),
    })),
    facebookCrossover2024To2026: FACEBOOK_CROSSOVER_SUMMARY,
    scorecardRubric: SCORECARD_CRITERIA,
    lessons: lessons.map((l) => ({
      ...l,
      moduleNumber: getStageMeta(l.stage).number,
      moduleName: getStageMeta(l.stage).shortName,
      url: `${LIVE_ORIGIN}/lessons/${l.slug}`,
      apiUrl: `${LIVE_ORIGIN}/api/lessons/${l.slug}`,
    })),
  };
}

export function evaluateScorecardPayload(input: {
  channel?: string;
  title?: string;
  concept?: string;
  thumbnailIdea?: string;
  facebookRepurposePlan?: string;
  scores?: Partial<Record<ScorecardCriterionKey, number>>;
}) {
  const clampScore = (v: unknown) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return 3;
    return Math.max(1, Math.min(5, Math.round(n)));
  };

  const normalizedScores: Record<ScorecardCriterionKey, number> = {
    concept: clampScore(input.scores?.concept),
    ctr: clampScore(input.scores?.ctr),
    alignment: clampScore(input.scores?.alignment),
    hook: clampScore(input.scores?.hook),
    retention: clampScore(input.scores?.retention),
    leverage: clampScore(input.scores?.leverage),
  };

  const totalScore = Object.values(normalizedScores).reduce((a, b) => a + b, 0);
  const grade = computeScorecardGrade(totalScore);

  const verdict =
    grade === "S"
      ? "Greenlight immediately — strong packaging, hook, and payoff alignment."
      : grade === "A"
        ? "Shoot-ready — solid across the board; polish any 3/5 spots before filming."
        : grade === "B"
          ? "Promising draft — sharpen flagged weak spots before committing shoot hours."
          : grade === "C"
            ? "Needs packaging work — reframe concept contrast or first-5-second hook first."
            : "Hold the shoot — rework concept clarity and thumbnail promise before filming.";

  const weakSpots = SCORECARD_CRITERIA.filter(
    (c) => normalizedScores[c.key] <= 3
  ).map((c) => ({
    key: c.key,
    label: c.label,
    score: normalizedScores[c.key],
    targetFor5: c.highAnchor,
    lessonSlug: c.relatedLessonSlug,
    lessonTitle: c.relatedLessonTitle,
    lessonUrl: `${LIVE_ORIGIN}/lessons/${c.relatedLessonSlug}`,
  }));

  const params = new URLSearchParams({ tab: "scorecard" });
  if (input.channel) params.set("channel", input.channel.slice(0, 80));
  if (input.title) params.set("title", input.title.slice(0, 140));
  if (input.concept) params.set("concept", input.concept.slice(0, 300));
  if (input.thumbnailIdea)
    params.set("thumb", input.thumbnailIdea.slice(0, 300));
  if (input.facebookRepurposePlan)
    params.set("fb", input.facebookRepurposePlan.slice(0, 240));
  for (const [k, v] of Object.entries(normalizedScores)) {
    params.set(`s_${k}`, String(v));
  }

  return {
    channel: input.channel ?? "",
    title: input.title ?? "",
    concept: input.concept ?? "",
    thumbnailIdea: input.thumbnailIdea ?? "",
    facebookRepurposePlan: input.facebookRepurposePlan ?? "",
    scores: normalizedScores,
    totalScore,
    maxScore: 30,
    grade,
    verdict,
    weakSpots,
    prefillLabUrl: `${LIVE_ORIGIN}/lab?${params.toString()}`,
  };
}
