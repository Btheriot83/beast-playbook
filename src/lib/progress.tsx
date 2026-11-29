"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import type {
  FleetPage,
  IterationEntry,
  Lesson,
  LessonCategory,
  LessonProgress,
  LessonStageId,
  LessonStatus,
  PlaybookState,
  VideoScorecard,
} from "./types";

const STORAGE_KEY = "beast-playbook:state:v2";

const DEFAULT_LESSON_PROGRESS: LessonProgress = {
  status: "not_started",
  bookmarked: false,
  checkedActions: [],
  quizAnswers: {},
  notes: "",
};

const EMPTY_STATE: PlaybookState = {
  version: 2,
  lessons: {},
  activityDates: [],
  lastLessonSlug: undefined,
  scorecards: [],
  iterationLog: [],
  fleetPages: [],
};

function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function recordToday(dates: string[]): string[] {
  const today = getLocalDateKey();
  if (dates.includes(today)) return dates;
  return [...dates, today].sort();
}

export function computeStreaks(activityDates: string[]): {
  currentStreak: number;
  longestStreak: number;
  activeToday: boolean;
} {
  if (activityDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0, activeToday: false };
  }

  const unique = Array.from(new Set(activityDates)).sort();
  const today = getLocalDateKey();
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = getLocalDateKey(yesterdayDate);

  const activeToday = unique.includes(today);

  // Convert YYYY-MM-DD to UTC day index for safe arithmetic
  const toDayNum = (key: string) => {
    const [y, m, d] = key.split("-").map(Number);
    return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
  };

  const dayNums = unique.map(toDayNum);
  let longest = 1;
  let run = 1;
  for (let i = 1; i < dayNums.length; i++) {
    if (dayNums[i] === dayNums[i - 1] + 1) {
      run += 1;
      if (run > longest) longest = run;
    } else {
      run = 1;
    }
  }

  // Current streak must touch today or yesterday
  const lastKey = unique[unique.length - 1];
  let current = 0;
  if (lastKey === today || lastKey === yesterday) {
    current = 1;
    for (let i = dayNums.length - 2; i >= 0; i--) {
      if (dayNums[i + 1] - dayNums[i] === 1) {
        current += 1;
      } else {
        break;
      }
    }
  }

  return { currentStreak: current, longestStreak: longest, activeToday };
}

export function isLessonQuizPassed(
  lesson: Lesson,
  progress: LessonProgress
): boolean {
  if (lesson.quiz.length === 0) return true;
  return lesson.quiz.every(
    (q) => progress.quizAnswers[q.id] === q.correctIndex
  );
}

export function isLessonActionsComplete(
  lesson: Lesson,
  progress: LessonProgress
): boolean {
  if (lesson.howToApply.length === 0) return true;
  return progress.checkedActions.length >= lesson.howToApply.length;
}

export function isCompletedStatus(status: LessonStatus): boolean {
  return status === "completed" || status === "mastered";
}

function evaluateMasteryStatus(
  currentStatus: LessonStatus,
  lesson: Lesson,
  checkedActions: number[],
  quizAnswers: Record<string, number>
): LessonStatus {
  const allActionsDone =
    lesson.howToApply.length > 0 &&
    checkedActions.length >= lesson.howToApply.length;
  const quizPassed =
    lesson.quiz.length > 0 &&
    lesson.quiz.every((q) => quizAnswers[q.id] === q.correctIndex);

  if (allActionsDone && quizPassed && isCompletedStatus(currentStatus)) {
    return "mastered";
  }
  if (currentStatus === "mastered" && (!allActionsDone || !quizPassed)) {
    return "completed";
  }
  return currentStatus;
}

export type PlaybookStats = {
  totalLessons: number;
  completedCount: number;
  masteredCount: number;
  inProgressCount: number;
  notStartedCount: number;
  bookmarkedCount: number;
  percentComplete: number;
  totalActions: number;
  checkedActions: number;
  actionsPercent: number;
  totalQuizQuestions: number;
  answeredQuizQuestions: number;
  correctQuizQuestions: number;
  currentStreak: number;
  longestStreak: number;
  activeToday: boolean;
  byCategory: Record<
    LessonCategory,
    { total: number; completed: number; mastered: number; percent: number }
  >;
  byStage: Record<
    LessonStageId,
    { total: number; completed: number; mastered: number; percent: number }
  >;
  nextLesson: Lesson | null;
  remainingMinutes: number;
};

