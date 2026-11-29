"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Edit3,
  Plus,
  Repeat,
  Save,
  Trash2,
} from "lucide-react";
import type {
  ContentPlatform,
  IterationEntry,
  IterationLever,
} from "@/lib/types";
import { CONTENT_PLATFORMS, ITERATION_LEVERS } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";

function platformBadgeColor(platform?: ContentPlatform) {
  if (platform === "Facebook Reels / Video")
    return "bg-blue-500/15 text-sky-300";
  if (platform === "Facebook Page Image / Post")
    return "bg-indigo-500/15 text-sky-300";
  if (platform === "Cross-Posted (YT + FB)")
    return "bg-emerald-500/15 text-emerald-300";
  return "bg-violet-500/15 text-violet-300";
}

function cellColor(entry?: IterationEntry) {
  if (!entry)
    return "border-subtle bg-surface-muted text-faint hover:border-strong";
  if (entry.platform === "Cross-Posted (YT + FB)")
    return "border-emerald-500/50 bg-emerald-500/20 text-emerald-300";
  if (
    entry.platform === "Facebook Reels / Video" ||
    entry.platform === "Facebook Page Image / Post"
  )
    return "border-blue-500/50 bg-blue-500/20 text-sky-300";
  return "border-violet-500/50 bg-violet-500/20 text-violet-300";
}

