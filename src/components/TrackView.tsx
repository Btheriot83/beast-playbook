"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, CheckCircle2, Clock, Sparkles } from "lucide-react";
import type { Lesson, LessonCategory } from "@/lib/types";
import { isCompletedStatus, useProgress } from "@/lib/progress";
import { LessonCard } from "./LessonCard";
import { Disclaimer } from "./Disclaimer";

type Filter = "all" | "unread" | "completed" | "bookmarked";

export function TrackView({
  category,
  eyebrow,
  title,
  description,
  lessons,
}: {
  category: LessonCategory;
  eyebrow: string;
  title: string;
  description: string;
  lessons: Lesson[];
}) {
  const { stats, getLessonProgress, isHydrated } = useProgress();
  const [filter, setFilter] = useState<Filter>("all");

  const trackStats = isHydrated
    ? stats.byCategory[category]
    : { total: lessons.length, completed: 0, mastered: 0, percent: 0 };

  const remainingMin = isHydrated
    ? lessons
        .filter((l) => !isCompletedStatus(getLessonProgress(l.slug).status))
        .reduce((acc, l) => acc + l.estimatedMinutes, 0)
    : lessons.reduce((acc, l) => acc + l.estimatedMinutes, 0);

  const nextTrackLesson = useMemo(() => {
    if (!isHydrated) return lessons[0];
    return (
      lessons.find(
        (l) => !isCompletedStatus(getLessonProgress(l.slug).status)
      ) ?? lessons[0]
    );
  }, [lessons, getLessonProgress, isHydrated]);

  const filtered = useMemo(() => {
    return lessons.filter((l) => {
      const p = getLessonProgress(l.slug);
      if (filter === "unread") return !isCompletedStatus(p.status);
      if (filter === "completed") return isCompletedStatus(p.status);
      if (filter === "bookmarked") return p.bookmarked;
      return true;
    });
  }, [lessons, filter, getLessonProgress]);

  const isViral = category === "viral";
  const accentText = isViral ? "text-violet-300" : "text-emerald-300";
  const accentBar = isViral ? "bg-violet-500" : "bg-emerald-500";
  const accentBorder = isViral
    ? "border-violet-500/30 bg-violet-500/[0.06]"
    : "border-emerald-500/30 bg-emerald-500/[0.06]";

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.2em] ${accentText}`}
          >
            {eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-strong sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        </div>

        {/* Track Progress Box */}
        <div className={`w-full rounded-2xl border p-4 lg:w-80 ${accentBorder}`}>
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-strong">Track completion</span>
            <span className="font-mono font-semibold text-strong">
              {trackStats.completed}/{trackStats.total} ({trackStats.percent}%)
            </span>
          </div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-surface-muted">
            <div
              className={`h-full rounded-full transition-all duration-500 ${accentBar}`}
              style={{ width: `${trackStats.percent}%` }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-amber-400" />
              {trackStats.mastered} mastered
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {remainingMin > 0 ? `~${remainingMin}m left` : "Complete"}
            </span>
          </div>
          {nextTrackLesson ? (
            <Link
              href={`/lessons/${nextTrackLesson.slug}`}
              className="mt-3 inline-flex w-full items-center justify-between rounded-xl border border-subtle bg-surface px-3 py-2 text-xs font-medium text-strong transition hover:border-strong"
            >
              <span className="truncate">
                Next: #{String(nextTrackLesson.order).padStart(2, "0")}{" "}
                {nextTrackLesson.title}
              </span>
              <ArrowRight className="ml-2 h-3.5 w-3.5 shrink-0" />
            </Link>
          ) : null}
        </div>
      </div>

      <div className="mt-6">
        <Disclaimer compact />
      </div>

      {/* Filter Bar */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-subtle bg-surface p-1">
          {(
            [
              { id: "all", label: `All (${lessons.length})` },
              { id: "unread", label: "Remaining" },
              { id: "completed", label: "Completed" },
              { id: "bookmarked", label: "Bookmarked" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                filter === tab.id
                  ? "bg-surface-hover text-strong"
                  : "text-muted hover:text-strong"
              }`}
            >
              {tab.id === "completed" ? (
                <CheckCircle2 className="h-3 w-3" />
              ) : tab.id === "bookmarked" ? (
                <Bookmark className="h-3 w-3" />
              ) : null}
              {tab.label}
            </button>
          ))}
        </div>
        <Link
          href="/#curriculum"
          className="text-xs text-muted hover:text-strong transition-colors"
        >
          View full 3-stage curriculum →
        </Link>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {filtered.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-subtle bg-surface p-8 text-center text-sm text-muted">
            No lessons in this filter yet.
          </div>
        ) : (
          filtered.map((lesson) => (
            <LessonCard key={lesson.slug} lesson={lesson} />
          ))
        )}
      </div>
    </div>
  );
}
