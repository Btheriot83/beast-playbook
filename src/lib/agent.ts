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
    "Export clean, watermark-free 9:16 vertical Reels from original shoots; make the first 2-3 seconds readable with sound OFF (<=8 words on screen).",
    "Post original 4:5 or 1:1 thumbnail-grade Page images (before/after, visual proof, side-by-side contrast) with 1-2 sentence non-bait captions.",
    "Avoid Meta's 2025-2026 penalties: no scraped/unoriginal reposts, no third-party watermarks, no explicit engagement bait ('Comment YES!'), no long irrelevant captions, no hashtag stuffing, and use licensed/Meta Sound Collection audio.",
  ],
};

export const MULTI_PAGE_POSTIZ_PROTOCOL = {
  architecture: {
    pilotFirst:
      "Prove 1 Page + 1 format + 1 money path before expanding to a fleet.",
    igPairing:
      "Strict 1:1 Facebook Page <-> Instagram Business linking via Desktop Settings -> Linked Accounts with full Page Admin and blanket Meta auto-cross-posting OFF.",
    contextIsolation:
      "Never merge multiple niche Pages into one mega-prompt (LLM task accuracy drops 66.5% -> 40.4% at 7.5k tokens -> 25.9% at 30k tokens). Isolate per-Page workspace: page-brief.md, 1-page style-guide.md, avoid-slop.md, content-log.md (40-post / 30-day topic + perceptual-hash image dedup), postiz-channels.md, and draft/ -> approved/ -> archived/ folders.",
  },
  agentTeamAndHumanGates: {
    roles: [
      "Chief of Staff: scores >=15 topics 1-10, kills <7 ('empty slot > weak post').",
      "Researcher: mines competitor Pages & neighboring-niche mechanisms (>=5x account median or 1M+ from <1M followers); flags live-verified vs secondary sources.",
      "Writer: fed tight 400-900 token Writer Context Packet; writes 3 distinct angles; checks last 40 content-log entries & week-wide hook diversity.",
      "Independent Critic (different agent/model): enforces >=8/10 (or >=8/12 Save/Shareability) + 54-pattern Avoid-Slop filter + Viral Postmortem citing exact lines.",
      "Deterministic Visual Composer: no_agent PIL/Sharp/FFmpeg rendering (0 tokens) + hybrid rights-cleared library.",
      "Postiz Draft Scheduler: pure placement, zero copy editing.",
    ],
    humanGates: [
      "Gate 1 (Script/Concept): Human approves words, sources, and test variable before render spend.",
      "Gate 2 (Finished Post): Human checks 9-post visual grid & robotic tone in Postiz draft queue before flipping draft -> schedule.",
    ],
    hardBoundary:
      "Agents ONLY create Postiz type: 'draft' posts (defends against robotic-tone engagement loss and unsolved prompt injection in browsing agents).",
  },
  trialReelsTesting: {
    method:
      "Lock proven body & CTA; test 5 structurally different sound-off openings (<=8 words on screen) across separate days via paired IG Business Trial Reels.",
    postizFlags: {
      post_type: "post",
      is_trial_reel: true,
      graduation_strategy: "MANUAL",
    },
    capsAndRead:
      "Start 1-2/day, cap <=5/day; read at 48 hours (views, 3s hold, watch time, shares, saves); graduate winners to Facebook as fresh native uploads + structural variations (new story/character/scenario).",
    threeTierJudgmentRule:
      "1 post = no decision; 48h Trial Reels = pick winning opening on proven body; ~30 posts = judge a brand-new format.",
  },
  postizTechnicalContract: {
    hosting: "Postiz Cloud (avoid self-hosted Docker OAuth/disk failures).",
    auth: "OAuth MCP (https://mcp.postiz.com/mcp-oauth-dynamic) or REST https://api.postiz.com/public/v1 with raw Authorization header stored as secret (never pasted in chat). Cache integrationList + integrationSchema in postiz-channels.md.",
    uploadFirst:
      "Always upload media via POST /public/v1/upload or `postiz upload <file>` and pass persistent HTTPS .path (never local paths, hotlinked social CDNs, or expiring S3 URLs).",
    rateLimitAndTiming:
      "30 req/hr cap (batch requests, respect 429 exponential backoff); convert US prime time (09:00-21:00) to ISO 8601 UTC; outbound links in first comment (~15m delay via -c 'main' -c 'reply', never in caption).",
    idempotencyAndCadence:
      "3-way duplicate guard (local/Notion status, stored Postiz ID, live queue) + Postiz ID write-back; handle 400/401/413/429 explicitly; NEVER silently retry failed publishes. Cadence: 1-2/day/Page (max 3/day reviewed on mature Pages), >=3-4h spacing, +/-60-90m cross-Page jitter, >=7-day buffer (alert <3d / 6 posts), Facebook AI label ON, human replies to comments/DMs.",
  },
  weeklyFourBucketRead: {
    baseline:
      "Pull `postiz analytics:post <id>` / GET /analytics/post/:postId (24h, 72h, 7d) + native Insights against each Page's own 30-day rolling median.",
    buckets: {
      highViewsPaying: "Produce 3 structural variations this week.",
      highViewsNotPaying:
        "Keep hook; fix CTA, first comment, offer, or Meta Business Suite eligibility.",
      lowViewsPaying: "Keep angle/offer; test 3 new sound-off openings.",
      lowViewsNotPaying: "Retire format and log why in failure-log.md.",
    },
    statisticalDiscipline:
      "Winner = >=3x Page 30-day median (shares, saves, meaningful comments, revenue); >=6 posts for a pattern; 3 consecutive winning weeks to change default slots; change 1 variable at a time; freeze live posts.",
  },
  meta2025To2026RedLineRejections: [
    "No scraping/ripping others' YouTube Shorts to stitch CTAs onto (copyright + Meta LOC strike).",
    "No mirrored / 1.1x-speed / slightly-cropped '5x versions' reposting on Facebook Pages.",
    "No 3D-hook clip splicing onto already-posted videos or mass uncurated AI-slop story farms.",
    "No posting identical copy or media across multiple owned Facebook Pages.",
    "No iPhone/WebDriverAgent device farms, bought starter followers, or proxy geo-spoofing.",
    "No uncredited Pinterest scraping or hotlinking social CDN URLs.",
    "No fake-person AI testimonials, undisclosed AI photorealism of real people, or spammy auto-comment Plugs / engagement bait.",
  ],
};

