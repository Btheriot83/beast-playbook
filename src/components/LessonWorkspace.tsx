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
import { categoryLabel, getStageMeta } from "@/lib/curriculum";
import {
  isCompletedStatus,
  isLessonActionsComplete,
  isLessonQuizPassed,
  useProgress,
} from "@/lib/progress";
import { Disclaimer } from "./Disclaimer";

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
  const sectionHref = lesson.category === "viral" ? "/viral" : "/money";

  // Automatically record visit & start lesson once hydrated
  useEffect(() => {
    if (!isHydrated) return;
    visitLesson(lesson.slug);
  }, [isHydrated, lesson.slug, visitLesson]);

  // Keyboard shortcuts: ← / → for prev/next, m for complete, b for bookmark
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

  const formattedCompletedDate =
    isHydrated && progress.completedAt
      ? new Date(progress.completedAt).toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : null;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
      {/* Breadcrumb + Metadata */}
      <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-faint">
        <Link
          href="/"
          className="hover:text-strong transition-colors"
        >
          Curriculum
        </Link>
        <span>/</span>
        <Link
          href={sectionHref}
          className="hover:text-strong transition-colors"
        >
          {categoryLabel(lesson.category)}
        </Link>
        <span>/</span>
        <span className="font-mono text-muted">
          Lesson {String(lesson.order).padStart(2, "0")} of {totalLessons}
        </span>
      </div>

      {/* Tags & Pills */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
            lesson.category === "viral"
              ? "bg-violet-500/15 text-violet-300"
              : "bg-emerald-500/15 text-emerald-300"
          }`}
        >
          {categoryLabel(lesson.category)}
        </span>
        <span className="rounded-full border border-subtle bg-surface-muted px-2.5 py-0.5 text-[11px] font-medium text-muted">
          Stage {stageMeta.number}: {stageMeta.shortName}
        </span>
        <span className="rounded-full border border-subtle bg-surface-muted px-2.5 py-0.5 text-[11px] font-medium text-muted">
          {lesson.difficulty}
        </span>
        <span className="inline-flex items-center gap-1 text-xs text-faint">
          <Clock className="h-3.5 w-3.5" />
          {lesson.estimatedMinutes} min read
        </span>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-semibold tracking-tight text-strong sm:text-4xl">
        {lesson.title}
      </h1>

      {/* Interactive Mastery Control Strip */}
      <div className="mt-6 rounded-2xl border border-subtle bg-surface p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => toggleComplete(lesson.slug, lesson)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                isMastered
                  ? "border border-amber-500/40 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25"
                  : isDone
                    ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                    : "bg-violet-600 text-white shadow-sm hover:bg-violet-500"
              }`}
            >
              {isMastered ? (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  Mastered
                </>
              ) : isDone ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Completed
                </>
              ) : (
                <>
                  <Circle className="h-3.5 w-3.5" />
                  Mark Complete
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleBookmark(lesson.slug)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                bookmarked
                  ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
                  : "border-subtle bg-surface-muted text-muted hover:border-strong hover:text-strong"
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${bookmarked ? "fill-amber-400" : ""}`}
              />
              {bookmarked ? "Bookmarked" : "Bookmark"}
            </button>

            {status !== "not_started" ? (
              <button
                type="button"
                onClick={() => setLessonStatus(lesson.slug, "not_started")}
                className="rounded-lg px-2 py-1.5 text-[11px] text-faint transition hover:bg-surface-hover hover:text-strong"
                title="Reset status to Unread"
              >
                Mark unread
              </button>
            ) : null}
          </div>

          {formattedCompletedDate ? (
            <span className="text-[11px] text-faint">
              Completed {formattedCompletedDate}
            </span>
          ) : (
            <span className="text-[11px] text-faint">
              Keys: <kbd className="font-mono text-muted">m</kbd> complete ·{" "}
              <kbd className="font-mono text-muted">b</kbd> bookmark
            </span>
          )}
        </div>

        {/* Mastery Criteria Tracker */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-subtle pt-3 text-[11px]">
          <span className="font-medium text-faint">Mastery checklist:</span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 ${
              isDone
                ? "bg-emerald-500/15 text-emerald-300"
                : "bg-surface-muted text-muted"
            }`}
          >
            {isDone ? (
              <Check className="h-3 w-3" />
            ) : (
              <Circle className="h-2.5 w-2.5" />
            )}
            Lesson marked done
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 ${
              actionsComplete
                ? "bg-emerald-500/15 text-emerald-300"
                : "bg-surface-muted text-muted"
            }`}
          >
            {actionsComplete ? (
              <Check className="h-3 w-3" />
            ) : (
              <Circle className="h-2.5 w-2.5" />
            )}
            Actions ({checkedActions.length}/{lesson.howToApply.length})
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 ${
              quizPassed
                ? "bg-emerald-500/15 text-emerald-300"
                : "bg-surface-muted text-muted"
            }`}
          >
            {quizPassed ? (
              <Check className="h-3 w-3" />
            ) : (
              <Circle className="h-2.5 w-2.5" />
            )}
            Drill ({correctCount}/{lesson.quiz.length})
          </span>
        </div>
      </div>

      {/* 1. Claim */}
      <section className="mt-8 rounded-2xl border border-violet-500/25 bg-violet-500/[0.06] p-6">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
          Claim
        </h2>
        <p className="mt-2 text-lg font-medium leading-relaxed text-strong sm:text-xl">
          {lesson.claim}
        </p>
      </section>

      {/* 2. Why It Works */}
      <section className="mt-8">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">
          Why it works
        </h2>
        <p className="mt-2.5 text-base leading-relaxed text-body">
          {lesson.whyItWorks}
        </p>
      </section>

      {/* 3. Real-World Breakdown */}
      <section className="mt-9 rounded-2xl border border-subtle bg-surface p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-amber-400" />
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">
            Real-World Breakdown
          </h2>
        </div>
        <h3 className="mt-2 text-base font-semibold text-strong">
          {lesson.breakdown.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {lesson.breakdown.context}
        </p>

        {lesson.breakdown.contrast ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.05] p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-300">
                <ThumbsDown className="h-3.5 w-3.5" />
                {lesson.breakdown.contrast.weakLabel}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-body">
                {lesson.breakdown.contrast.weak}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                <ThumbsUp className="h-3.5 w-3.5" />
                {lesson.breakdown.contrast.strongLabel}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-body">
                {lesson.breakdown.contrast.strong}
              </p>
            </div>
          </div>
        ) : null}

        <p className="mt-4 border-t border-subtle pt-3 text-sm font-medium text-strong">
          Takeaway:{" "}
          <span className="font-normal text-body">
            {lesson.breakdown.takeaway}
          </span>
        </p>
      </section>

      {/* 4. How to Apply — Interactive Action Checklist */}
      <section className="mt-9">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">
              How to apply — Action Checklist
            </h2>
            <p className="mt-1 text-xs text-muted">
              Check off each creator-scale step as you apply it to your next
              video.
            </p>
          </div>
          <span className="rounded-full border border-subtle bg-surface-muted px-2.5 py-1 font-mono text-xs font-semibold text-strong">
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
                  className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                    checked
                      ? "border-emerald-500/35 bg-emerald-500/[0.06]"
                      : "border-subtle bg-surface hover:border-strong hover:bg-surface-muted/60"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                      checked
                        ? "border-emerald-500 bg-emerald-500 text-zinc-950"
                        : "border-strong bg-surface-muted"
                    }`}
                  >
                    {checked ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : null}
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

      {/* 5. Common Mistakes / Traps */}
      <section className="mt-9 rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-400" />
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
            Common Mistakes &amp; Traps
          </h2>
        </div>
        <ul className="mt-3.5 space-y-2.5">
          {lesson.commonMistakes.map((mistake) => (
            <li
              key={mistake}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
              <span>{mistake}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Check-Your-Understanding Scenario Drill */}
      <section className="mt-9 rounded-2xl border border-subtle bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-sky-400" />
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">
              Check Your Understanding — Scenario Drill
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold ${
                quizPassed
                  ? "bg-emerald-500/15 text-emerald-300"
                  : "bg-surface-muted text-muted"
              }`}
            >
              {correctCount}/{lesson.quiz.length} correct
            </span>
            {answeredCount > 0 ? (
              <button
                type="button"
                onClick={() => resetQuiz(lesson.slug, lesson)}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-faint transition hover:bg-surface-hover hover:text-strong"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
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
                className="rounded-xl border border-subtle bg-surface-muted/50 p-4"
              >
                <p className="text-sm font-medium leading-relaxed text-strong">
                  <span className="mr-2 font-mono text-xs text-faint">
                    Q{qIdx + 1}.
                  </span>
                  {q.question}
                </p>

                <div className="mt-3 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = selected === optIdx;
                    const isRightOption = optIdx === q.correctIndex;
                    let optStyle =
                      "border-subtle bg-surface hover:border-strong text-body";
                    if (hasAnswered) {
                      if (isRightOption) {
                        optStyle =
                          "border-emerald-500/50 bg-emerald-500/15 text-strong";
                      } else if (isPicked && !isRightOption) {
                        optStyle =
                          "border-rose-500/50 bg-rose-500/15 text-strong";
                      } else {
                        optStyle =
                          "border-subtle bg-surface/50 text-faint";
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          answerQuiz(lesson.slug, q.id, optIdx, lesson)
                        }
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${optStyle}`}
                      >
                        <span>{opt}</span>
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
                    className={`mt-3 rounded-lg border px-3 py-2.5 text-xs leading-relaxed ${
                      isCorrect
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : "border-amber-500/30 bg-amber-500/10 text-amber-300"
                    }`}
                  >
                    <strong className="font-semibold">
                      {isCorrect ? "Spot on." : "Not quite — operator note:"}
                    </strong>{" "}
                    {q.explanation}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Personal Notes (Auto-Saved) */}
      <section className="mt-9 rounded-2xl border border-subtle bg-surface p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-violet-400" />
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">
              My Video Notes
            </h2>
          </div>
          <span className="text-[11px] text-faint">
            {notes.trim().length > 0
              ? `Auto-saved locally · ${notes.trim().length} chars`
              : "Auto-saves in browser"}
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          {lesson.notesPrompt}
        </p>
        <textarea
          value={notes}
          onChange={(e) => setNotes(lesson.slug, e.target.value)}
          rows={4}
          placeholder="Jot down title ideas, thumbnail tests, hook lines, or lessons to apply on your next video…"
          className="mt-3 w-full resize-y rounded-xl border border-subtle bg-surface-muted p-3 text-sm leading-relaxed text-strong placeholder:text-faint focus:border-violet-500/60 focus:outline-none"
        />

        {/* Quick cross-link to Creator Lab */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-faint">
          <span>Ready to apply this before filming?</span>
          <Link
            href={
              lesson.slug === "rule-of-100"
                ? "/lab?tab=rule-of-100"
                : "/lab?tab=scorecard"
            }
            className="inline-flex items-center gap-1.5 font-medium text-violet-300 hover:underline"
          >
            <FlaskConical className="h-3.5 w-3.5" />
            {lesson.slug === "rule-of-100"
              ? "Open Rule of 100 Iteration Log"
              : "Score your idea in Creator Lab"}
          </Link>
        </div>
      </section>

      {/* 8. Verified Primary Sources */}
      <section className="mt-9 rounded-2xl border border-subtle bg-surface p-5 sm:p-6">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">
          Verified Primary Sources
        </h2>
        <ul className="mt-4 space-y-4">
          {lesson.sources.map((source) => (
            <li key={source.url} className="text-sm">
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-violet-300 underline-offset-2 hover:underline"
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

      {/* Bottom Complete CTA + Prev / Next Navigation */}
      <div className="mt-10 flex flex-col gap-4 border-t border-subtle pt-8">
        {!isDone ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-500/30 bg-violet-500/[0.06] p-4">
            <div>
              <p className="text-sm font-semibold text-strong">
                Finished studying this lesson?
              </p>
              <p className="text-xs text-muted">
                Mark it complete to update your progress bar and unlock the next
                step.
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleComplete(lesson.slug, lesson)}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-500"
            >
              <CheckCircle2 className="h-4 w-4" />
              Mark Lesson Complete
            </button>
          </div>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2">
          {prevLesson ? (
            <Link
              href={`/lessons/${prevLesson.slug}`}
              className="group flex items-center gap-3 rounded-2xl border border-subtle bg-surface p-4 transition hover:border-strong hover:bg-surface-muted/60"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-faint transition-transform group-hover:-translate-x-0.5 group-hover:text-strong" />
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-faint">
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
              className="group flex items-center justify-between gap-3 rounded-2xl border border-subtle bg-surface p-4 text-right transition hover:border-strong hover:bg-surface-muted/60"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-medium uppercase tracking-wider text-faint">
                  Next · #{String(nextLesson.order).padStart(2, "0")}
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-strong">
                  {nextLesson.title}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-strong" />
            </Link>
          ) : (
            <Link
              href="/lab"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-4 text-right transition hover:border-emerald-400/50"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-medium uppercase tracking-wider text-emerald-300">
                  Put It Into Practice
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-strong">
                  Open Creator Lab →
                </p>
              </div>
              <FlaskConical className="h-4 w-4 shrink-0 text-emerald-400" />
            </Link>
          )}
        </div>
      </div>

      <div className="mt-10">
        <Disclaimer />
      </div>
    </article>
  );
}