export function computePlaybookStats(
  lessons: Lesson[],
  state: PlaybookState
): PlaybookStats {
  const totalLessons = lessons.length;
  let completedCount = 0;
  let masteredCount = 0;
  let inProgressCount = 0;
  let bookmarkedCount = 0;
  let totalActions = 0;
  let checkedActions = 0;
  let totalQuizQuestions = 0;
  let answeredQuizQuestions = 0;
  let correctQuizQuestions = 0;
  let remainingMinutes = 0;

  const byCategory: PlaybookStats["byCategory"] = {
    viral: { total: 0, completed: 0, mastered: 0, percent: 0 },
    money: { total: 0, completed: 0, mastered: 0, percent: 0 },
  };

  const byStage: PlaybookStats["byStage"] = {
    foundation: { total: 0, completed: 0, mastered: 0, percent: 0 },
    packaging: { total: 0, completed: 0, mastered: 0, percent: 0 },
    execution: { total: 0, completed: 0, mastered: 0, percent: 0 },
    flywheel: { total: 0, completed: 0, mastered: 0, percent: 0 },
    facebook: { total: 0, completed: 0, mastered: 0, percent: 0 },
    postiz: { total: 0, completed: 0, mastered: 0, percent: 0 },
  };

  for (const lesson of lessons) {
    const p = state.lessons[lesson.slug] ?? DEFAULT_LESSON_PROGRESS;
    const done = isCompletedStatus(p.status);

    byCategory[lesson.category].total += 1;
    byStage[lesson.stage].total += 1;

    if (done) {
      completedCount += 1;
      byCategory[lesson.category].completed += 1;
      byStage[lesson.stage].completed += 1;
    } else {
      remainingMinutes += lesson.estimatedMinutes;
    }

    if (p.status === "mastered") {
      masteredCount += 1;
      byCategory[lesson.category].mastered += 1;
      byStage[lesson.stage].mastered += 1;
    } else if (p.status === "in_progress") {
      inProgressCount += 1;
    }

    if (p.bookmarked) bookmarkedCount += 1;

    totalActions += lesson.howToApply.length;
    checkedActions += Math.min(
      p.checkedActions.length,
      lesson.howToApply.length
    );

    totalQuizQuestions += lesson.quiz.length;
    for (const q of lesson.quiz) {
      if (typeof p.quizAnswers[q.id] === "number") {
        answeredQuizQuestions += 1;
        if (p.quizAnswers[q.id] === q.correctIndex) {
          correctQuizQuestions += 1;
        }
      }
    }
  }

  for (const cat of ["viral", "money"] as const) {
    const bucket = byCategory[cat];
    bucket.percent =
      bucket.total > 0 ? Math.round((bucket.completed / bucket.total) * 100) : 0;
  }

  for (const st of [
    "foundation",
    "packaging",
    "execution",
    "flywheel",
    "facebook",
    "postiz",
  ] as const) {
    const bucket = byStage[st];
    bucket.percent =
      bucket.total > 0 ? Math.round((bucket.completed / bucket.total) * 100) : 0;
  }

  const percentComplete =
    totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  const actionsPercent =
    totalActions > 0 ? Math.round((checkedActions / totalActions) * 100) : 0;

  // Determine recommended next lesson:
  // 1. If user has a lastLessonSlug that is NOT completed yet, resume it.
  // 2. Otherwise pick the first incomplete lesson in sequential order.
  // 3. If all are complete, pick the first non-mastered lesson, or lesson 1.
  let nextLesson: Lesson | null = null;
  if (state.lastLessonSlug) {
    const last = lessons.find((l) => l.slug === state.lastLessonSlug);
    if (last) {
      const lastProg = state.lessons[last.slug] ?? DEFAULT_LESSON_PROGRESS;
      if (!isCompletedStatus(lastProg.status)) {
        nextLesson = last;
      }
    }
  }
  if (!nextLesson) {
    nextLesson =
      lessons.find((l) => {
        const p = state.lessons[l.slug] ?? DEFAULT_LESSON_PROGRESS;
        return !isCompletedStatus(p.status);
      }) ??
      lessons.find((l) => {
        const p = state.lessons[l.slug] ?? DEFAULT_LESSON_PROGRESS;
        return p.status !== "mastered";
      }) ??
      lessons[0] ??
      null;
  }

  const streaks = computeStreaks(state.activityDates);

  return {
    totalLessons,
    completedCount,
    masteredCount,
    inProgressCount,
    notStartedCount: totalLessons - completedCount - inProgressCount,
    bookmarkedCount,
    percentComplete,
    totalActions,
    checkedActions,
    actionsPercent,
    totalQuizQuestions,
    answeredQuizQuestions,
    correctQuizQuestions,
    ...streaks,
    byCategory,
    byStage,
    nextLesson,
    remainingMinutes,
  };
}

