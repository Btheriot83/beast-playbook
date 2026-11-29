export type LessonCategory = "viral" | "money";

export type LessonStageId =
  | "foundation"
  | "packaging"
  | "execution"
  | "flywheel"
  | "facebook";

export type LessonDifficulty = "Foundational" | "Tactical" | "Operator";

export type Source = {
  title: string;
  url: string;
  date?: string | null;
  note?: string;
};

export type LessonBreakdown = {
  title: string;
  context: string;
  contrast?: {
    weakLabel: string;
    weak: string;
    strongLabel: string;
    strong: string;
  };
  takeaway: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type Lesson = {
  slug: string;
  order: number;
  stage: LessonStageId;
  title: string;
  category: LessonCategory;
  estimatedMinutes: number;
  difficulty: LessonDifficulty;
  tags: string[];
  claim: string;
  whyItWorks: string;
  howToApply: string[];
  commonMistakes: string[];
  breakdown: LessonBreakdown;
  quiz: QuizQuestion[];
  notesPrompt: string;
  sources: Source[];
};

export type LessonStatus =
  | "not_started"
  | "in_progress"
  | "completed"
  | "mastered";

export type LessonProgress = {
  status: LessonStatus;
  bookmarked: boolean;
  checkedActions: number[];
  quizAnswers: Record<string, number>;
  notes: string;
  completedAt?: string;
  lastVisitedAt?: string;
  updatedAt?: string;
};

export type ScorecardCriterionKey =
  | "concept"
  | "ctr"
  | "alignment"
  | "hook"
  | "retention"
  | "leverage";

export type VideoScorecard = {
  id: string;
  channel?: string;
  title: string;
  concept: string;
  thumbnailIdea: string;
  facebookRepurposePlan?: string;
  scores: Record<ScorecardCriterionKey, number>;
  totalScore: number;
  grade: "S" | "A" | "B" | "C" | "Needs Rework";
  createdAt: string;
  updatedAt: string;
};

export type ContentPlatform =
  | "YouTube"
  | "Cross-Posted (YT + FB)"
  | "Facebook Reels / Video"
  | "Facebook Page Image / Post";

export type IterationLever =
  | "Packaging / CTR"
  | "Hook / First 30s"
  | "Pacing / AVD"
  | "Concept Clarity"
  | "Creativity / Budget"
  | "Sponsor / Monetization"
  | "Editing / Story"
  | "FB Image / Share Trigger";

export type IterationEntry = {
  id: string;
  videoNumber: number;
  channel?: string;
  title: string;
  platform?: ContentPlatform;
  publishedDate: string;
  lever: IterationLever;
  oneImprovement: string;
  ctr?: string;
  avp?: string;
  avd?: string;
  views?: string;
  takeaway: string;
  createdAt: string;
};

export type PlaybookState = {
  version: 2;
  lessons: Record<string, LessonProgress>;
  activityDates: string[];
  lastLessonSlug?: string;
  scorecards: VideoScorecard[];
  iterationLog: IterationEntry[];
};
