"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  FileText,
  FlaskConical,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  XCircle,
} from "lucide-react";
import type { Lesson } from "@/lib/types";
import { getStageMeta } from "@/lib/curriculum";
import {
  isCompletedStatus,
  isLessonActionsComplete,
  isLessonQuizPassed,
  useProgress,
} from "@/lib/progress";
import { Disclaimer } from "./Disclaimer";

const OPTION_LETTERS = ["A", "B", "C", "D"];

export function LessonWorkspace({
  lesson,
  prevLesson,
  nextLesson,
  totalLessons,
}: {
  lesson: Lesson;
  prevLesson: Lesson | null;
  nextLesson: Lesson | null;
  totalLessons: number;
}) {
  const router = useRouter();
  const {
    getLessonProgress,
    visitLesson,
    toggleComplete,
    setLessonStatus,
    toggleBookmark,
    toggleAction,
    answerQuiz,
    resetQuiz,
    setNotes,
    isHydrated,
  } = useProgress();

  const progress = getLessonProgress(lesson.slug);
  const stageMeta = getStageMeta(lesson.stage);

  useEffect(() => {
    if (!isHydrated) return;
    visitLesson(lesson.slug);
  }, [isHydrated, lesson.slug, visitLesson]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if ((e.key === "ArrowLeft" || e.key === "[") && prevLesson) {
        e.preventDefault();
        router.push(`/lessons/${prevLesson.slug}`);
      } else if ((e.key === "ArrowRight" || e.key === "]") && nextLesson) {
        e.preventDefault();
        router.push(`/lessons/${nextLesson.slug}`);
      } else if (e.key.toLowerCase() === "m") {
        e.preventDefault();
        toggleComplete(lesson.slug, lesson);
      } else if (e.key.toLowerCase() === "b") {
        e.preventDefault();
        toggleBookmark(lesson.slug);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router, prevLesson, nextLesson, lesson, toggleComplete, toggleBookmark]);

  const status = isHydrated ? progress.status : "not_started";
  const isDone = isCompletedStatus(status);
  const isMastered = status === "mastered";
  const bookmarked = isHydrated ? progress.bookmarked : false;
  const checkedActions = isHydrated ? progress.checkedActions : [];
  const quizAnswers = isHydrated ? progress.quizAnswers : {};
  const notes = isHydrated ? progress.notes : "";

  const actionsComplete = isHydrated && isLessonActionsComplete(lesson, progress);
  const quizPassed = isHydrated && isLessonQuizPassed(lesson, progress);
  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = lesson.quiz.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const coursePct = Math.round((lesson.order / totalLessons) * 100);
  const isCialdini = lesson.tags.includes("Cialdini");
  const isPostiz = lesson.stage === "postiz";

  const accentBorderBar =
    isPostiz
      ? "bg-[#f5a623]"
      : lesson.stage === "facebook"
        ? "bg-[#3b82f6]"
        : isCialdini
          ? "bg-[#f5a623]"
          : lesson.category === "money"
            ? "bg-[#10b981]"
            : "bg-[#ff4d3d]";

  const accentTextClass =
    isPostiz
      ? "accent-gold-text"
      : lesson.stage === "facebook"
        ? "accent-fb-text"
        : isCialdini
          ? "accent-gold-text"
          : lesson.category === "money"
            ? "accent-money-text"
            : "accent-viral-text";

  const handleCompleteAndContinue = () => {
    if (!isDone) {
      setLessonStatus(lesson.slug, "completed", lesson);
    }
    if (nextLesson) {
      router.push(`/lessons/${nextLesson.slug}`);
    } else {
      router.push("/lab");
    }
  };

  const formattedCompletedDate =
    isHydrated && progress.completedAt
      ? new Date(progress.completedAt).toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
        })
      : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      {/* Top Course Breadcrumb */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-subtle pb-4 text-xs">
        <div className="flex flex-wrap items-center gap-2 text-faint">
          <Link
            href="/"
            className="inline-flex items-center gap-1 font-medium text-muted transition hover:text-strong"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Course Path
          </Link>
          <span>/</span>
          <span className="text-muted">
            Module {stageMeta.number}: {stageMeta.shortName}
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] text-faint">
          <span>
            Lesson {String(lesson.order).padStart(2, "0")} / {totalLessons}
          </span>
          <span className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-surface-hover sm:inline-block">
            <span
              className={`block h-full rounded-full ${accentBorderBar}`}
              style={{ width: `${coursePct}%` }}
            />
          </span>
        </div>
      </div>

      {/* Two-Column Editorial Studio Layout */}
      <div className="grid items-start gap-10 lg:grid-cols-12">
        {/* Left/Main Reading Canvas (8 cols) */}
        <article className="min-w-0 lg:col-span-8">
          {/* Eyebrow Metadata */}
          <div className="mb-3 flex flex-wrap items-center gap-2.5">
            <span
              className={`font-mono text-xs font-bold uppercase tracking-[0.16em] ${accentTextClass}`}
            >
              Lesson {String(lesson.order).padStart(2, "0")} · Module{" "}
              {stageMeta.number}
            </span>
            {isCialdini ? (
              <span className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold accent-gold-bg">
                Cialdini · Influence
              </span>
            ) : null}
            {isPostiz ? (
              <span className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold accent-gold-bg">
                Postiz Ops · Multi-Page
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1 font-mono text-xs text-faint">
              <Clock className="h-3.5 w-3.5" />
              {lesson.estimatedMinutes} min
            </span>
          </div>

          <h1 className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-strong sm:text-5xl">
            {lesson.title}
          </h1>

          {/* 1. Editorial Pull-Quote Claim */}
          <section
            id="claim"
            className="studio-card relative mt-8 overflow-hidden rounded-2xl p-6 sm:p-7"
          >
            <span
              className={`pointer-events-none absolute inset-y-0 left-0 w-1.5 ${accentBorderBar}`}
              aria-hidden="true"
            />
            <p
              className={`pl-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] ${accentTextClass}`}
            >
              Core Claim
            </p>
            <p className="font-display mt-2.5 pl-2 text-xl font-semibold leading-snug tracking-tight text-strong sm:text-2xl">
              {lesson.claim}
            </p>
          </section>

          {/* 2. Why It Works */}
          <section id="why" className="mt-10">
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-faint">
              01 · Why It Works
            </h2>
            <p className="mt-3 text-[16px] leading-[1.75] text-body">
              {lesson.whyItWorks}
            </p>
          </section>

          {/* 3. Real-World Breakdown */}
          <section
            id="breakdown"
            className="studio-card mt-10 rounded-2xl p-6 sm:p-7"
          >
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 accent-gold-text" />
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-faint">
                02 · Real-World Breakdown
              </h2>
            </div>
            <h3 className="font-display mt-2.5 text-xl font-bold tracking-tight text-strong">
              {lesson.breakdown.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {lesson.breakdown.context}
            </p>

            {lesson.breakdown.contrast ? (
              <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.05] p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-rose-300">
                    <ThumbsDown className="h-3.5 w-3.5" />
                    {lesson.breakdown.contrast.weakLabel}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-body">
                    {lesson.breakdown.contrast.weak}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-300">
                    <ThumbsUp className="h-3.5 w-3.5" />
                    {lesson.breakdown.contrast.strongLabel}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-body">
                    {lesson.breakdown.contrast.strong}
                  </p>
                </div>
              </div>
            ) : null}

            <div className="mt-5 rounded-xl border border-subtle bg-surface-muted/70 px-4 py-3 text-sm leading-relaxed">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider accent-gold-text">
                Operator Takeaway:{" "}
              </span>
              <span className="text-strong">{lesson.breakdown.takeaway}</span>
            </div>
          </section>

          {/* 4. Action Checklist */}
          <section id="actions" className="mt-10">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-faint">
                  03 · Action Checklist
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Check off each concrete step as you apply it on your next
                  upload.
                </p>
              </div>
              <span className="rounded-full border border-subtle bg-surface px-3 py-1 font-mono text-xs font-bold text-strong">
                {checkedActions.length}/{lesson.howToApply.length}
              </span>
            </div>

            <ul className="mt-4 space-y-2.5">
              {lesson.howToApply.map((step, idx) => {
                const checked = checkedActions.includes(idx);
                return (
                  <li key={step}>
                    <button
                      type="button"
                      onClick={() => toggleAction(lesson.slug, idx, lesson)}
                      className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                        checked
                          ? "border-emerald-500/35 bg-emerald-500/[0.06]"
                          : "border-subtle bg-surface hover:border-strong"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                          checked
                            ? "border-emerald-500 bg-emerald-500 text-zinc-950"
                            : "border-strong bg-surface-muted"
                        }`}
                      >
                        {checked ? (
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        ) : null}
                      </span>
                      <span
                        className={`text-sm leading-relaxed ${
                          checked ? "text-muted line-through" : "text-body"
                        }`}
                      >
                        {step}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* 5. Common Mistakes */}
          <section
            id="mistakes"
            className="mt-10 rounded-2xl border border-amber-500/25 bg-amber-500/[0.04] p-6"
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 accent-gold-text" />
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] accent-gold-text">
                04 · Common Mistakes &amp; Traps
              </h2>
            </div>
            <ul className="mt-4 space-y-3">
              {lesson.commonMistakes.map((mistake) => (
                <li
                  key={mistake}
                  className="flex items-start gap-3 text-sm leading-relaxed text-body"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5a623]" />
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 6. Scenario Drill */}
          <section
            id="drill"
            className="studio-card mt-10 rounded-2xl p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4 accent-fb-text" />
                <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-faint">
                  05 · Scenario Drill
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-xs font-bold ${
                    quizPassed
                      ? "accent-money-bg"
                      : "border-subtle bg-surface-muted text-muted"
                  }`}
                >
                  {correctCount}/{lesson.quiz.length} passed
                </span>
                {answeredCount > 0 ? (
                  <button
                    type="button"
                    onClick={() => resetQuiz(lesson.slug, lesson)}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-faint transition hover:bg-surface-hover hover:text-strong"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Retry
                  </button>
                ) : null}
              </div>
            </div>

            <div className="mt-5 space-y-6">
              {lesson.quiz.map((q, qIdx) => {
                const selected = quizAnswers[q.id];
                const hasAnswered = typeof selected === "number";
                const isCorrect = selected === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-subtle bg-surface-muted/50 p-4 sm:p-5"
                  >
                    <p className="font-display text-base font-semibold leading-snug text-strong">
                      <span className="mr-2 font-mono text-xs text-faint">
                        0{qIdx + 1}.
                      </span>
                      {q.question}
                    </p>

                    <div className="mt-3.5 space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = selected === optIdx;
                        const isRightOption = optIdx === q.correctIndex;
                        let optStyle =
                          "border-subtle bg-surface hover:border-strong text-body";
                        if (hasAnswered) {
                          if (isRightOption) {
                            optStyle =
                              "border-emerald-500/55 bg-emerald-500/15 text-strong";
                          } else if (isPicked && !isRightOption) {
                            optStyle =
                              "border-rose-500/55 bg-rose-500/15 text-strong";
                          } else {
                            optStyle = "border-subtle bg-surface/40 text-faint";
                          }
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              answerQuiz(lesson.slug, q.id, optIdx, lesson)
                            }
                            className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition ${optStyle}`}
                          >
                            <div className="flex items-start gap-3">
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-subtle bg-surface-muted font-mono text-[10px] font-bold text-muted">
                                {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                              </span>
                              <span>{opt}</span>
                            </div>
                            {hasAnswered && isRightOption ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                            ) : hasAnswered && isPicked && !isRightOption ? (
                              <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>

                    {hasAnswered ? (
                      <div
                        className={`mt-3.5 rounded-xl border px-3.5 py-3 text-xs leading-relaxed ${
                          isCorrect
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                            : "border-amber-500/30 bg-amber-500/10 text-amber-300"
                        }`}
                      >
                        <strong className="font-semibold">
                          {isCorrect ? "Locked in." : "Operator note:"}
                        </strong>{" "}
                        {q.explanation}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </section>

          {/* 7. Personal Notes */}
          <section
            id="notes"
            className="studio-card mt-10 rounded-2xl p-6 sm:p-7"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 accent-viral-text" />
                <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-faint">
                  06 · My Channel Notes
                </h2>
              </div>
              <span className="font-mono text-[10px] text-faint">
                {notes.trim().length > 0
                  ? `Saved locally · ${notes.trim().length} chars`
                  : "Auto-saves locally"}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {lesson.notesPrompt}
            </p>
            <textarea
              value={notes}
              onChange={(e) => setNotes(lesson.slug, e.target.value)}
              rows={4}
              placeholder="Write title hooks, thumbnail sketches, Facebook image ideas, or takeaways for your next upload…"
              className="mt-3.5 w-full resize-y rounded-xl border border-subtle bg-surface-muted p-3.5 text-sm leading-relaxed text-strong placeholder:text-faint focus:border-strong focus:outline-none"
            />
          </section>

          {/* 8. Primary Sources */}
          <section
            id="sources"
            className="studio-card mt-10 rounded-2xl p-6 sm:p-7"
          >
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-faint">
              07 · Verified Primary Sources
            </h2>
            <ul className="mt-4 space-y-4">
              {lesson.sources.map((source) => (
                <li key={source.url} className="text-sm">
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold accent-fb-text underline-offset-4 hover:underline"
                  >
                    <span>{source.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                  {source.date ? (
                    <span className="ml-2 font-mono text-xs text-faint">
                      {source.date}
                    </span>
                  ) : null}
                  {source.note ? (
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {source.note}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>

          {/* Seamless Complete & Continue Course Stepper */}
          <div className="mt-10 space-y-4 border-t border-subtle pt-8">
            <div className="studio-card flex flex-col items-start justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] accent-viral-text">
                  {nextLesson
                    ? `Next in Path · Lesson ${String(nextLesson.order).padStart(2, "0")}`
                    : "Final Step Completed"}
                </p>
                <p className="font-display mt-1 text-lg font-bold text-strong">
                  {nextLesson ? nextLesson.title : "Put it into action in Creator Lab"}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCompleteAndContinue}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#ff4d3d] px-5 py-3 text-xs font-bold text-white shadow-[0_6px_24px_rgba(255,77,61,0.35)] transition hover:opacity-95"
              >
                {isDone ? (
                  <>
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    Complete &amp; Continue
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {prevLesson ? (
                <Link
                  href={`/lessons/${prevLesson.slug}`}
                  className="studio-card studio-card-hover group flex items-center gap-3 rounded-2xl p-4"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0 text-faint group-hover:text-strong" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-faint">
                      Previous · #{String(prevLesson.order).padStart(2, "0")}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-strong">
                      {prevLesson.title}
                    </p>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextLesson ? (
                <Link
                  href={`/lessons/${nextLesson.slug}`}
                  className="studio-card studio-card-hover group flex items-center justify-between gap-3 rounded-2xl p-4 text-right"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-faint">
                      Next · #{String(nextLesson.order).padStart(2, "0")}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-strong">
                      {nextLesson.title}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-faint group-hover:text-strong" />
                </Link>
              ) : (
                <Link
                  href="/lab"
                  className="studio-card studio-card-hover group flex items-center justify-between gap-3 rounded-2xl p-4 text-right"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider accent-money-text">
                      Execute
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-strong">
                      Open Creator Lab
                    </p>
                  </div>
                  <FlaskConical className="h-4 w-4 shrink-0 accent-money-text" />
                </Link>
              )}
            </div>
          </div>

          <div className="mt-10">
            <Disclaimer />
          </div>
        </article>

        {/* Right Sticky Operator Sidebar (4 cols) */}
        <aside className="space-y-4 lg:sticky lg:top-20 lg:col-span-4">
          {/* Mastery Control Card */}
          <div className="studio-card rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-faint">
                Lesson Control
              </p>
              {formattedCompletedDate ? (
                <span className="font-mono text-[10px] accent-money-text">
                  Done {formattedCompletedDate}
                </span>
              ) : null}
            </div>

            <div className="mt-4 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => toggleComplete(lesson.slug, lesson)}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                  isMastered
                    ? "accent-gold-bg border"
                    : isDone
                      ? "accent-money-bg border"
                      : "bg-[#ff4d3d] text-white shadow-[0_4px_20px_rgba(255,77,61,0.3)] hover:opacity-95"
                }`}
              >
                {isMastered ? (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Mastered
                  </>
                ) : isDone ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Completed (Click to undo)
                  </>
                ) : (
                  <>
                    <Circle className="h-4 w-4" />
                    Mark Lesson Complete
                  </>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => toggleBookmark(lesson.slug)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    bookmarked
                      ? "accent-gold-bg"
                      : "border-subtle bg-surface-muted text-muted hover:border-strong hover:text-strong"
                  }`}
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${
                      bookmarked ? "fill-amber-400" : ""
                    }`}
                  />
                  {bookmarked ? "Saved" : "Save"}
                </button>

                <button
                  type="button"
                  onClick={handleCompleteAndContinue}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs font-semibold text-strong transition hover:border-strong"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* 3-Step Mastery Checklist */}
            <div className="mt-5 space-y-2 border-t border-subtle pt-4 text-xs">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-faint">
                Unlock Mastered Status
              </p>
              <div className="flex items-center justify-between">
                <span className={isDone ? "text-strong" : "text-muted"}>
                  1. Mark lesson complete
                </span>
                <span
                  className={`font-mono text-[11px] font-bold ${
                    isDone ? "accent-money-text" : "text-faint"
                  }`}
                >
                  {isDone ? "DONE" : "TODO"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span
                  className={actionsComplete ? "text-strong" : "text-muted"}
                >
                  2. Check action steps
                </span>
                <span
                  className={`font-mono text-[11px] font-bold ${
                    actionsComplete ? "accent-money-text" : "text-faint"
                  }`}
                >
                  {checkedActions.length}/{lesson.howToApply.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className={quizPassed ? "text-strong" : "text-muted"}>
                  3. Pass scenario drill
                </span>
                <span
                  className={`font-mono text-[11px] font-bold ${
                    quizPassed ? "accent-money-text" : "text-faint"
                  }`}
                >
                  {correctCount}/{lesson.quiz.length}
                </span>
              </div>
            </div>
          </div>

          {/* Section Jump Index */}
          <div className="studio-card hidden rounded-2xl p-5 lg:block">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-faint">
              On This Page
            </p>
            <nav className="mt-3 space-y-1 text-xs">
              {[
                { id: "claim", label: "Core Claim" },
                { id: "why", label: "01 · Why It Works" },
                { id: "breakdown", label: "02 · Real-World Breakdown" },
                { id: "actions", label: "03 · Action Checklist" },
                { id: "mistakes", label: "04 · Common Traps" },
                { id: "drill", label: "05 · Scenario Drill" },
                { id: "notes", label: "06 · My Channel Notes" },
                { id: "sources", label: "07 · Primary Sources" },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block rounded-lg px-2.5 py-1.5 text-muted transition hover:bg-surface-muted hover:text-strong"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-4 border-t border-subtle pt-3.5 font-mono text-[10px] text-faint">
              Shortcuts: ←/→ step · m complete · b save
            </div>
          </div>

          {/* Quick Lab Link */}
          <Link
            href={
              lesson.slug === "rule-of-100"
                ? "/lab?tab=rule-of-100"
                : "/lab?tab=scorecard"
            }
            className="studio-card studio-card-hover flex items-center justify-between rounded-2xl p-4 text-xs"
          >
            <div>
              <p className="font-semibold text-strong">Apply in Creator Lab</p>
              <p className="mt-0.5 text-[11px] text-muted">
                {lesson.slug === "rule-of-100"
                  ? "Log this rep in your 100-video grid"
                  : "Score your next concept before shooting"}
              </p>
            </div>
            <FlaskConical className="h-4 w-4 shrink-0 accent-gold-text" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