export function RuleOf100Log() {
  const {
    state,
    addIterationEntry,
    updateIterationEntry,
    deleteIterationEntry,
    isHydrated,
  } = useProgress();

  const entries = useMemo(
    () => (isHydrated ? state.iterationLog : []),
    [isHydrated, state.iterationLog]
  );

  const entryByNumber = useMemo(() => {
    const map = new Map<number, IterationEntry>();
    for (const e of entries) {
      map.set(e.videoNumber, e);
    }
    return map;
  }, [entries]);

  const nextAvailableNumber = useMemo(() => {
    for (let i = 1; i <= 100; i++) {
      if (!entryByNumber.has(i)) return i;
    }
    return 100;
  }, [entryByNumber]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [videoNumber, setVideoNumber] = useState<number>(1);
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState<ContentPlatform>(
    "Cross-Posted (YT + FB)"
  );
  const [publishedDate, setPublishedDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [lever, setLever] = useState<IterationLever>("Packaging / CTR");
  const [oneImprovement, setOneImprovement] = useState("");
  const [ctr, setCtr] = useState("");
  const [avp, setAvp] = useState("");
  const [avd, setAvd] = useState("");
  const [views, setViews] = useState("");
  const [takeaway, setTakeaway] = useState("");
  const [platformFilter, setPlatformFilter] = useState<"all" | ContentPlatform>(
    "all"
  );
  const [savedToast, setSavedToast] = useState(false);

  const effectiveVideoNumber = editingId ? videoNumber : nextAvailableNumber;

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setPlatform("Cross-Posted (YT + FB)");
    setPublishedDate(new Date().toISOString().slice(0, 10));
    setLever("Packaging / CTR");
    setOneImprovement("");
    setCtr("");
    setAvp("");
    setAvd("");
    setViews("");
    setTakeaway("");
  };

  const loadEntry = (entry: IterationEntry) => {
    setEditingId(entry.id);
    setVideoNumber(entry.videoNumber);
    setTitle(entry.title);
    setPlatform(entry.platform ?? "YouTube");
    setPublishedDate(entry.publishedDate);
    setLever(entry.lever);
    setOneImprovement(entry.oneImprovement);
    setCtr(entry.ctr ?? "");
    setAvp(entry.avp ?? "");
    setAvd(entry.avd ?? "");
    setViews(entry.views ?? "");
    setTakeaway(entry.takeaway);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !oneImprovement.trim()) return;

    const num = Math.max(
      1,
      Math.min(100, Number(editingId ? videoNumber : effectiveVideoNumber) || 1)
    );

    const payload: IterationEntry = {
      id: editingId ?? `iter_${Date.now()}`,
      videoNumber: num,
      title: title.trim(),
      platform,
      publishedDate,
      lever,
      oneImprovement: oneImprovement.trim(),
      ctr: ctr.trim() || undefined,
      avp: avp.trim() || undefined,
      avd: avd.trim() || undefined,
      views: views.trim() || undefined,
      takeaway: takeaway.trim(),
      createdAt: new Date().toISOString(),
    };

    if (editingId) {
      updateIterationEntry(payload);
    } else {
      addIterationEntry(payload);
    }
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2400);
    resetForm();
  };

  const leverCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const e of entries) {
      counts[e.lever] = (counts[e.lever] ?? 0) + 1;
    }
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [entries]);

  const filteredEntries = useMemo(() => {
    return [...entries]
      .filter((e) => {
        if (platformFilter === "all") return true;
        return (e.platform ?? "YouTube") === platformFilter;
      })
      .sort((a, b) => b.videoNumber - a.videoNumber);
  }, [entries, platformFilter]);

  const pct = Math.min(100, entries.length);

  return (
    <div className="space-y-8">
      {/* 100-Rep Progress Grid */}
      <section className="rounded-2xl border border-subtle bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Repeat className="h-4 w-4 text-emerald-400" />
              <h2 className="text-lg font-semibold text-strong">
                Rule of 100 Progress Grid
              </h2>
            </div>
            <p className="mt-1 text-xs text-muted">
              Log 100 deliberate uploads (YouTube videos, Facebook Reels, or
              original FB Page image posts) with ONE concrete craft improvement
              per rep. Click any filled square to edit.
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-2xl font-bold text-strong">
              {entries.length}
              <span className="text-sm font-normal text-faint">/100</span>
            </p>
            <p className="text-[11px] text-faint">{pct}% of first 100 reps</p>
          </div>
        </div>

        {/* 10x10 Grid */}
        <div className="mt-5 grid grid-cols-10 gap-1.5 sm:gap-2">
          {Array.from({ length: 100 }, (_, i) => i + 1).map((num) => {
            const entry = entryByNumber.get(num);
            return (
              <button
                key={num}
                type="button"
                onClick={() => {
                  if (entry) {
                    loadEntry(entry);
                  } else {
                    setEditingId(null);
                    setVideoNumber(num);
                  }
                }}
                title={
                  entry
                    ? `#${num}: ${entry.title} (${entry.lever})`
                    : `Slot #${num} — click to log`
                }
                className={`flex h-7 items-center justify-center rounded-md border font-mono text-[10px] font-semibold transition sm:h-8 sm:text-xs ${cellColor(
                  entry
                )}`}
              >
                {num}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] text-faint">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-violet-500/50 bg-violet-500/25" />
            YouTube
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-emerald-500/50 bg-emerald-500/25" />
            Cross-Posted (YT + FB)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-blue-500/50 bg-blue-500/25" />
            Facebook Page (Reels / Image)
          </span>
        </div>
      </section>

      {/* Form + Lever Breakdown */}
      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-subtle bg-surface p-5 sm:p-6 lg:col-span-8"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-strong">
              {editingId
                ? `Edit Upload #${videoNumber}`
                : `Log Upload #${effectiveVideoNumber}`}
            </h3>
            {editingId ? (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 rounded-lg border border-subtle px-2.5 py-1 text-xs text-muted hover:text-strong"
              >
                <Plus className="h-3.5 w-3.5" />
                New entry
              </button>
            ) : null}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-strong">
                Rep # (1–100)
              </label>
              <input
                type="number"
                min={1}
                max={100}
                value={editingId ? videoNumber : effectiveVideoNumber}
                onChange={(e) => {
                  setVideoNumber(Number(e.target.value));
                  if (!editingId) setEditingId(null);
                }}
                readOnly={!editingId}
                className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 font-mono text-sm text-strong focus:border-violet-500/60 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-strong">
                Platform
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value as ContentPlatform)}
                className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-strong focus:border-violet-500/60 focus:outline-none"
              >
                {CONTENT_PLATFORMS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-strong">
                Publish Date
              </label>
              <input
                type="date"
                value={publishedDate}
                onChange={(e) => setPublishedDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-strong focus:border-violet-500/60 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-strong">
                Video / Post Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What did you publish?"
                className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-sm text-strong placeholder:text-faint focus:border-violet-500/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-strong">
                Single Craft Lever Tested
              </label>
              <select
                value={lever}
                onChange={(e) => setLever(e.target.value as IterationLever)}
                className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-strong focus:border-violet-500/60 focus:outline-none"
              >
                {ITERATION_LEVERS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-strong">
              The ONE Concrete Improvement on This Rep *
            </label>
            <input
              type="text"
              required
              value={oneImprovement}
              onChange={(e) => setOneImprovement(e.target.value)}
              placeholder="e.g., Cut 15s greeting and visually matched the thumbnail in Frame 1"
              className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-sm text-strong placeholder:text-faint focus:border-violet-500/60 focus:outline-none"
            />
          </div>

          {/* Optional Real Analytics */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div>
              <label className="block text-[11px] text-muted">CTR %</label>
              <input
                type="text"
                value={ctr}
                onChange={(e) => setCtr(e.target.value)}
                placeholder="e.g. 6.4%"
                className="mt-1 w-full rounded-lg border border-subtle bg-surface-muted px-2.5 py-1.5 font-mono text-xs text-strong placeholder:text-faint focus:border-violet-500/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-muted">AVP %</label>
              <input
                type="text"
                value={avp}
                onChange={(e) => setAvp(e.target.value)}
                placeholder="e.g. 52%"
                className="mt-1 w-full rounded-lg border border-subtle bg-surface-muted px-2.5 py-1.5 font-mono text-xs text-strong placeholder:text-faint focus:border-violet-500/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-muted">AVD</label>
              <input
                type="text"
                value={avd}
                onChange={(e) => setAvd(e.target.value)}
                placeholder="e.g. 4:18"
                className="mt-1 w-full rounded-lg border border-subtle bg-surface-muted px-2.5 py-1.5 font-mono text-xs text-strong placeholder:text-faint focus:border-violet-500/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-muted">
                Views / Shares
              </label>
              <input
                type="text"
                value={views}
                onChange={(e) => setViews(e.target.value)}
                placeholder="e.g. 12.4k"
                className="mt-1 w-full rounded-lg border border-subtle bg-surface-muted px-2.5 py-1.5 font-mono text-xs text-strong placeholder:text-faint focus:border-violet-500/60 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-strong">
              Post-Mortem Takeaway (What actually moved the retention graph or
              shares?)
            </label>
            <textarea
              rows={2}
              value={takeaway}
              onChange={(e) => setTakeaway(e.target.value)}
              placeholder="Note the first retention drop, thumbnail test winner, or share trigger for the next rep…"
              className="mt-1.5 w-full resize-none rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs leading-relaxed text-strong placeholder:text-faint focus:border-violet-500/60 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {savedToast ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                Rep logged to Rule of 100
              </span>
            ) : (
              <span className="text-xs text-faint">
                Stored locally &amp; included in JSON exports.
              </span>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
            >
              <Save className="h-3.5 w-3.5" />
              {editingId ? "Update Rep" : "Log Rep"}
            </button>
          </div>
        </form>

        {/* Right: Lever Distribution */}
        <div className="rounded-2xl border border-subtle bg-surface p-5 lg:col-span-4">
          <h3 className="text-sm font-semibold text-strong">
            Craft Levers Practiced
          </h3>
          <p className="mt-1 text-xs text-muted">
            See which muscles you&apos;ve actually trained across your uploads.
          </p>

          {leverCounts.length === 0 ? (
            <p className="mt-5 text-xs text-faint">
              Log your first upload to start tracking lever distribution.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {leverCounts.map(([name, count]) => (
                <div key={name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-body">{name}</span>
                    <span className="font-mono text-faint">{count}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-surface-muted">
                    <div
                      className="h-full rounded-full bg-violet-500"
                      style={{
                        width: `${Math.round((count / entries.length) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Iteration Changelog */}
      <section className="rounded-2xl border border-subtle bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-strong">
            Iteration Changelog ({filteredEntries.length})
          </h3>
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-subtle bg-surface-muted p-1">
            <button
              type="button"
              onClick={() => setPlatformFilter("all")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-medium ${
                platformFilter === "all"
                  ? "bg-surface text-strong"
                  : "text-muted hover:text-strong"
              }`}
            >
              All
            </button>
            {CONTENT_PLATFORMS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlatformFilter(p)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-medium ${
                  platformFilter === p
                    ? "bg-surface text-strong"
                    : "text-muted hover:text-strong"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {filteredEntries.length === 0 ? (
          <p className="mt-4 text-sm text-muted">
            No logged iterations yet. Publish Video #1 (or your next Facebook
            Reel / Page image), write the one thing you improved, and log it
            above.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {filteredEntries.map((entry) => (
              <div
                key={entry.id}
                className="rounded-xl border border-subtle bg-surface-muted/50 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-subtle bg-surface px-2 py-0.5 font-mono text-xs font-bold text-strong">
                      #{String(entry.videoNumber).padStart(2, "0")}
                    </span>
                    <h4 className="text-sm font-semibold text-strong">
                      {entry.title}
                    </h4>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${platformBadgeColor(
                        entry.platform
                      )}`}
                    >
                      {entry.platform ?? "YouTube"}
                    </span>
                    <span className="rounded-full border border-subtle bg-surface px-2 py-0.5 text-[10px] font-medium text-muted">
                      {entry.lever}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-faint">
                    <span className="font-mono">{entry.publishedDate}</span>
                    <button
                      type="button"
                      onClick={() => loadEntry(entry)}
                      className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-muted hover:bg-surface-hover hover:text-strong"
                    >
                      <Edit3 className="h-3 w-3" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteIterationEntry(entry.id)}
                      className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-rose-300 hover:bg-rose-500/15"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                <p className="mt-2 text-xs text-body">
                  <strong className="text-strong">One upgrade:</strong>{" "}
                  {entry.oneImprovement}
                </p>

                {entry.takeaway ? (
                  <p className="mt-1 text-xs text-muted">
                    <strong className="text-body">Post-mortem:</strong>{" "}
                    {entry.takeaway}
                  </p>
                ) : null}

                {entry.ctr || entry.avp || entry.avd || entry.views ? (
                  <div className="mt-2.5 flex flex-wrap gap-3 font-mono text-[11px] text-faint">
                    {entry.ctr ? <span>CTR {entry.ctr}</span> : null}
                    {entry.avp ? <span>AVP {entry.avp}</span> : null}
                    {entry.avd ? <span>AVD {entry.avd}</span> : null}
                    {entry.views ? <span>Views {entry.views}</span> : null}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