export function buildLlmsTxt(): string {
  const lessons = getAllLessons();
  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> Citation-first viral content, creator monetization, and Multi-Page Postiz Operating System combining MrBeast's public lessons, Dr. Robert Cialdini's 7 Principles of Persuasion (Influence, New and Expanded), 2024-2026 Facebook Public Page monetization, and a 30-post Postiz 2026 operational synthesis.`,
    `> Unofficial educational synthesis. Not affiliated with or endorsed by MrBeast, Beast Industries, Meta, or Postiz.`,
    "",
    "## Agent Endpoints",
    `- Full Markdown Playbook (single-fetch context): ${LIVE_ORIGIN}/llms-full.txt`,
    `- Full Structured JSON API: ${LIVE_ORIGIN}/api/playbook`,
    `- Individual Lesson JSON: ${LIVE_ORIGIN}/api/lessons/{slug}`,
    `- Video Pre-Flight Scorecard API (GET schema / POST grade + prefill URL): ${LIVE_ORIGIN}/api/scorecard`,
    `- Human Facebook & Postiz Operating Hub: ${LIVE_ORIGIN}/facebook`,
    `- Human Creator Lab (Scorecard, Rule of 100 & Multi-Page Fleet): ${LIVE_ORIGIN}/lab`,
    "",
    "## How an Agent Should Use This Playbook When Creating Content",
    `1. Fetch \`/llms-full.txt\` or \`/api/playbook\` once to load all ${lessons.length} lessons across ${STAGES.length} modules, Cialdini principles, Facebook 2024-2026 rules, and the Multi-Page Postiz Protocol.`,
    "2. Operate inside an isolated per-Page workspace (400-900 token Writer Context Packet; never merge multiple niche Pages into one mega-prompt).",
    "3. Lock Title + Thumbnail / 4:5 Image concept before scripting/shooting, pass an Independent Critic (>=8/10 + Avoid-Slop), and score via `POST /api/scorecard`.",
    "4. Hard security & quality boundary: ONLY create Postiz `type: \"draft\"` posts (upload-first CDN, <=30 req/hr batching, ISO UTC, first-comment links, 3-way dedup, never silently retry failed publishes). Human approves Gate 1 (Script) and Gate 2 (Finished Post).",
    "5. Strictly enforce Meta 2025-2026 Red-Line Rejections (no ripped Shorts, no mirrored/1.1x clones, no identical cross-Page reposts, no engagement bait, no fake testimonials or device farms).",
    "",
    `## ${STAGES.length}-Module Linear Course Path (${lessons.length} Lessons)`,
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
    `# ${SITE.name} — Full Agent Context (${STAGES.length} Modules · ${lessons.length} Lessons)`,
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
    "- Cross-platform 2024-2026 Facebook Public Page rules: same core viral craft, native watermark-free uploads, sound-off readable first 2-3s (<=8 words) for Reels, original 4:5/1:1 images with 1-2 line captions, and ZERO engagement bait, irrelevant long captions, hashtag stuffing, or scraped reposts.",
    "- Never invent quotes, fake statistics, or fabricated claims.",
    "",
    "## Multi-Page Postiz & Agent Operating Protocol (Module 6)",
    `- **Isolation & Pilot Rule:** ${MULTI_PAGE_POSTIZ_PROTOCOL.architecture.pilotFirst} ${MULTI_PAGE_POSTIZ_PROTOCOL.architecture.igPairing} ${MULTI_PAGE_POSTIZ_PROTOCOL.architecture.contextIsolation}`,
    "- **Narrow Role Split:**",
    ...MULTI_PAGE_POSTIZ_PROTOCOL.agentTeamAndHumanGates.roles.map(
      (r) => `  - ${r}`
    ),
    "- **Two Human Gates & Draft Boundary:**",
    ...MULTI_PAGE_POSTIZ_PROTOCOL.agentTeamAndHumanGates.humanGates.map(
      (g) => `  - ${g}`
    ),
    `  - Hard Boundary: ${MULTI_PAGE_POSTIZ_PROTOCOL.agentTeamAndHumanGates.hardBoundary}`,
    `- **Trial Reels Opening Lab:** ${MULTI_PAGE_POSTIZ_PROTOCOL.trialReelsTesting.method} Flags: \`{"post_type":"post","is_trial_reel":true,"graduation_strategy":"MANUAL"}\`. ${MULTI_PAGE_POSTIZ_PROTOCOL.trialReelsTesting.capsAndRead} Three-Tier Rule: ${MULTI_PAGE_POSTIZ_PROTOCOL.trialReelsTesting.threeTierJudgmentRule}`,
    "- **Postiz Cloud Technical Contract:**",
    `  - Hosting & Auth: ${MULTI_PAGE_POSTIZ_PROTOCOL.postizTechnicalContract.hosting} ${MULTI_PAGE_POSTIZ_PROTOCOL.postizTechnicalContract.auth}`,
    `  - Upload-First CDN: ${MULTI_PAGE_POSTIZ_PROTOCOL.postizTechnicalContract.uploadFirst}`,
    `  - Rate Limits & Timing: ${MULTI_PAGE_POSTIZ_PROTOCOL.postizTechnicalContract.rateLimitAndTiming}`,
    `  - Idempotency & Cadence: ${MULTI_PAGE_POSTIZ_PROTOCOL.postizTechnicalContract.idempotencyAndCadence}`,
    "- **Weekly Four-Bucket Analytics Read:**",
    `  - Baseline: ${MULTI_PAGE_POSTIZ_PROTOCOL.weeklyFourBucketRead.baseline}`,
    `  - High Views + Paying: ${MULTI_PAGE_POSTIZ_PROTOCOL.weeklyFourBucketRead.buckets.highViewsPaying}`,
    `  - High Views + Not Paying: ${MULTI_PAGE_POSTIZ_PROTOCOL.weeklyFourBucketRead.buckets.highViewsNotPaying}`,
    `  - Low Views + Paying: ${MULTI_PAGE_POSTIZ_PROTOCOL.weeklyFourBucketRead.buckets.lowViewsPaying}`,
    `  - Low Views + Not Paying: ${MULTI_PAGE_POSTIZ_PROTOCOL.weeklyFourBucketRead.buckets.lowViewsNotPaying}`,
    `  - Statistical Discipline: ${MULTI_PAGE_POSTIZ_PROTOCOL.weeklyFourBucketRead.statisticalDiscipline}`,
    "- **Explicit Meta 2025-2026 Red-Line Rejections (NEVER execute on Facebook Pages):**",
    ...MULTI_PAGE_POSTIZ_PROTOCOL.meta2025To2026RedLineRejections.map(
      (x) => `  - REJECT: ${x}`
    ),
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

  lines.push("", `## Full ${lessons.length}-Lesson Linear Curriculum`);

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
    moduleCount: STAGES.length,
    lessonCount: lessons.length,
    modules: STAGES.map((s) => ({
      ...s,
      lessonSlugs: lessons.filter((l) => l.stage === s.id).map((l) => l.slug),
    })),
    facebookCrossover2024To2026: FACEBOOK_CROSSOVER_SUMMARY,
    multiPagePostizProtocol: MULTI_PAGE_POSTIZ_PROTOCOL,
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
