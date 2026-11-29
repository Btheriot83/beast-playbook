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
  accent: "violet" | "sky" | "emerald" | "blue";
};

export const STAGES: StageMeta[] = [
  {
    id: "foundation",
    number: 1,
    name: "Stage 1: North Stars & Packaging",
    shortName: "North Stars & Packaging",
    subtitle:
      "Master the three metrics that decide distribution, lock title + thumbnail before filming, and sharpen concepts for instant 1-second curiosity.",
    trackLabel: "Go viral",
    accent: "violet",
  },
  {
    id: "execution",
    number: 2,
    name: "Stage 2: Hooks, Craft & Iteration",
    shortName: "Hooks, Craft & Iteration",
    subtitle:
      "Deliver on the click promise in the first seconds, replace lazy spend with sharper ideas, and compound skill through the Rule of 100.",
    trackLabel: "Go viral",
    accent: "sky",
  },
  {
    id: "flywheel",
    number: 3,
    name: "Stage 3: Monetization, Trust & Flywheel",
    shortName: "Monetization, Trust & Flywheel",
    subtitle:
      "Protect trust as your core balance-sheet asset, reinvest into bigger content, stack owned products on top of attention, and scale taste.",
    trackLabel: "Make money",
    accent: "emerald",
  },
  {
    id: "facebook",
    number: 4,
    name: "Stage 4: Facebook Public Pages & Cross-Platform (2024–2026)",
    shortName: "Facebook Pages & Cross-Platform",
    subtitle:
      "Turn the exact same viral craft into Facebook Reels, high-share native Page images, and unified Facebook Content Monetization under Meta’s 2024–2026 rules.",
    trackLabel: "YouTube ↔ Facebook",
    accent: "blue",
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
