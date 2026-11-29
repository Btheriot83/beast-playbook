"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bookmark,
  Check,
  Clock,
  FileText,
  Sparkles,
} from "lucide-react";
import type { Lesson } from "@/lib/types";
import { categoryLabel } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";

function trackPillClasses(lesson: Lesson) {
  if (lesson.stage === "postiz") return "accent-gold-bg border";
  if (lesson.stage === "facebook") return "accent-fb-bg border";
  if (lesson.category === "viral") return "accent-viral-bg border";
  return "accent-money-bg border";
}

function trackLabel(lesson: Lesson) {
  if (lesson.stage === "postiz") return "Postiz Ops";
  if (lesson.stage === "facebook") return "Facebook 24–26";
  return categoryLabel(lesson.category);
}

export function LessonCard({
  lesson,
  variant = "card",
}: {
  lesson: Lesson;
  variant?: "row" | "card";
}) {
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
  const totalTasks = totalActions + lesson.quiz.length;
  const doneTasks = checkedCount + correctQuizCount;
  const microPct =
    totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
  const hasNotes = isHydrated && progress.notes.trim().length > 0;

  if (variant === "row") {
    return (
      <div className="group relative flex items-center gap-4 border-b border-subtle px-4 py-4 transition-colors last:border-b-0 hover:bg-surface-muted/60 sm:px-5">
        {/* Status Indicator + Index */}
        <div className="flex shrink-0 items-center gap-3">
          <span
            title={
              status === "mastered"
                ? "Mastered"
                : status === "completed"
                  ? "Completed"
                  : status === "in_progress"
                    ? "In progress"
                    : "Unread"
            }
            className={`flex h-7 w-7 items-center justify-center rounded-full border font-mono text-[11px] font-bold transition ${
              status === "mastered"
                ? "border-amber-400/50 bg-amber-400/15 text-amber-300"
                : status === "completed"
                  ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                  : status === "in_progress"
                    ? "border-[#ff4d3d]/50 bg-[#ff4d3d]/15 accent-viral-text"
                    : "border-subtle bg-surface-muted text-faint"
            }`}
          >
            {status === "mastered" ? (
              <Sparkles className="h-3.5 w-3.5" />
            ) : status === "completed" ? (
              <Check className="h-3.5 w-3.5 stroke-[2.75]" />
            ) : (
              String(lesson.order).padStart(2, "0")
            )}
          </span>
        </div>

        {/* Main Title + Claim */}
        <Link
          href={`/lessons/${lesson.slug}`}
          className="min-w-0 flex-1 focus:outline-none"
        >
          <span className="absolute inset-0" aria-hidden="true" />
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-[15px] font-semibold tracking-tight text-strong transition-colors group-hover:text-[#ff6b5b] sm:text-base">
              {lesson.title}
            </h3>
            {hasNotes ? (
              <FileText
                aria-label="Has personal notes"
                className="h-3 w-3 shrink-0 text-faint"
              />
            ) : null}
          </div>
          <p className="mt-0.5 line-clamp-1 text-xs text-muted sm:text-[13px]">
            {lesson.claim}
          </p>
        </Link>

        {/* Right Telemetry (clean, minimal, zero clutter) */}
        <div className="hidden shrink-0 items-center gap-4 md:flex">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-14 overflow-hidden rounded-full bg-surface-hover">
              <span
                className={`block h-full rounded-full transition-all duration-300 ${
                  status === "mastered"
                    ? "bg-amber-400"
                    : status === "completed"
                      ? "bg-emerald-500"
                      : "bg-[#ff4d3d]"
                }`}
                style={{ width: `${status === "completed" || status === "mastered" ? Math.max(microPct, 100) : microPct}%` }}
              />
            </span>
            <span className="w-8 text-right font-mono text-[11px] text-faint">
              {lesson.estimatedMinutes}m
            </span>
          </div>
        </div>

        {/* Bookmark + Arrow */}
        <div className="relative z-10 flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleBookmark(lesson.slug);
            }}
            aria-label={bookmarked ? "Remove bookmark" : "Bookmark lesson"}
            className={`rounded-lg p-1.5 transition ${
              bookmarked
                ? "text-amber-400 hover:bg-amber-400/15"
                : "text-faint opacity-60 hover:bg-surface-hover hover:text-strong hover:opacity-100"
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${bookmarked ? "fill-amber-400" : ""}`}
            />
          </button>
          <ArrowUpRight className="h-4 w-4 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-strong" />
        </div>
      </div>
    );
  }

  // Refined Studio Card Variant (for Grid View / Track Hubs)
  return (
    <div
      className={`studio-card studio-card-hover group relative flex flex-col justify-between rounded-2xl p-6 ${
        status === "mastered"
          ? "!border-amber-500/35"
          : status === "completed"
            ? "!border-emerald-500/30"
            : ""
      }`}
    >
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-faint">
              {String(lesson.order).padStart(2, "0")}
            </span>
            <span className="text-faint/40">/</span>
            <span
              className={`rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${trackPillClasses(
                lesson
              )}`}
            >
              {trackLabel(lesson)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {status === "mastered" ? (
              <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold accent-gold-bg border">
                <Sparkles className="h-3 w-3" />
                Mastered
              </span>
            ) : status === "completed" ? (
              <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold accent-money-bg border">
                <Check className="h-3 w-3 stroke-[2.75]" />
                Done
              </span>
            ) : null}

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleBookmark(lesson.slug);
              }}
              aria-label={bookmarked ? "Remove bookmark" : "Bookmark lesson"}
              className={`relative z-10 rounded-lg p-1.5 transition ${
                bookmarked
                  ? "text-amber-400 hover:bg-amber-400/15"
                  : "text-faint hover:bg-surface-hover hover:text-strong"
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${bookmarked ? "fill-amber-400" : ""}`}
              />
            </button>
          </div>
        </div>

        <Link
          href={`/lessons/${lesson.slug}`}
          className="block focus:outline-none"
        >
          <span className="absolute inset-0 rounded-2xl" aria-hidden="true" />
          <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-strong transition-colors group-hover:text-[#ff6b5b]">
            {lesson.title}
          </h3>
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted">
            {lesson.claim}
          </p>
        </Link>
      </div>

      {/* Minimal progress footer */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-subtle pt-3.5 text-[11px] text-faint">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {lesson.estimatedMinutes}m
          </span>
          <span className="font-mono">
            {checkedCount}/{totalActions} steps · {correctQuizCount}/
            {lesson.quiz.length} drill
          </span>
        </div>
        <ArrowUpRight className="h-4 w-4 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-strong" />
      </div>
    </div>
  );
}
