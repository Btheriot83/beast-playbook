"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  CheckSquare,
  Clock,
  Flame,
  FlaskConical,
  HelpCircle,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import type { Lesson, LessonCategory, LessonStageId } from "@/lib/types";
import { STAGES, getStageMeta } from "@/lib/curriculum";
import { isCompletedStatus, useProgress } from "@/lib/progress";
import { LessonCard } from "./LessonCard";
import { ProgressRing } from "./ProgressRing";
import { Disclaimer } from "./Disclaimer";

type StatusFilter =
  | "all"
  | "unread"
  | "in_progress"
  | "completed"
  | "mastered"
  | "bookmarked";

export function HomeDashboard({ lessons }: { lessons: Lesson[] }) {
  const { stats, state, getLessonProgress, isHydrated } = useProgress();

  const [search, setSearch] = useState("");
  const [trackFilter, setTrackFilter] = useState<"all" | LessonCategory>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [stageFilter, setStageFilter] = useState<"all" | LessonStageId>("all");

  const filteredLessons = useMemo(() => {
    const q = search.trim().toLowerCase();
    return lessons.filter((lesson) => {
      if (trackFilter !== "all" && lesson.category !== trackFilter) {
        return false;
      }
      if (stageFilter !== "all" && lesson.stage !== stageFilter) {
        return false;
      }

      const p = getLessonProgress(lesson.slug);
      if (statusFilter === "unread" && p.status !== "not_started") return false;
      if (statusFilter === "in_progress" && p.status !== "in_progress")
        return false;
      if (statusFilter === "completed" && !isCompletedStatus(p.status))
        return false;
      if (statusFilter === "mastered" && p.status !== "mastered") return false;
      if (statusFilter === "bookmarked" && !p.bookmarked) return false;

      if (q) {
        const hay = [
          lesson.title,
          lesson.claim,
          lesson.whyItWorks,
          ...lesson.tags,
          ...lesson.howToApply,
          ...lesson.commonMistakes,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [lessons, search, trackFilter, statusFilter, stageFilter, getLessonProgress]);

  const pct = isHydrated ? stats.percentComplete : 0;
  const doneCount = isHydrated ? stats.completedCount : 0;
  const masteredCount = isHydrated ? stats.masteredCount : 0;
  const checkedActions = isHydrated ? stats.checkedActions : 0;
  const correctQuiz = isHydrated ? stats.correctQuizQuestions : 0;
  const streak = isHydrated ? stats.currentStreak : 0;
  const remainingMinutes = isHydrated
    ? stats.remainingMinutes
    : lessons.reduce((sum, l) => sum + l.estimatedMinutes, 0);
  const nextLesson = isHydrated ? stats.nextLesson : lessons[0];
  const viralStats = isHydrated
    ? stats.byCategory.viral
    : {
        total: lessons.filter((l) => l.category === "viral").length,
        completed: 0,
        mastered: 0,
        percent: 0,
      };
  const moneyStats = isHydrated
    ? stats.byCategory.money
    : {
        total: lessons.filter((l) => l.category === "money").length,
        completed: 0,
        mastered: 0,
        percent: 0,
      };
  const fbStats = isHydrated
    ? stats.byStage.facebook
    : {
        total: lessons.filter((l) => l.stage === "facebook").length,
        completed: 0,
        mastered: 0,
        percent: 0,
      };
  const scorecardCount = isHydrated ? state.scorecards.length : 0;
  const loggedVideos = isHydrated ? state.iterationLog.length : 0;

  const hasActiveFilters =
    search.trim().length > 0 ||
    trackFilter !== "all" ||
    statusFilter !== "all" ||
    stageFilter !== "all";

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Hero + Mastery Mission Control */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* Left: Playbook Intro + Continue Learning CTA */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-7">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-violet-300">
              <span>Unofficial</span>
              <span className="text-violet-500/60">·</span>
              <span>Citation-first</span>
              <span className="text-violet-500/60">·</span>
              <span>Trackable</span>
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-strong sm:text-5xl">
              Beast Playbook
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              Sharp, primary-sourced operator lessons from public MrBeast (Jimmy
              Donaldson) interviews, team talks, and press reporting—structured
              into a trackable curriculum with action checklists, scenario
              drills, and pre-flight tools.
            </p>
          </div>

          {/* Continue Learning Smart CTA */}
          {nextLesson ? (
            <Link
              href={`/lessons/${nextLesson.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-violet-500/35 bg-gradient-to-br from-violet-500/15 via-surface to-emerald-500/10 p-5 transition-all hover:border-violet-400/60"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-300">
                  <Target className="h-3.5 w-3.5" />
                  {doneCount === 0
                    ? "Start Curriculum · Lesson 01"
                    : doneCount === stats.totalLessons
                      ? "Curriculum Complete · Review Next"
                      : `Continue Learning · Lesson ${String(
                          nextLesson.order
                        ).padStart(2, "0")}`}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-faint">
                  <Clock className="h-3 w-3" />
                  {nextLesson.estimatedMinutes} min ·{" "}
                  {getStageMeta(nextLesson.stage).shortName}
                </span>
              </div>
              <div className="mt-2.5 flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-strong group-hover:text-violet-300 transition-colors">
                    {nextLesson.title}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">
                    {nextLesson.claim}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500 text-white shadow-lg shadow-violet-500/20 transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ) : null}
        </div>

        {/* Right: Mastery Ring + Telemetry */}
        <div className="rounded-2xl border border-subtle bg-surface p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-faint">
                Mastery Progress
              </p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-strong">
                {doneCount} of {stats.totalLessons}{" "}
                <span className="text-base font-normal text-muted">
                  lessons
                </span>
              </p>
              <p className="mt-0.5 text-xs text-faint">
                {remainingMinutes > 0
                  ? `~${remainingMinutes} min remaining across curriculum`
                  : "All lessons completed"}
              </p>
            </div>
            <ProgressRing
              percent={pct}
              size={88}
              strokeWidth={7}
              sublabel="Done"
            />
          </div>

          {/* 4 Metric Tiles */}
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-subtle bg-surface-muted px-3 py-2.5">
              <div className="flex items-center gap-1.5 text-[11px] text-faint">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                Mastered
              </div>
              <p className="mt-1 font-mono text-base font-semibold text-strong">
                {masteredCount}/{stats.totalLessons}
              </p>
            </div>
            <div className="rounded-xl border border-subtle bg-surface-muted px-3 py-2.5">
              <div className="flex items-center gap-1.5 text-[11px] text-faint">
                <Flame className="h-3.5 w-3.5 text-amber-400" />
                Study Streak
              </div>
              <p className="mt-1 font-mono text-base font-semibold text-strong">
                {streak} {streak === 1 ? "day" : "days"}
              </p>
            </div>
            <div className="rounded-xl border border-subtle bg-surface-muted px-3 py-2.5">
              <div className="flex items-center gap-1.5 text-[11px] text-faint">
                <CheckSquare className="h-3.5 w-3.5 text-emerald-400" />
                Action Steps
              </div>
              <p className="mt-1 font-mono text-base font-semibold text-strong">
                {checkedActions}/{stats.totalActions}
              </p>
            </div>
            <div className="rounded-xl border border-subtle bg-surface-muted px-3 py-2.5">
              <div className="flex items-center gap-1.5 text-[11px] text-faint">
                <HelpCircle className="h-3.5 w-3.5 text-sky-400" />
                Drills Passed
              </div>
              <p className="mt-1 font-mono text-base font-semibold text-strong">
                {correctQuiz}/{stats.totalQuizQuestions}
              </p>
            </div>
          </div>

          {/* Track Split Bars */}
          <div className="mt-5 space-y-3 border-t border-subtle pt-4">
            <div>
              <div className="mb-1 flex items-center justify-between text-xs">
                <Link
                  href="/viral"
                  className="font-medium text-violet-300 hover:underline"
                >
                  Go viral
                </Link>
                <span className="font-mono text-faint">
                  {viralStats.completed}/{viralStats.total} ({viralStats.percent}
                  %)
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
                <div
                  className="h-full rounded-full bg-violet-500 transition-all duration-500"
                  style={{ width: `${viralStats.percent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-xs">
                <Link
                  href="/money"
                  className="font-medium text-emerald-300 hover:underline"
                >
                  Make money
                </Link>
                <span className="font-mono text-faint">
                  {moneyStats.completed}/{moneyStats.total} ({moneyStats.percent}
                  %)
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${moneyStats.percent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Track Hubs + Facebook + Creator Lab Strip */}
      <section className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/viral"
          className="group rounded-2xl border border-violet-500/25 bg-violet-500/[0.06] p-4 transition hover:border-violet-400/50"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-violet-300">
              Track 01
            </span>
            <span className="font-mono text-xs text-faint">
              {viralStats.completed}/{viralStats.total}
            </span>
          </div>
          <h3 className="mt-1.5 text-base font-semibold text-strong group-hover:text-violet-300 transition-colors">
            Go viral
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            CTR/AVD/AVP north stars, packaging before shoot, hooks, Rule of 100.
          </p>
        </Link>

        <Link
          href="/money"
          className="group rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4 transition hover:border-emerald-400/50"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              Track 02
            </span>
            <span className="font-mono text-xs text-faint">
              {moneyStats.completed}/{moneyStats.total}
            </span>
          </div>
          <h3 className="mt-1.5 text-base font-semibold text-strong group-hover:text-emerald-300 transition-colors">
            Make money
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Trust, reinvestment, content as CAC, Feastables, cloning, Viewstats.
          </p>
        </Link>

        <Link
          href="/facebook"
          className="group rounded-2xl border border-blue-500/25 bg-blue-500/[0.06] p-4 transition hover:border-blue-400/50"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
              2024–2026 Hub
            </span>
            <span className="font-mono text-xs text-faint">
              {fbStats.completed}/{fbStats.total}
            </span>
          </div>
          <h3 className="mt-1.5 text-base font-semibold text-strong group-hover:text-sky-300 transition-colors">
            Facebook Pages
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            YouTube ↔ Reels crossover, viral Page images &amp; unified Content
            Monetization.
          </p>
        </Link>

        <Link
          href="/lab"
          className="group rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-4 transition hover:border-amber-400/50"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
              <FlaskConical className="h-3 w-3" />
              Creator Lab
            </span>
            <span className="font-mono text-xs text-faint">
              {scorecardCount} · {loggedVideos}/100
            </span>
          </div>
          <h3 className="mt-1.5 text-base font-semibold text-strong group-hover:text-amber-300 transition-colors">
            Scorecard &amp; Log
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Pre-flight video grader and Rule of 100 upload iteration tracker.
          </p>
        </Link>
      </section>

      {/* Curriculum Explorer with Search & Filters */}
      <section id="curriculum" className="mt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-faint">
              Structured Learning Path
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-strong">
              Playbook Curriculum
            </h2>
          </div>

          {/* Search box */}
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter lessons, claims, tags…"
              className="w-full rounded-xl border border-subtle bg-surface py-2 pl-9 pr-8 text-sm text-strong placeholder:text-faint focus:border-violet-500/60 focus:outline-none"
            />
            {search ? (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-faint hover:text-strong"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {/* Track */}
          <div className="flex items-center gap-1 rounded-xl border border-subtle bg-surface p-1">
            {(
              [
                { id: "all", label: "All tracks" },
                { id: "viral", label: "Go viral" },
                { id: "money", label: "Make money" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTrackFilter(opt.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  trackFilter === opt.id
                    ? "bg-surface-hover text-strong"
                    : "text-muted hover:text-strong"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Status */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-subtle bg-surface p-1">
            {(
              [
                { id: "all", label: "Any status" },
                { id: "unread", label: "Unread" },
                { id: "in_progress", label: "In progress" },
                { id: "completed", label: "Completed" },
                { id: "mastered", label: "Mastered" },
                { id: "bookmarked", label: "Bookmarked" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  statusFilter === opt.id
                    ? "bg-violet-500/20 text-violet-300"
                    : "text-muted hover:text-strong"
                }`}
              >
                {opt.id === "bookmarked" ? (
                  <Bookmark className="h-3 w-3" />
                ) : opt.id === "mastered" ? (
                  <Sparkles className="h-3 w-3" />
                ) : opt.id === "completed" ? (
                  <CheckCircle2 className="h-3 w-3" />
                ) : null}
                {opt.label}
              </button>
            ))}
          </div>

          {/* Stage */}
          <div className="flex items-center gap-1 rounded-xl border border-subtle bg-surface p-1">
            <button
              type="button"
              onClick={() => setStageFilter("all")}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                stageFilter === "all"
                  ? "bg-surface-hover text-strong"
                  : "text-muted hover:text-strong"
              }`}
            >
              All stages
            </button>
            {STAGES.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStageFilter(st.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  stageFilter === st.id
                    ? "bg-surface-hover text-strong"
                    : "text-muted hover:text-strong"
                }`}
              >
                S{st.number}
              </button>
            ))}
          </div>

          {hasActiveFilters ? (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setTrackFilter("all");
                setStatusFilter("all");
                setStageFilter("all");
              }}
              className="text-xs font-medium text-violet-300 hover:underline"
            >
              Reset filters
            </button>
          ) : null}
        </div>

        {/* Grouped Stages */}
        <div className="mt-8 space-y-10">
          {filteredLessons.length === 0 ? (
            <div className="rounded-2xl border border-subtle bg-surface p-10 text-center">
              <p className="text-sm font-medium text-strong">
                No lessons match your current filters.
              </p>
              <p className="mt-1 text-xs text-muted">
                Try clearing a status pill or search term to view the full
                curriculum.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setTrackFilter("all");
                  setStatusFilter("all");
                  setStageFilter("all");
                }}
                className="mt-4 rounded-xl border border-violet-500/40 bg-violet-500/15 px-3.5 py-1.5 text-xs font-medium text-violet-300 hover:bg-violet-500/25"
              >
                Show all {lessons.length} lessons
              </button>
            </div>
          ) : (
            STAGES.map((stage) => {
              const stageLessons = filteredLessons.filter(
                (l) => l.stage === stage.id
              );
              if (stageLessons.length === 0) return null;

              const stProgress = isHydrated
                ? stats.byStage[stage.id]
                : { total: stageLessons.length, completed: 0, mastered: 0, percent: 0 };

              const barColor =
                stage.accent === "violet"
                  ? "bg-violet-500"
                  : stage.accent === "sky"
                    ? "bg-sky-500"
                    : stage.accent === "blue"
                      ? "bg-blue-500"
                      : "bg-emerald-500";
              const badgeColor =
                stage.accent === "violet"
                  ? "text-violet-300 bg-violet-500/15"
                  : stage.accent === "sky"
                    ? "text-sky-300 bg-sky-500/15"
                    : stage.accent === "blue"
                      ? "text-sky-300 bg-blue-500/15"
                      : "text-emerald-300 bg-emerald-500/15";

              return (
                <div key={stage.id}>
                  <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${badgeColor}`}
                        >
                          Stage {stage.number} · {stage.trackLabel}
                        </span>
                        <span className="font-mono text-xs text-faint">
                          {stProgress.completed}/{stProgress.total} done
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-semibold text-strong">
                        {stage.shortName}
                      </h3>
                      <p className="mt-0.5 max-w-2xl text-xs leading-relaxed text-muted">
                        {stage.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5 sm:w-44">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-muted">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                          style={{ width: `${stProgress.percent}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs text-faint">
                        {stProgress.percent}%
                      </span>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    {stageLessons.map((lesson) => (
                      <LessonCard key={lesson.slug} lesson={lesson} />
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* How to use this playbook + Disclaimer */}
      <section className="mt-14 grid gap-4 md:grid-cols-12">
        <div className="rounded-2xl border border-subtle bg-surface p-6 md:col-span-7">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-violet-400" />
            <h2 className="text-base font-semibold text-strong">
              How mastery works here
            </h2>
          </div>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
            <li>
              <strong className="text-strong">1. Read the mechanism</strong> —
              every lesson pairs Claim, Why it works, Real-World Breakdown, and
              Common Traps backed by verified primary sources.
            </li>
            <li>
              <strong className="text-strong">2. Execute the checklist</strong>{" "}
              — check off creator-scale action steps as you apply them to your
              next upload and jot down video ideas in your auto-saved notes.
            </li>
            <li>
              <strong className="text-strong">3. Pass the drill</strong> —
              complete the scenario quiz + checklist + mark complete to unlock{" "}
              <span className="font-medium text-amber-300">Mastered</span>{" "}
              status.
            </li>
            <li>
              <strong className="text-strong">4. Ship in Creator Lab</strong> —
              score your next video idea before filming and track uploads 1–100.
            </li>
          </ul>
        </div>
        <div className="flex flex-col justify-between gap-4 md:col-span-5">
          <Disclaimer />
          <div className="rounded-xl border border-subtle bg-surface p-4 text-xs leading-relaxed text-muted">
            <p className="font-semibold text-strong">Keyboard shortcuts</p>
            <p className="mt-1">
              Press{" "}
              <kbd className="rounded border border-subtle bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] text-strong">
                ⌘K
              </kbd>{" "}
              anywhere to jump to a lesson or tool. Inside any lesson, use{" "}
              <kbd className="rounded border border-subtle bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] text-strong">
                ←
              </kbd>{" "}
              /{" "}
              <kbd className="rounded border border-subtle bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] text-strong">
                →
              </kbd>{" "}
              to step through the curriculum,{" "}
              <kbd className="rounded border border-subtle bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] text-strong">
                m
              </kbd>{" "}
              to mark complete, and{" "}
              <kbd className="rounded border border-subtle bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] text-strong">
                b
              </kbd>{" "}
              to bookmark.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
