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
  const accentText = isViral ? "accent-viral-text" : "accent-money-text";
  const accentBar = isViral ? "bg-[#ff4d3d]" : "bg-[#10b981]";

  return (
    <div>
      <section className="studio-hero-bg border-b border-subtle">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p
                className={`font-mono text-xs font-semibold uppercase tracking-[0.2em] ${accentText}`}
              >
                {eyebrow}
              </p>
              <h1 className="font-display mt-2.5 text-3xl font-extrabold tracking-[-0.03em] text-strong sm:text-5xl">
                {title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {description}
              </p>
            </div>

            <div className="studio-card w-full rounded-2xl p-5 lg:w-80">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-strong">Track Mastery</span>
                <span className="font-mono font-bold text-strong">
                  {trackStats.completed}/{trackStats.total} ({trackStats.percent}
                  %)
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-hover">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${accentBar}`}
                  style={{ width: `${trackStats.percent}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3 w-3 accent-gold-text" />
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
                  className="mt-4 inline-flex w-full items-center justify-between rounded-xl border border-subtle bg-surface-muted px-3.5 py-2.5 text-xs font-semibold text-strong transition hover:border-strong"
                >
                  <span className="truncate">
                    #{String(nextTrackLesson.order).padStart(2, "0")}{" "}
                    {nextTrackLesson.title}
                  </span>
                  <ArrowRight className="ml-2 h-3.5 w-3.5 shrink-0" />
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-subtle bg-surface p-1">
            {(
              [
                { id: "all", label: `All (${lessons.length})` },
                { id: "unread", label: "Remaining" },
                { id: "completed", label: "Completed" },
                { id: "bookmarked", label: "Saved" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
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
            className="text-xs font-medium text-muted hover:text-strong transition-colors"
          >
            Full 4-stage curriculum →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {filtered.length === 0 ? (
            <div className="studio-card col-span-full rounded-2xl p-10 text-center text-sm text-muted">
              No lessons in this filter yet.
            </div>
          ) : (
            filtered.map((lesson) => (
              <LessonCard key={lesson.slug} lesson={lesson} variant="card" />
            ))
          )}
        </div>

        <div className="mt-12">
          <Disclaimer compact />
        </div>
      </div>
    </div>
  );
}
