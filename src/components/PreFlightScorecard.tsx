"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Edit3,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import type { ScorecardCriterionKey, VideoScorecard } from "@/lib/types";
import { SCORECARD_CRITERIA, computeScorecardGrade } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";

const DEFAULT_SCORES: Record<ScorecardCriterionKey, number> = {
  concept: 3,
  ctr: 3,
  alignment: 3,
  hook: 3,
  retention: 3,
  leverage: 3,
};

function gradeStyle(grade: VideoScorecard["grade"]) {
  if (grade === "S") return "accent-gold-bg border";
  if (grade === "A") return "accent-money-bg border";
  if (grade === "B") return "accent-fb-bg border";
  if (grade === "C") return "border-subtle bg-surface-muted text-strong";
  return "accent-viral-bg border";
}

function gradeVerdict(grade: VideoScorecard["grade"]) {
  if (grade === "S")
    return "Greenlight immediately — strong packaging, hook, and payoff alignment.";
  if (grade === "A")
    return "Shoot-ready — solid across the board; polish any 3/5 spots before cameras roll.";
  if (grade === "B")
    return "Promising draft — sharpen the weak spots below before committing production hours.";
  if (grade === "C")
    return "Needs packaging work — reframe the concept or first-5-second hook first.";
  return "Hold the shoot — rework concept clarity and thumbnail promise before filming.";
}

