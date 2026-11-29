"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  CheckSquare,
  Clock,
  FileText,
  Flame,
  FlaskConical,
  HelpCircle,
  Play,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { Lesson, LessonStageId } from "@/lib/types";
import { STAGES, getStageMeta } from "@/lib/curriculum";
import { isCompletedStatus, useProgress } from "@/lib/progress";
import { ProgressRing } from "./ProgressRing";
import { Disclaimer } from "./Disclaimer";

type StatusFilter = "all" | "remaining" | "completed" | "mastered" | "saved";

export function HomeDashboard({ lessons }: { lessons: Lesson[] }) {
  const { stats, state, getLessonProgress, toggleBookmark, isHydrated } =
    useProgress();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [stageFilter, setStageFilter] = useState<"all" | LessonStageId>("all");

  const filteredLessons = useMemo(() => {
    const q = search.trim().toLowerCase();
    return lessons.filter((lesson) => {
      if (stageFilter !== "all" && lesson.stage !== stageFilter) return false;

      const p = getLessonProgress(lesson.slug);
      if (statusFilter === "remaining" && isCompletedStatus(p.status))
        return false;
      if (statusFilter === "completed" && !isCompletedStatus(p.status))
        return false;
      if (statusFilter === "mastered" && p.status !== "mastered") return false;
      if (statusFilter === "saved" && !p.bookmarked) return false;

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
  }, [lessons, search, statusFilter, stageFilter, getLessonProgress]);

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
  const scorecardCount = isHydrated ? state.scorecards.length : 0;
  const loggedVideos = isHydrated ? state.iterationLog.length : 0;
  const fleetCount = isHydrated ? (state.fleetPages ?? []).length : 0;

  const hasActiveFilters =
    search.trim().length > 0 ||
    statusFilter !== "all" ||
    stageFilter !== "all";

  return (
    <div>
      {/* Full-Bleed Studio Hero */}
      <section className="studio-hero-bg border-b border-subtle">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Left: Single-Path Course Hero + Current Step CTA */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-subtle bg-surface/80 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d3d]" />
                  <span>
                    One Guided Course · {lessons.length} Sourced Lessons
                  </span>
                </div>

                <h1 className="font-display mt-5 text-4xl font-extrabold leading-[1.03] tracking-[-0.035em] text-strong sm:text-6xl">
                  The Viral Creator{" "}
                  <span className="bg-gradient-to-r from-[#ff4d3d] via-[#f5a623] to-[#10b981] bg-clip-text text-transparent">
                    Mastery Path.
                  </span>
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
                  One linear curriculum combining{" "}
                  <strong className="text-strong">MrBeast&apos;s</strong>{" "}
                  packaging &amp; monetization playbook,{" "}
                  <strong className="text-strong">
                    Robert Cialdini&apos;s 7 Principles of Influence
                  </strong>
                  ,{" "}
                  <strong className="text-strong">
                    2024–2026 Facebook Public Pages
                  </strong>
                  , and the{" "}
                  <strong className="text-strong">
                    Multi-Page Postiz Operating System
                  </strong>
                  . Start at Lesson 01 and work straight through.
                </p>
              </div>

              {/* Active Step Cinema Card */}
              {nextLesson ? (
                <Link
                  href={`/lessons/${nextLesson.slug}`}
                  className="studio-card studio-card-hover group relative overflow-hidden rounded-2xl p-5 sm:p-6"
                >
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#ff4d3d] via-[#f5a623] to-[#10b981]"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 pl-2.5">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] accent-viral-text">
                      <Play className="h-3 w-3 fill-current" />
                      {doneCount === 0
                        ? "Begin Path · Lesson 01"
                        : doneCount === stats.totalLessons
                          ? "Path Complete · Review"
                          : `Up Next · Lesson ${String(
                              nextLesson.order
                            ).padStart(2, "0")} of ${lessons.length}`}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-faint">
                      <Clock className="h-3 w-3" />
                      {nextLesson.estimatedMinutes} min ·{" "}
                      {getStageMeta(nextLesson.stage).shortName}
                    </span>
                  </div>

                  <div className="mt-3 flex items-end justify-between gap-4 pl-2.5">
                    <div className="min-w-0">
                      <h2 className="font-display text-xl font-bold tracking-tight text-strong transition-colors group-hover:text-[#ff6b5b] sm:text-2xl">
                        {nextLesson.title}
                      </h2>
                      <p className="mt-1.5 line-clamp-2 text-sm text-muted">
                        {nextLesson.claim}
                      </p>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ff4d3d] text-white shadow-[0_6px_28px_rgba(255,77,61,0.4)] transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-5 w-5" />
                    </span>
                  </div>
                </Link>
              ) : null}
            </div>

            {/* Right: Live Mastery Telemetry Card */}
            <div className="studio-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-faint">
                      Course Progress
                    </p>
                    <p className="font-display mt-1.5 text-3xl font-extrabold tracking-tight text-strong">
                      {doneCount}
                      <span className="text-lg font-medium text-faint">
                        {" "}
                        / {stats.totalLessons}
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {remainingMinutes > 0
                        ? `~${remainingMinutes} min remaining in path`
                        : "Every lesson completed"}
                    </p>
                  </div>
                  <ProgressRing
                    percent={pct}
                    size={96}
                    strokeWidth={7}
                    sublabel="Done"
                  />
                </div>

                {/* 4 Clean Telemetry Tiles */}
                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-subtle bg-surface-muted/70 px-3.5 py-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                      <Sparkles className="h-3.5 w-3.5 accent-gold-text" />
                      Mastered
                    </div>
                    <p className="font-display mt-1 text-xl font-bold text-strong">
                      {masteredCount}
                      <span className="font-mono text-xs font-normal text-faint">
                        /{stats.totalLessons}
                      </span>
                    </p>
                  </div>

                  <div className="rounded-xl border border-subtle bg-surface-muted/70 px-3.5 py-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                      <Flame className="h-3.5 w-3.5 accent-viral-text" />
                      Study Streak
                    </div>
                    <p className="font-display mt-1 text-xl font-bold text-strong">
                      {streak}
                      <span className="ml-1 font-sans text-xs font-normal text-faint">
                        {streak === 1 ? "day" : "days"}
                      </span>
                    </p>
                  </div>

                  <div className="rounded-xl border border-subtle bg-surface-muted/70 px-3.5 py-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                      <CheckSquare className="h-3.5 w-3.5 accent-money-text" />
                      Action Steps
                    </div>
                    <p className="font-display mt-1 text-xl font-bold text-strong">
                      {checkedActions}
                      <span className="font-mono text-xs font-normal text-faint">
                        /{stats.totalActions}
                      </span>
                    </p>
                  </div>

                  <div className="rounded-xl border border-subtle bg-surface-muted/70 px-3.5 py-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
                      <HelpCircle className="h-3.5 w-3.5 accent-fb-text" />
                      Drills Passed
                    </div>
                    <p className="font-display mt-1 text-xl font-bold text-strong">
                      {correctQuiz}
                      <span className="font-mono text-xs font-normal text-faint">
                        /{stats.totalQuizQuestions}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Tool Shortcuts */}
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-subtle pt-5">
                <Link
                  href="/lab?tab=scorecard"
                  className="group flex items-center justify-between rounded-xl border border-subtle bg-surface-muted/60 px-3 py-2.5 text-xs transition hover:border-strong"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-strong">
                      Scorecard
                    </p>
                    <p className="font-mono text-[10px] text-faint">
                      {scorecardCount} graded
                    </p>
                  </div>
                  <FlaskConical className="h-3.5 w-3.5 shrink-0 accent-viral-text" />
                </Link>
                <Link
                  href="/lab?tab=rule-of-100"
                  className="group flex items-center justify-between rounded-xl border border-subtle bg-surface-muted/60 px-3 py-2.5 text-xs transition hover:border-strong"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-strong">
                      Rule of 100
                    </p>
                    <p className="font-mono text-[10px] text-faint">
                      {loggedVideos}/100
                    </p>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 accent-money-text" />
                </Link>
                <Link
                  href="/lab?tab=fleet"
                  className="group flex items-center justify-between rounded-xl border border-subtle bg-surface-muted/60 px-3 py-2.5 text-xs transition hover:border-strong"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-strong">
                      Page Fleet
                    </p>
                    <p className="font-mono text-[10px] text-faint">
                      {fleetCount} {fleetCount === 1 ? "page" : "pages"}
                    </p>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 accent-gold-text" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ONE LINEAR COURSE PATH */}
      <section
        id="course-path"
        className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16"
      >
        {/* Header + Filter Controls */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] accent-viral-text">
              Step-by-Step Course Path · 01 → {lessons.length}
            </p>
            <h2 className="font-display mt-1.5 text-3xl font-extrabold tracking-tight text-strong">
              Follow the Path in Order
            </h2>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search lessons, Cialdini, Facebook…"
              className="w-full rounded-xl border border-subtle bg-surface py-2 pl-9 pr-8 text-sm text-strong placeholder:text-faint focus:border-strong focus:outline-none"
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

        {/* Clean Filter Strip */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-y border-subtle py-3.5">
          <div className="flex flex-wrap items-center gap-1">
            {(
              [
                { id: "all", label: "Full path" },
                { id: "remaining", label: "Remaining" },
                { id: "completed", label: "Completed" },
                { id: "mastered", label: "Mastered" },
                { id: "saved", label: "Saved" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === opt.id
                    ? "bg-foreground text-background"
                    : "text-muted hover:bg-surface-muted hover:text-strong"
                }`}
              >
                {opt.id === "saved" ? <Bookmark className="h-3 w-3" /> : null}
                {opt.label}
              </button>
            ))}
          </div>

          <span className="hidden h-4 w-px bg-surface-hover sm:inline-block" />

          {/* Module Jump Pills */}
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => setStageFilter("all")}
              className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                stageFilter === "all"
                  ? "accent-viral-bg border"
                  : "text-faint hover:text-strong"
              }`}
            >
              All {STAGES.length} Modules
            </button>
            {STAGES.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStageFilter(st.id)}
                className={`rounded-lg px-2 py-1 font-mono text-[11px] font-semibold transition ${
                  stageFilter === st.id
                    ? "accent-viral-bg border"
                    : "text-faint hover:text-strong"
                }`}
              >
                M{st.number}
              </button>
            ))}
          </div>

          {hasActiveFilters ? (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setStatusFilter("all");
                setStageFilter("all");
              }}
              className="ml-auto text-xs font-semibold accent-viral-text hover:underline"
            >
              Reset
            </button>
          ) : null}
        </div>

        {/* Vertical Guided Roadmap */}
        <div className="mt-10 space-y-12">
          {filteredLessons.length === 0 ? (
            <div className="studio-card rounded-2xl p-12 text-center">
              <p className="font-display text-lg font-bold text-strong">
                No lessons match your filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("all");
                  setStageFilter("all");
                }}
                className="mt-4 rounded-xl bg-[#ff4d3d] px-4 py-2 text-xs font-semibold text-white"
              >
                Show full {lessons.length}-lesson path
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
                : {
                    total: stageLessons.length,
                    completed: 0,
                    mastered: 0,
                    percent: 0,
                  };

              const accentBar =
                stage.number === 1
                  ? "bg-[#ff4d3d]"
                  : stage.number === 2
                    ? "bg-[#f5a623]"
                    : stage.number === 3
                      ? "bg-[#fb7185]"
                      : stage.number === 4
                        ? "bg-[#10b981]"
                        : stage.number === 5
                          ? "bg-[#3b82f6]"
                          : "bg-[#f5a623]";

              const accentText =
                stage.number === 1
                  ? "accent-viral-text"
                  : stage.number === 2
                    ? "accent-gold-text"
                    : stage.number === 3
                      ? "accent-viral-text"
                      : stage.number === 4
                        ? "accent-money-text"
                        : stage.number === 5
                          ? "accent-fb-text"
                          : "accent-gold-text";

              return (
                <div key={stage.id}>
                  {/* Module Header */}
                  <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-display text-4xl font-extrabold leading-none tracking-tighter ${accentText}`}
                      >
                        0{stage.number}
                      </span>
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-faint">
                          Module {stage.number} · {stage.trackLabel}
                        </p>
                        <h3 className="font-display mt-0.5 text-xl font-bold tracking-tight text-strong sm:text-2xl">
                          {stage.shortName}
                        </h3>
                        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted">
                          {stage.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 sm:w-44">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-hover">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${accentBar}`}
                          style={{ width: `${stProgress.percent}%` }}
                        />
                      </div>
                      <span className="font-mono text-xs font-semibold text-muted">
                        {stProgress.completed}/{stProgress.total}
                      </span>
                    </div>
                  </div>

                  {/* Connected Spine Container */}
                  <div className="studio-card overflow-hidden rounded-2xl">
                    {stageLessons.map((lesson, idx) => {
                      const p = getLessonProgress(lesson.slug);
                      const status = isHydrated ? p.status : "not_started";
                      const bookmarked = isHydrated ? p.bookmarked : false;
                      const isCurrent =
                        nextLesson?.slug === lesson.slug &&
                        !isCompletedStatus(status);
                      const checkedSteps = isHydrated
                        ? p.checkedActions.length
                        : 0;
                      const passedQuiz = isHydrated
                        ? lesson.quiz.filter(
                            (q) => p.quizAnswers[q.id] === q.correctIndex
                          ).length
                        : 0;
                      const hasNotes = isHydrated && p.notes.trim().length > 0;
                      const isCialdini = lesson.tags.includes("Cialdini");
                      const isPostiz = lesson.stage === "postiz";
                      const isLast = idx === stageLessons.length - 1;

                      return (
                        <div
                          key={lesson.slug}
                          className={`group relative flex items-start gap-4 border-b border-subtle px-4 py-4 transition-colors last:border-b-0 sm:items-center sm:px-6 sm:py-5 ${
                            isCurrent
                              ? "bg-[#ff4d3d]/[0.06]"
                              : "hover:bg-surface-muted/60"
                          }`}
                        >
                          {/* Spine Node & Connector */}
                          <div className="relative flex flex-col items-center self-stretch pt-0.5 sm:pt-0 sm:justify-center">
                            {!isLast ? (
                              <span
                                className="pointer-events-none absolute top-9 bottom-[-24px] left-1/2 hidden w-px -translate-x-1/2 bg-surface-hover sm:block"
                                aria-hidden="true"
                              />
                            ) : null}
                            <span
                              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold transition ${
                                status === "mastered"
                                  ? "border-amber-400/60 bg-amber-400/15 text-amber-300"
                                  : status === "completed"
                                    ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                                    : isCurrent
                                      ? "border-[#ff4d3d] bg-[#ff4d3d] text-white shadow-[0_0_16px_rgba(255,77,61,0.45)]"
                                      : status === "in_progress"
                                        ? "border-[#ff4d3d]/50 bg-[#ff4d3d]/15 accent-viral-text"
                                        : "border-subtle bg-surface-muted text-faint"
                              }`}
                            >
                              {status === "mastered" ? (
                                <Sparkles className="h-3.5 w-3.5" />
                              ) : status === "completed" ? (
                                <Check className="h-4 w-4 stroke-[2.75]" />
                              ) : (
                                String(lesson.order).padStart(2, "0")
                              )}
                            </span>
                          </div>

                          {/* Lesson Body Link */}
                          <Link
                            href={`/lessons/${lesson.slug}`}
                            className="min-w-0 flex-1 focus:outline-none"
                          >
                            <span
                              className="absolute inset-0"
                              aria-hidden="true"
                            />
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-display text-[15px] font-bold tracking-tight text-strong transition-colors group-hover:text-[#ff6b5b] sm:text-base">
                                {lesson.title}
                              </h4>
                              {isCurrent ? (
                                <span className="rounded-full bg-[#ff4d3d] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                                  Up Next
                                </span>
                              ) : null}
                              {isCialdini ? (
                                <span className="rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold accent-gold-bg">
                                  Cialdini · Influence
                                </span>
                              ) : null}
                              {isPostiz ? (
                                <span className="rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold accent-gold-bg">
                                  Postiz Ops
                                </span>
                              ) : null}
                              {hasNotes ? (
                                <FileText
                                  aria-label="Has notes"
                                  className="h-3.5 w-3.5 text-faint"
                                />
                              ) : null}
                            </div>
                            <p className="mt-1 line-clamp-1 text-xs text-muted sm:text-[13px]">
                              {lesson.claim}
                            </p>
                          </Link>

                          {/* Right Clean Telemetry + Action */}
                          <div className="relative z-10 flex shrink-0 items-center gap-3">
                            <div className="hidden text-right md:block">
                              <p className="font-mono text-[11px] text-muted">
                                {checkedSteps}/{lesson.howToApply.length} steps
                                · {passedQuiz}/{lesson.quiz.length} drill
                              </p>
                              <p className="font-mono text-[10px] text-faint">
                                {lesson.estimatedMinutes} min
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                toggleBookmark(lesson.slug);
                              }}
                              aria-label={
                                bookmarked ? "Remove bookmark" : "Save lesson"
                              }
                              className={`rounded-lg p-1.5 transition ${
                                bookmarked
                                  ? "text-amber-400 hover:bg-amber-400/15"
                                  : "text-faint opacity-55 hover:bg-surface-hover hover:text-strong hover:opacity-100"
                              }`}
                            >
                              <Bookmark
                                className={`h-3.5 w-3.5 ${
                                  bookmarked ? "fill-amber-400" : ""
                                }`}
                              />
                            </button>

                            <Link
                              href={`/lessons/${lesson.slug}`}
                              aria-label={`Open ${lesson.title}`}
                              className={`hidden items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition sm:inline-flex ${
                                isCurrent
                                  ? "bg-[#ff4d3d] text-white"
                                  : "border border-subtle bg-surface-muted text-muted group-hover:border-strong group-hover:text-strong"
                              }`}
                            >
                              {isCurrent ? "Start" : "Open"}
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Bottom Reference Cards */}
        <div className="mt-16 grid gap-5 lg:grid-cols-12">
          <div className="studio-card rounded-2xl p-6 lg:col-span-8">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-faint">
              Four Pillars · One Unified Path
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="font-display text-sm font-bold accent-viral-text">
                  MrBeast Playbook
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  CTR/AVD/AVP north stars, packaging before shoot, retention
                  hooks, reinvestment, and owned products.
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-bold accent-gold-text">
                  Cialdini&apos;s Influence
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  All 7 Principles (Scarcity, Social Proof, Contrast, Liking,
                  Reciprocation, Commitment, Authority &amp; Unity).
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-bold accent-fb-text">
                  Facebook 2024–2026
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Public Pages, watermark-free Reels crossover, viral original
                  Page images &amp; unified Content Monetization.
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-bold accent-money-text">
                  Postiz Multi-Page OS
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Isolated Page workspaces, anti-slop agents, 2 human gates,
                  Trial Reels lab &amp; weekly Four-Bucket reads.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <Disclaimer />
          </div>
        </div>
      </section>
    </div>
  );
}
