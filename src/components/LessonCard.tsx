"use client";

import React from "react";
import Link from "next/link";
import {
  Bookmark,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  Sparkles,
  CheckSquare,
  HelpCircle,
} from "lucide-react";
import type { Lesson } from "@/lib/types";
import { categoryLabel } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";

export function LessonCard({ lesson }: { lesson: Lesson }) {
  const { getLessonProgress, toggleBookmark, isHydrated } = useProgress();
  const progress = getLessonProgress(lesson.slug);

  const status = isHydrated ? progress.status : "not_started";
  const bookmarked = isHydrated ? progress.bookmarked : false;
  const checkedCount = isHydrated ? progress.checkedActions.length : 0;
  const totalActions = lesson.howToApply.length;
  const correctQuizCount = isHydrated
    ? lesson.quiz.filter((q) => progress.quizAnswers[q.id] === q.correctIndex)
        .length
    : 0;
  const hasNotes = isHydrated && progress.notes.trim().length > 0;

  return (
    <div
      className={`group relative flex flex-col justify-between rounded-2xl border bg-surface p-5 transition-all hover:border-strong hover:bg-surface-muted/70 ${
        status === "mastered"
          ? "border-amber-500/35"
          : status === "completed"
            ? "border-emerald-500/30"
            : status === "in_progress"
              ? "border-sky-500/30"
              : "border-subtle"
      }`}
    >
      <div>
        {/* Top Row: Number, Track, Difficulty, Bookmark */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-subtle bg-surface-muted px-1.5 font-mono text-[11px] font-semibold text-muted">
              {String(lesson.order).padStart(2, "0")}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                lesson.category === "viral"
                  ? "bg-violet-500/15 text-violet-300"
                  : "bg-emerald-500/15 text-emerald-300"
              }`}
            >
              {categoryLabel(lesson.category)}
            </span>
            <span className="rounded-full border border-subtle bg-surface-muted px-2 py-0.5 text-[10px] font-medium text-faint">
              {lesson.difficulty}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {status === "mastered" ? (
              <span
                title="Mastered (Completed + Actions + Quiz)"
                className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300"
              >
                <Sparkles className="h-3 w-3" />
                Mastered
              </span>
            ) : status === "completed" ? (
              <span
                title="Completed"
                className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300"
              >
                <CheckCircle2 className="h-3 w-3" />
                Done
              </span>
            ) : status === "in_progress" ? (
              <span
                title="In progress"
                className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-300"
              >
                <Circle className="h-2.5 w-2.5 fill-sky-400" />
                In progress
              </span>
            ) : null}

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleBookmark(lesson.slug);
              }}
              aria-label={
                bookmarked ? "Remove bookmark" : "Bookmark this lesson"
              }
              title={bookmarked ? "Bookmarked" : "Bookmark lesson"}
              className={`relative z-10 rounded-lg p-1.5 transition ${
                bookmarked
                  ? "text-amber-400 hover:bg-amber-500/15"
                  : "text-faint hover:bg-surface-hover hover:text-strong"
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${bookmarked ? "fill-amber-400" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Main clickable title & claim */}
        <Link
          href={`/lessons/${lesson.slug}`}
          className="block focus:outline-none"
        >
          <span className="absolute inset-0 rounded-2xl" aria-hidden="true" />
          <h3 className="text-base font-semibold leading-snug text-strong transition-colors group-hover:text-violet-300">
            {lesson.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
            {lesson.claim}
          </p>
        </Link>
      </div>

      {/* Footer telemetry */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-subtle pt-3 text-[11px] text-faint">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {lesson.estimatedMinutes}m
          </span>
          <span
            className={`inline-flex items-center gap-1 ${
              checkedCount === totalActions && totalActions > 0
                ? "text-emerald-400"
                : ""
            }`}
          >
            <CheckSquare className="h-3 w-3" />
            {checkedCount}/{totalActions} steps
          </span>
          <span
            className={`inline-flex items-center gap-1 ${
              correctQuizCount === lesson.quiz.length && lesson.quiz.length > 0
                ? "text-emerald-400"
                : ""
            }`}
          >
            <HelpCircle className="h-3 w-3" />
            {correctQuizCount}/{lesson.quiz.length} drill
          </span>
          {hasNotes ? (
            <span
              title="You have personal notes on this lesson"
              className="inline-flex items-center gap-1 text-violet-300"
            >
              <FileText className="h-3 w-3" />
              Notes
            </span>
          ) : null}
        </div>
        <span>
          {lesson.sources.length} src{lesson.sources.length === 1 ? "" : "s"}
        </span>
      </div>
    </div>
  );
}