export function PreFlightScorecard() {
  const searchParams = useSearchParams();
  const { state, saveScorecard, deleteScorecard, isHydrated } = useProgress();

  const parseScoreParam = (key: ScorecardCriterionKey, fallback: number) => {
    const raw = searchParams.get(`s_${key}`);
    if (!raw) return fallback;
    const n = Number(raw);
    return Number.isFinite(n) ? Math.max(1, Math.min(5, Math.round(n))) : fallback;
  };

  const [editingId, setEditingId] = useState<string | null>(null);
  const [channel, setChannel] = useState(
    () => searchParams.get("channel") ?? ""
  );
  const [title, setTitle] = useState(() => searchParams.get("title") ?? "");
  const [concept, setConcept] = useState(() => searchParams.get("concept") ?? "");
  const [thumbnailIdea, setThumbnailIdea] = useState(
    () => searchParams.get("thumb") ?? ""
  );
  const [facebookRepurposePlan, setFacebookRepurposePlan] = useState(
    () => searchParams.get("fb") ?? ""
  );
  const [scores, setScores] = useState<Record<ScorecardCriterionKey, number>>(
    () => ({
      concept: parseScoreParam("concept", DEFAULT_SCORES.concept),
      ctr: parseScoreParam("ctr", DEFAULT_SCORES.ctr),
      alignment: parseScoreParam("alignment", DEFAULT_SCORES.alignment),
      hook: parseScoreParam("hook", DEFAULT_SCORES.hook),
      retention: parseScoreParam("retention", DEFAULT_SCORES.retention),
      leverage: parseScoreParam("leverage", DEFAULT_SCORES.leverage),
    })
  );
  const [savedBanner, setSavedBanner] = useState(false);

  const totalScore = useMemo(
    () => Object.values(scores).reduce((sum, v) => sum + v, 0),
    [scores]
  );
  const grade = useMemo(() => computeScorecardGrade(totalScore), [totalScore]);

  const weakSpots = useMemo(
    () => SCORECARD_CRITERIA.filter((c) => scores[c.key] <= 3),
    [scores]
  );

  const resetForm = () => {
    setEditingId(null);
    setChannel("");
    setTitle("");
    setConcept("");
    setThumbnailIdea("");
    setFacebookRepurposePlan("");
    setScores(DEFAULT_SCORES);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const now = new Date().toISOString();
    const existing = editingId
      ? state.scorecards.find((s) => s.id === editingId)
      : undefined;

    const card: VideoScorecard = {
      id: editingId ?? `sc_${Date.now()}`,
      channel: channel.trim() || undefined,
      title: title.trim(),
      concept: concept.trim(),
      thumbnailIdea: thumbnailIdea.trim(),
      facebookRepurposePlan: facebookRepurposePlan.trim() || undefined,
      scores: { ...scores },
      totalScore,
      grade,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };

    saveScorecard(card);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
    resetForm();
  };

  const loadForEdit = (card: VideoScorecard) => {
    setEditingId(card.id);
    setChannel(card.channel ?? "");
    setTitle(card.title);
    setConcept(card.concept);
    setThumbnailIdea(card.thumbnailIdea);
    setFacebookRepurposePlan(card.facebookRepurposePlan ?? "");
    setScores({ ...card.scores });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const savedCards = isHydrated ? state.scorecards : [];

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Interactive Scoring Form */}
        <form
          onSubmit={handleSave}
          className="studio-card space-y-6 rounded-2xl p-6 lg:col-span-7"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-strong">
                {editingId ? "Edit Video Scorecard" : "Grade an Upcoming Video"}
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                Test your concept against the playbook before you hit record.
              </p>
            </div>
            {editingId ? (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 rounded-lg border border-subtle px-2.5 py-1 text-xs text-muted hover:text-strong"
              >
                <Plus className="h-3.5 w-3.5" />
                New draft
              </button>
            ) : null}
          </div>

          <div className="space-y-3.5">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-strong">
                  Working Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., I Survived 50 Hours Building X Without Spending $1"
                  className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-sm text-strong placeholder:text-faint focus:border-strong focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-strong">
                  Channel / Page{" "}
                  <span className="font-normal text-faint">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={channel}
                  onChange={(e) => setChannel(e.target.value)}
                  placeholder="e.g., Main YT + FB"
                  className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-sm text-strong placeholder:text-faint focus:border-strong focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-strong">
                  1-Sentence Concept / Stakes
                </label>
                <textarea
                  rows={2}
                  value={concept}
                  onChange={(e) => setConcept(e.target.value)}
                  placeholder="What makes a stranger care in 1 second?"
                  className="mt-1.5 w-full resize-none rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs leading-relaxed text-strong placeholder:text-faint focus:border-violet-500/60 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-strong">
                  Thumbnail Visual Frame
                </label>
                <textarea
                  rows={2}
                  value={thumbnailIdea}
                  onChange={(e) => setThumbnailIdea(e.target.value)}
                  placeholder="Describe the 1-second mobile image before shooting."
                  className="mt-1.5 w-full resize-none rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs leading-relaxed text-strong placeholder:text-faint focus:border-violet-500/60 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-strong">
                Facebook Page Crossover Plan{" "}
                <span className="font-normal text-faint">(Optional)</span>
              </label>
              <input
                type="text"
                value={facebookRepurposePlan}
                onChange={(e) => setFacebookRepurposePlan(e.target.value)}
                placeholder="e.g., 30s silent-hook Reel cut + 1 original before/after Page photo post"
                className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-strong placeholder:text-faint focus:border-violet-500/60 focus:outline-none"
              />
            </div>
          </div>

          {/* 6 Rubric Criteria */}
          <div className="space-y-4 border-t border-subtle pt-5">
            {SCORECARD_CRITERIA.map((criterion) => {
              const val = scores[criterion.key];
              return (
                <div
                  key={criterion.key}
                  className="rounded-xl border border-subtle bg-surface-muted/50 p-3.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-strong">
                        {criterion.label}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {criterion.description}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg border border-subtle bg-surface px-2 py-0.5 font-mono text-xs font-bold text-strong">
                      {val}/5
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-5 gap-1.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() =>
                          setScores((prev) => ({
                            ...prev,
                            [criterion.key]: n,
                          }))
                        }
                        className={`rounded-lg border py-1.5 font-mono text-xs font-semibold transition ${
                          val === n
                            ? n >= 4
                              ? "border-emerald-500/60 bg-emerald-500/20 text-emerald-300"
                              : n === 3
                                ? "border-amber-500/60 bg-amber-500/20 text-amber-300"
                                : "border-rose-500/60 bg-rose-500/20 text-rose-300"
                            : "border-subtle bg-surface text-muted hover:border-strong hover:text-strong"
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-2 text-[10px] text-faint">
                    <span className="truncate">1: {criterion.lowAnchor}</span>
                    <span className="hidden truncate text-right sm:inline">
                      5: {criterion.highAnchor}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {savedBanner ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                Saved to local scorecard history
              </span>
            ) : (
              <span className="text-xs text-faint">
                Saves locally in your browser &amp; JSON backup.
              </span>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#ff4d3d] px-4 py-2.5 text-xs font-bold text-white shadow-[0_4px_20px_rgba(255,77,61,0.3)] transition hover:opacity-95"
            >
              <Save className="h-3.5 w-3.5" />
              {editingId ? "Update Scorecard" : "Save Scorecard"}
            </button>
          </div>
        </form>

        {/* Right: Live Readiness Readout & Weak-Spot Diagnostics */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-subtle bg-surface p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-faint">
                  Live Readiness Grade
                </p>
                <p className="mt-1 font-mono text-3xl font-bold text-strong">
                  {totalScore}
                  <span className="text-base font-normal text-faint">/30</span>
                </p>
              </div>
              <span
                className={`rounded-2xl border px-4 py-2 font-mono text-xl font-bold ${gradeStyle(
                  grade
                )}`}
              >
                {grade}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {gradeVerdict(grade)}
            </p>

            {/* Visual Bar Breakdown */}
            <div className="mt-5 space-y-2.5 border-t border-subtle pt-4">
              {SCORECARD_CRITERIA.map((c) => {
                const v = scores[c.key];
                const bar =
                  v >= 4
                    ? "bg-emerald-500"
                    : v === 3
                      ? "bg-amber-400"
                      : "bg-rose-500";
                return (
                  <div key={c.key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-body">{c.shortLabel}</span>
                      <span className="font-mono text-faint">{v}/5</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-surface-muted">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${bar}`}
                        style={{ width: `${(v / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Weak-Spot Callouts */}
          <div className="rounded-2xl border border-subtle bg-surface p-5">
            <div className="flex items-center gap-2">
              {weakSpots.length === 0 ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-amber-400" />
              )}
              <h3 className="text-sm font-semibold text-strong">
                {weakSpots.length === 0
                  ? "No Weak Spots Flagged"
                  : `Weak-Spot Callouts (${weakSpots.length})`}
              </h3>
            </div>

            {weakSpots.length === 0 ? (
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Every core lever is 4/5 or higher. Lock the thumbnail mockup,
                capture dedicated thumbnail photos on set, and plan a clean
                vertical Facebook Reel cut.
              </p>
            ) : (
              <ul className="mt-3 space-y-2.5">
                {weakSpots.map((spot) => (
                  <li
                    key={spot.key}
                    className="rounded-xl border border-amber-500/25 bg-amber-500/[0.05] p-3 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-strong">
                        {spot.label} ({scores[spot.key]}/5)
                      </span>
                      <Link
                        href={`/lessons/${spot.relatedLessonSlug}`}
                        className="inline-flex items-center gap-0.5 font-semibold accent-viral-text hover:underline"
                      >
                        Review lesson
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                    <p className="mt-1 text-muted">
                      Target for 5/5: {spot.highAnchor}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Saved Scorecards History */}
      <section className="rounded-2xl border border-subtle bg-surface p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 text-violet-400" />
            <h3 className="text-base font-semibold text-strong">
              Saved Video Scorecards ({savedCards.length})
            </h3>
          </div>
          <span className="text-xs text-faint">
            Compare ideas side-by-side before filming
          </span>
        </div>

        {savedCards.length === 0 ? (
          <p className="mt-4 text-sm text-muted">
            No video ideas graded yet. Score your next upload above to build a
            pre-flight backlog.
          </p>
        ) : (
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {savedCards.map((card) => (
              <div
                key={card.id}
                className="flex flex-col justify-between rounded-xl border border-subtle bg-surface-muted/50 p-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      {card.channel ? (
                        <span className="mb-1 inline-block rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold accent-gold-bg">
                          {card.channel}
                        </span>
                      ) : null}
                      <h4 className="text-sm font-semibold text-strong">
                        {card.title}
                      </h4>
                    </div>
                    <span
                      className={`shrink-0 rounded-lg border px-2 py-0.5 font-mono text-xs font-bold ${gradeStyle(
                        card.grade
                      )}`}
                    >
                      {card.grade} · {card.totalScore}/30
                    </span>
                  </div>
                  {card.concept ? (
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {card.concept}
                    </p>
                  ) : null}
                  {card.thumbnailIdea ? (
                    <p className="mt-1.5 text-[11px] text-faint">
                      <strong className="text-body">Thumb:</strong>{" "}
                      {card.thumbnailIdea}
                    </p>
                  ) : null}
                  {card.facebookRepurposePlan ? (
                    <p className="mt-1 text-[11px] text-sky-300">
                      <strong>FB plan:</strong> {card.facebookRepurposePlan}
                    </p>
                  ) : null}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-subtle pt-2.5 text-[11px] text-faint">
                  <span>
                    {new Date(card.updatedAt).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => loadForEdit(card)}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-muted hover:bg-surface-hover hover:text-strong"
                    >
                      <Edit3 className="h-3 w-3" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteScorecard(card.id)}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-rose-300 hover:bg-rose-500/15"
                    >
                      <Trash2 className="h-3 w-3" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
