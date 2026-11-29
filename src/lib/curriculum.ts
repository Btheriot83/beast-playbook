import type {
  ContentPlatform,
  LessonCategory,
  LessonStageId,
  ScorecardCriterionKey,
  IterationLever,
} from "./types";

export type StageMeta = {
  id: LessonStageId;
  number: number;
  name: string;
  shortName: string;
  subtitle: string;
  trackLabel: string;
  accent: "violet" | "sky" | "emerald" | "blue" | "gold";
};

export const STAGES: StageMeta[] = [
  {
    id: "foundation",
    number: 1,
    name: "Module 1: Attention & Persuasion Psychology",
    shortName: "Attention & Persuasion Psychology",
    subtitle:
      "Combine MrBeast’s CTR/AVD/AVP north stars with Cialdini’s Scarcity, Social Proof, and Perceptual Contrast to engineer ideas strangers click immediately.",
    trackLabel: "Lessons 01–04",
    accent: "violet",
  },
  {
    id: "packaging",
    number: 2,
    name: "Module 2: Packaging, Identity & Audience Unity",
    shortName: "Packaging, Identity & Audience Unity",
    subtitle:
      "Run high-volume thumbnail tests, build face recognition, and apply Cialdini’s Liking, Unity (7th Principle), and Reciprocation to turn clicks into a loyal tribe.",
    trackLabel: "Lessons 05–07",
    accent: "sky",
  },
  {
    id: "execution",
    number: 3,
    name: "Module 3: Hooks, Commitment & The Rule of 100",
    shortName: "Hooks, Commitment & The Rule of 100",
    subtitle:
      "Confirm the click promise fast, stack Commitment, Consistency & Authority to hold retention, use creative constraints, and ship 100 deliberate reps.",
    trackLabel: "Lessons 08–11",
    accent: "sky",
  },
  {
    id: "flywheel",
    number: 4,
    name: "Module 4: Monetization, Trust & The Creator Flywheel",
    shortName: "Monetization, Trust & Flywheel",
    subtitle:
      "Protect trust as your balance sheet, reinvest into bigger creative, treat content as CAC, stack owned products, and scale taste with cloning and consultants.",
    trackLabel: "Lessons 12–18",
    accent: "emerald",
  },
  {
    id: "facebook",
    number: 5,
    name: "Module 5: Facebook Public Pages & Cross-Platform (2024–2026)",
    shortName: "Facebook Public Pages (2024–2026)",
    subtitle:
      "Multiply every shoot across Facebook Reels, thumbnail-grade viral Page images, and Meta’s unified Content Monetization program without triggering spam penalties.",
    trackLabel: "Lessons 19–21",
    accent: "blue",
  },
  {
    id: "postiz",
    number: 6,
    name: "Module 6: Multi-Page Operations, Testing & Postiz Distribution",
    shortName: "Multi-Page Ops & Postiz Distribution",
    subtitle:
      "Scale isolated multi-Page fleets with narrow anti-slop agents, two human gates, Instagram Trial Reels opening tests, Postiz Cloud draft-only pipelines, and weekly Four-Bucket analytics.",
    trackLabel: "Lessons 22–26",
    accent: "gold",
  },
];

export function getStageMeta(stageId: LessonStageId): StageMeta {
  return STAGES.find((s) => s.id === stageId) ?? STAGES[0];
}

export function categoryLabel(category: LessonCategory): string {
  return category === "viral" ? "Go viral" : "Make money";
}

export type ScorecardCriterion = {
  key: ScorecardCriterionKey;
  label: string;
  shortLabel: string;
  description: string;
  lowAnchor: string;
  midAnchor: string;
  highAnchor: string;
  relatedLessonSlug: string;
  relatedLessonTitle: string;
};