type ProgressContextValue = {
  state: PlaybookState;
  lessons: Lesson[];
  stats: PlaybookStats;
  isHydrated: boolean;
  getLessonProgress: (slug: string) => LessonProgress;
  visitLesson: (slug: string) => void;
  setLessonStatus: (slug: string, status: LessonStatus, lesson?: Lesson) => void;
  toggleComplete: (slug: string, lesson: Lesson) => void;
  toggleBookmark: (slug: string) => void;
  toggleAction: (slug: string, index: number, lesson: Lesson) => void;
  answerQuiz: (
    slug: string,
    questionId: string,
    optionIndex: number,
    lesson: Lesson
  ) => void;
  resetQuiz: (slug: string, lesson: Lesson) => void;
  setNotes: (slug: string, notes: string) => void;
  saveScorecard: (scorecard: VideoScorecard) => void;
  deleteScorecard: (id: string) => void;
  addIterationEntry: (entry: IterationEntry) => void;
  updateIterationEntry: (entry: IterationEntry) => void;
  deleteIterationEntry: (id: string) => void;
  saveFleetPage: (page: FleetPage) => void;
  deleteFleetPage: (id: string) => void;
  exportJson: () => string;
  importJson: (raw: string) => { ok: boolean; error?: string };
  resetAll: () => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

function sanitizeState(raw: unknown): PlaybookState | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  const lessonsMap: Record<string, LessonProgress> = {};
  if (obj.lessons && typeof obj.lessons === "object") {
    for (const [slug, val] of Object.entries(
      obj.lessons as Record<string, unknown>
    )) {
      if (!val || typeof val !== "object") continue;
      const p = val as Record<string, unknown>;
      const validStatuses: LessonStatus[] = [
        "not_started",
        "in_progress",
        "completed",
        "mastered",
      ];
      const status = validStatuses.includes(p.status as LessonStatus)
        ? (p.status as LessonStatus)
        : "not_started";

      lessonsMap[slug] = {
        status,
        bookmarked: Boolean(p.bookmarked),
        checkedActions: Array.isArray(p.checkedActions)
          ? p.checkedActions.filter((n): n is number => typeof n === "number")
          : [],
        quizAnswers:
          p.quizAnswers && typeof p.quizAnswers === "object"
            ? Object.fromEntries(
                Object.entries(p.quizAnswers as Record<string, unknown>).filter(
                  ([, v]) => typeof v === "number"
                ) as [string, number][]
              )
            : {},
        notes: typeof p.notes === "string" ? p.notes : "",
        completedAt:
          typeof p.completedAt === "string" ? p.completedAt : undefined,
        lastVisitedAt:
          typeof p.lastVisitedAt === "string" ? p.lastVisitedAt : undefined,
        updatedAt: typeof p.updatedAt === "string" ? p.updatedAt : undefined,
      };
    }
  }

  return {
    version: 2,
    lessons: lessonsMap,
    activityDates: Array.isArray(obj.activityDates)
      ? obj.activityDates.filter((d): d is string => typeof d === "string")
      : [],
    lastLessonSlug:
      typeof obj.lastLessonSlug === "string" ? obj.lastLessonSlug : undefined,
    scorecards: Array.isArray(obj.scorecards)
      ? (obj.scorecards as VideoScorecard[])
      : [],
    iterationLog: Array.isArray(obj.iterationLog)
      ? (obj.iterationLog as IterationEntry[])
      : [],
    fleetPages: Array.isArray(obj.fleetPages)
      ? (obj.fleetPages as FleetPage[])
      : [],
  };
}