export const SCORECARD_CRITERIA: ScorecardCriterion[] = [
  {
    key: "concept",
    label: "Extreme & Specific Concept",
    shortLabel: "Concept",
    description:
      "Is the core premise instantly distinct, visual, and specific rather than vague lifestyle framing?",
    lowAnchor: "Vague topic ('A day in my life' / 'My front yard')",
    midAnchor: "Clear premise, but familiar or mildly interesting",
    highAnchor: "Unmistakable, visual, high-intrigue premise in one phrase",
    relatedLessonSlug: "extreme-specific-concepts",
    relatedLessonTitle: "Extreme, specific concepts beat vague ones",
  },
  {
    key: "ctr",
    label: "CTR Packaging Strength",
    shortLabel: "CTR Package",
    description:
      "Did you test multiple title/thumbnail angles, and can a stranger parse the thumbnail in under 1 second at phone size?",
    lowAnchor: "1st draft title/thumb, cluttered at small size",
    midAnchor: "Clean image, a few title options brainstormed",
    highAnchor: "10+ concepts narrowed down; crystal-clear 1-second mobile read",
    relatedLessonSlug: "volume-packaging-tests",
    relatedLessonTitle: "High-volume packaging tests beat one clever guess",
  },
  {
    key: "alignment",
    label: "Title + Thumbnail Promise Alignment",
    shortLabel: "Promise",
    description:
      "Are title and thumbnail locked before shooting, and can the real footage honestly fulfill every expectation they create?",
    lowAnchor: "Exaggerated clickbait or packaging left for upload day",
    midAnchor: "Mostly accurate, minor gap between thumb and actual shoot",
    highAnchor: "Locked pre-shoot; every visual cue is genuinely delivered on camera",
    relatedLessonSlug: "packaging-before-production",
    relatedLessonTitle: "Lock title and thumbnail before you shoot",
  },
  {
    key: "hook",
    label: "First-5-Second Hook Match",
    shortLabel: "Hook",
    description:
      "Do the opening 5–15 seconds visually and verbally confirm the exact promise of the click with zero logo stall?",
    lowAnchor: "Slow greeting, channel intro, or unrelated preamble",
    midAnchor: "Mentions the premise within 20s, mild visual payoff",
    highAnchor: "Instant visual + verbal confirmation in <5s, immediate forward momentum",
    relatedLessonSlug: "hook-matches-promise",
    relatedLessonTitle: "The hook must match the click promise—fast",
  },
  {
    key: "retention",
    label: "Retention & AVD Payoff",
    shortLabel: "Retention",
    description:
      "Does the middle escalate stakes and pay off the curiosity loop without dead air so AVD and AVP stay high?",
    lowAnchor: "Premise peaks early; repetitive middle with clear drop-off risks",
    midAnchor: "Solid pacing, some predictable stretches before the ending",
    highAnchor: "Escalating beats designed around the retention graph from start to finish",
    relatedLessonSlug: "ctr-avd-avp-north-stars",
    relatedLessonTitle: "CTR, AVD, and AVP are the three north stars",
  },
  {
    key: "leverage",
    label: "Creativity-to-Budget Leverage",
    shortLabel: "Creativity",
    description:
      "Are you using clever framing and constraints to maximize memorability instead of wasting effort or money off-camera?",
    lowAnchor: "High cost/effort spent on details viewers won't notice on a phone",
    midAnchor: "Reasonable effort, but could be reframed to hit harder",
    highAnchor: "Smart creative twist makes the concept punch far above its budget",
    relatedLessonSlug: "creativity-before-budget",
    relatedLessonTitle: "Ideas don’t need money—creativity saves money",
  },
];

export const CONTENT_PLATFORMS: ContentPlatform[] = [
  "YouTube",
  "Cross-Posted (YT + FB)",
  "Facebook Reels / Video",
  "Facebook Page Image / Post",
];

export const ITERATION_LEVERS: IterationLever[] = [
  "Packaging / CTR",
  "Hook / First 30s",
  "Pacing / AVD",
  "Concept Clarity",
  "Creativity / Budget",
  "Editing / Story",
  "FB Image / Share Trigger",
  "Trial Reel / Opening Test",
  "Postiz / Distribution",
  "Sponsor / Monetization",
];

export function computeScorecardGrade(
  totalScore: number
): "S" | "A" | "B" | "C" | "Needs Rework" {
  if (totalScore >= 27) return "S";
  if (totalScore >= 23) return "A";
  if (totalScore >= 19) return "B";
  if (totalScore >= 15) return "C";
  return "Needs Rework";
}