let cachedState: PlaybookState = EMPTY_STATE;
let hasLoadedStorage = false;
const storeListeners = new Set<() => void>();

function notifyStoreListeners() {
  for (const listener of storeListeners) {
    listener();
  }
}

function readStateFromStorage(): PlaybookState {
  if (typeof window === "undefined") return EMPTY_STATE;
  if (!hasLoadedStorage) {
    hasLoadedStorage = true;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = sanitizeState(JSON.parse(saved));
        if (parsed) {
          cachedState = parsed;
        }
      }
    } catch {
      // ignore corrupted storage
    }
  }
  return cachedState;
}

function writeStateToStorage(next: PlaybookState) {
  cachedState = next;
  hasLoadedStorage = true;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore quota errors
    }
  }
  notifyStoreListeners();
}

function subscribeStore(listener: () => void) {
  storeListeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      hasLoadedStorage = false;
      readStateFromStorage();
      notifyStoreListeners();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    storeListeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function subscribeNoop() {
  return () => {};
}

export function ProgressProvider({
  lessons,
  children,
}: {
  lessons: Lesson[];
  children: React.ReactNode;
}) {
  const state = useSyncExternalStore(
    subscribeStore,
    readStateFromStorage,
    () => EMPTY_STATE
  );
  const isHydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  const persist = useCallback(
    (updater: (prev: PlaybookState) => PlaybookState) => {
      const current = readStateFromStorage();
      const next = updater(current);
      writeStateToStorage(next);
    },
    []
  );

  const getLessonProgress = useCallback(
    (slug: string): LessonProgress => {
      return state.lessons[slug] ?? DEFAULT_LESSON_PROGRESS;
    },
    [state.lessons]
  );

  const visitLesson = useCallback(
    (slug: string) => {
      persist((prev) => {
        const existing = prev.lessons[slug] ?? DEFAULT_LESSON_PROGRESS;
        const now = new Date().toISOString();
        const nextStatus: LessonStatus =
          existing.status === "not_started" ? "in_progress" : existing.status;

        return {
          ...prev,
          lastLessonSlug: slug,
          activityDates:
            existing.status === "not_started"
              ? recordToday(prev.activityDates)
              : prev.activityDates,
          lessons: {
            ...prev.lessons,
            [slug]: {
              ...existing,
              status: nextStatus,
              lastVisitedAt: now,
            },
          },
        };
      });
    },
    [persist]
  );

  const setLessonStatus = useCallback(
    (slug: string, status: LessonStatus, lesson?: Lesson) => {
      persist((prev) => {
        const existing = prev.lessons[slug] ?? DEFAULT_LESSON_PROGRESS;
        const now = new Date().toISOString();
        let finalStatus = status;
        if (lesson && status === "completed") {
          finalStatus = evaluateMasteryStatus(
            "completed",
            lesson,
            existing.checkedActions,
            existing.quizAnswers
          );
        }
        return {
          ...prev,
          lastLessonSlug: slug,
          activityDates:
            status !== "not_started"
              ? recordToday(prev.activityDates)
              : prev.activityDates,
          lessons: {
            ...prev.lessons,
            [slug]: {
              ...existing,
              status: finalStatus,
              completedAt: isCompletedStatus(finalStatus)
                ? existing.completedAt ?? now
                : undefined,
              updatedAt: now,
            },
          },
        };
      });
    },
    [persist]
  );

  const toggleComplete = useCallback(
    (slug: string, lesson: Lesson) => {
      persist((prev) => {
        const existing = prev.lessons[slug] ?? DEFAULT_LESSON_PROGRESS;
        const now = new Date().toISOString();
        const currentlyDone = isCompletedStatus(existing.status);
        const nextStatus: LessonStatus = currentlyDone
          ? "in_progress"
          : evaluateMasteryStatus(
              "completed",
              lesson,
              existing.checkedActions,
              existing.quizAnswers
            );

        return {
          ...prev,
          lastLessonSlug: slug,
          activityDates: recordToday(prev.activityDates),
          lessons: {
            ...prev.lessons,
            [slug]: {
              ...existing,
              status: nextStatus,
              completedAt: isCompletedStatus(nextStatus) ? now : undefined,
              updatedAt: now,
            },
          },
        };
      });
    },
    [persist]
  );

  const toggleBookmark = useCallback(
    (slug: string) => {
      persist((prev) => {
        const existing = prev.lessons[slug] ?? DEFAULT_LESSON_PROGRESS;
        return {
          ...prev,
          lessons: {
            ...prev.lessons,
            [slug]: {
              ...existing,
              bookmarked: !existing.bookmarked,
              updatedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    [persist]
  );

  const toggleAction = useCallback(
    (slug: string, index: number, lesson: Lesson) => {
      persist((prev) => {
        const existing = prev.lessons[slug] ?? DEFAULT_LESSON_PROGRESS;
        const exists = existing.checkedActions.includes(index);
        const nextActions = exists
          ? existing.checkedActions.filter((i) => i !== index)
          : [...existing.checkedActions, index].sort((a, b) => a - b);

        let nextStatus: LessonStatus =
          existing.status === "not_started" ? "in_progress" : existing.status;
        nextStatus = evaluateMasteryStatus(
          nextStatus,
          lesson,
          nextActions,
          existing.quizAnswers
        );

        const now = new Date().toISOString();
        return {
          ...prev,
          lastLessonSlug: slug,
          activityDates: recordToday(prev.activityDates),
          lessons: {
            ...prev.lessons,
            [slug]: {
              ...existing,
              status: nextStatus,
              checkedActions: nextActions,
              completedAt: isCompletedStatus(nextStatus)
                ? existing.completedAt ?? now
                : undefined,
              updatedAt: now,
            },
          },
        };
      });
    },
    [persist]
  );

  const answerQuiz = useCallback(
    (slug: string, questionId: string, optionIndex: number, lesson: Lesson) => {
      persist((prev) => {
        const existing = prev.lessons[slug] ?? DEFAULT_LESSON_PROGRESS;
        const nextQuizAnswers = {
          ...existing.quizAnswers,
          [questionId]: optionIndex,
        };
        let nextStatus: LessonStatus =
          existing.status === "not_started" ? "in_progress" : existing.status;
        nextStatus = evaluateMasteryStatus(
          nextStatus,
          lesson,
          existing.checkedActions,
          nextQuizAnswers
        );

        const now = new Date().toISOString();
        return {
          ...prev,
          lastLessonSlug: slug,
          activityDates: recordToday(prev.activityDates),
          lessons: {
            ...prev.lessons,
            [slug]: {
              ...existing,
              status: nextStatus,
              quizAnswers: nextQuizAnswers,
              completedAt: isCompletedStatus(nextStatus)
                ? existing.completedAt ?? now
                : undefined,
              updatedAt: now,
            },
          },
        };
      });
    },
    [persist]
  );

  const resetQuiz = useCallback(
    (slug: string, lesson: Lesson) => {
      persist((prev) => {
        const existing = prev.lessons[slug] ?? DEFAULT_LESSON_PROGRESS;
        const nextStatus = evaluateMasteryStatus(
          existing.status,
          lesson,
          existing.checkedActions,
          {}
        );
        return {
          ...prev,
          lessons: {
            ...prev.lessons,
            [slug]: {
              ...existing,
              status: nextStatus,
              quizAnswers: {},
              updatedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    [persist]
  );

  const setNotes = useCallback(
    (slug: string, notes: string) => {
      persist((prev) => {
        const existing = prev.lessons[slug] ?? DEFAULT_LESSON_PROGRESS;
        const nextStatus: LessonStatus =
          existing.status === "not_started" && notes.trim().length > 0
            ? "in_progress"
            : existing.status;
        return {
          ...prev,
          activityDates:
            notes.trim().length > 0
              ? recordToday(prev.activityDates)
              : prev.activityDates,
          lessons: {
            ...prev.lessons,
            [slug]: {
              ...existing,
              status: nextStatus,
              notes,
              updatedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    [persist]
  );

  const saveScorecard = useCallback(
    (scorecard: VideoScorecard) => {
      persist((prev) => {
        const exists = prev.scorecards.some((s) => s.id === scorecard.id);
        const nextScorecards = exists
          ? prev.scorecards.map((s) => (s.id === scorecard.id ? scorecard : s))
          : [scorecard, ...prev.scorecards];
        return {
          ...prev,
          activityDates: recordToday(prev.activityDates),
          scorecards: nextScorecards,
        };
      });
    },
    [persist]
  );

  const deleteScorecard = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        scorecards: prev.scorecards.filter((s) => s.id !== id),
      }));
    },
    [persist]
  );

  const addIterationEntry = useCallback(
    (entry: IterationEntry) => {
      persist((prev) => ({
        ...prev,
        activityDates: recordToday(prev.activityDates),
        iterationLog: [...prev.iterationLog, entry].sort(
          (a, b) => a.videoNumber - b.videoNumber
        ),
      }));
    },
    [persist]
  );

  const updateIterationEntry = useCallback(
    (entry: IterationEntry) => {
      persist((prev) => ({
        ...prev,
        activityDates: recordToday(prev.activityDates),
        iterationLog: prev.iterationLog
          .map((e) => (e.id === entry.id ? entry : e))
          .sort((a, b) => a.videoNumber - b.videoNumber),
      }));
    },
    [persist]
  );

  const deleteIterationEntry = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        iterationLog: prev.iterationLog.filter((e) => e.id !== id),
      }));
    },
    [persist]
  );

  const saveFleetPage = useCallback(
    (page: FleetPage) => {
      persist((prev) => {
        const list = prev.fleetPages ?? [];
        const exists = list.some((p) => p.id === page.id);
        const nextFleet = exists
          ? list.map((p) => (p.id === page.id ? page : p))
          : [...list, page];
        return {
          ...prev,
          activityDates: recordToday(prev.activityDates),
          fleetPages: nextFleet,
        };
      });
    },
    [persist]
  );

  const deleteFleetPage = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        fleetPages: (prev.fleetPages ?? []).filter((p) => p.id !== id),
      }));
    },
    [persist]
  );

  const exportJson = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importJson = useCallback(
    (raw: string): { ok: boolean; error?: string } => {
      try {
        const parsed = JSON.parse(raw);
        const clean = sanitizeState(parsed);
        if (!clean) {
          return {
            ok: false,
            error: "File does not look like a Beast Playbook backup JSON.",
          };
        }
        persist(() => clean);
        return { ok: true };
      } catch {
        return { ok: false, error: "Invalid JSON syntax." };
      }
    },
    [persist]
  );

  const resetAll = useCallback(() => {
    persist(() => EMPTY_STATE);
  }, [persist]);

  const stats = useMemo(
    () => computePlaybookStats(lessons, state),
    [lessons, state]
  );

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      lessons,
      stats,
      isHydrated,
      getLessonProgress,
      visitLesson,
      setLessonStatus,
      toggleComplete,
      toggleBookmark,
      toggleAction,
      answerQuiz,
      resetQuiz,
      setNotes,
      saveScorecard,
      deleteScorecard,
      addIterationEntry,
      updateIterationEntry,
      deleteIterationEntry,
      saveFleetPage,
      deleteFleetPage,
      exportJson,
      importJson,
      resetAll,
    }),
    [
      state,
      lessons,
      stats,
      isHydrated,
      getLessonProgress,
      visitLesson,
      setLessonStatus,
      toggleComplete,
      toggleBookmark,
      toggleAction,
      answerQuiz,
      resetQuiz,
      setNotes,
      saveScorecard,
      deleteScorecard,
      addIterationEntry,
      updateIterationEntry,
      deleteIterationEntry,
      saveFleetPage,
      deleteFleetPage,
      exportJson,
      importJson,
      resetAll,
    ]
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used within ProgressProvider");
  }
  return ctx;
}
