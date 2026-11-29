"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  Check,
  Edit3,
  Layers,
  Plus,
  Save,
  Sparkles,
  Trash2,
} from "lucide-react";
import type {
  FleetMetaStatus,
  FleetMoneyPath,
  FleetPage,
  FleetReadinessChecks,
} from "@/lib/types";
import { useProgress } from "@/lib/progress";

const MONEY_PATHS: FleetMoneyPath[] = [
  "Meta Content Monetization",
  "Owned Product / First-Comment Funnel",
  "Long-Form Video Funnel",
];

const META_STATUSES: FleetMetaStatus[] = [
  "Not Checked",
  "Working Toward Eligibility",
  "Invited / Active",
  "Policy Flag",
];

const READINESS_ITEMS: { key: keyof FleetReadinessChecks; label: string }[] = [
  { key: "igLinked1to1", label: "1:1 IG Link Verified" },
  { key: "styleGuideLocked", label: "1-Page Style Guide Locked" },
  { key: "autoCrossPostOff", label: "Blanket Auto-Cross-Post OFF" },
  { key: "postizDraftOnly", label: "Postiz Draft-Only Lock" },
  { key: "aiLabelAndHumanComments", label: "AI Label + Human Comments Rule" },
];

const STARTER_EXAMPLES: Array<{
  name: string;
  niche: string;
  igHandle: string;
  moneyPath: FleetMoneyPath;
}> = [
  {
    name: "Tried for Love",
    niche: "Relationship dilemmas & human-interest stories",
    igHandle: "@triedforlove",
    moneyPath: "Meta Content Monetization",
  },
  {
    name: "Oddly True",
    niche: "Verified strange history & visual facts",
    igHandle: "@oddlytrue",
    moneyPath: "Meta Content Monetization",
  },
  {
    name: "Daily Dubs",
    niche: "Everyday small wins & uplifting moments",
    igHandle: "@dailydubs",
    moneyPath: "Meta Content Monetization",
  },
  {
    name: "The Cozy Setup",
    niche: "Desk setups, home organization & visual before/afters",
    igHandle: "@thecozysetup",
    moneyPath: "Owned Product / First-Comment Funnel",
  },
  {
    name: "Stories for Grandkids",
    niche: "Nostalgic family wisdom & wholesome storytelling",
    igHandle: "@storiesforgrandkids",
    moneyPath: "Long-Form Video Funnel",
  },
];

function statusPillStyle(status: FleetMetaStatus) {
  if (status === "Invited / Active") return "accent-money-bg border";
  if (status === "Working Toward Eligibility") return "accent-fb-bg border";
  if (status === "Policy Flag") return "accent-viral-bg border";
  return "border border-subtle bg-surface-muted text-muted";
}

function bufferStyle(days: number) {
  if (days >= 7) return "accent-money-text";
  if (days >= 3) return "accent-gold-text";
  return "accent-viral-text";
}

export function MultiPageOpsBoard() {
  const { state, saveFleetPage, deleteFleetPage, isHydrated } = useProgress();
  const pages = isHydrated ? (state.fleetPages ?? []) : [];

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [niche, setNiche] = useState("");
  const [igHandle, setIgHandle] = useState("");
  const [moneyPath, setMoneyPath] = useState<FleetMoneyPath>(
    "Meta Content Monetization"
  );
  const [metaStatus, setMetaStatus] = useState<FleetMetaStatus>("Not Checked");
  const [bufferDays, setBufferDays] = useState<number>(0);

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setNiche("");
    setIgHandle("");
    setMoneyPath("Meta Content Monetization");
    setMetaStatus("Not Checked");
    setBufferDays(0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const now = new Date().toISOString();
    const existing = editingId
      ? pages.find((p) => p.id === editingId)
      : undefined;

    const payload: FleetPage = {
      id: editingId ?? `page_${Date.now()}`,
      name: name.trim(),
      niche: niche.trim(),
      igHandle: igHandle.trim(),
      moneyPath,
      metaStatus,
      bufferDays: Math.max(0, Math.min(30, Number(bufferDays) || 0)),
      checks: existing?.checks ?? {
        igLinked1to1: false,
        styleGuideLocked: false,
        autoCrossPostOff: false,
        postizDraftOnly: false,
        aiLabelAndHumanComments: false,
      },
      fourBucket: existing?.fourBucket ?? {
        highViewsPaying: 0,
        highViewsNotPaying: 0,
        lowViewsPaying: 0,
        lowViewsNotPaying: 0,
        weeklyNote: "",
      },
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };

    saveFleetPage(payload);
    resetForm();
  };

  const loadForEdit = (page: FleetPage) => {
    setEditingId(page.id);
    setName(page.name);
    setNiche(page.niche);
    setIgHandle(page.igHandle);
    setMoneyPath(page.moneyPath);
    setMetaStatus(page.metaStatus);
    setBufferDays(page.bufferDays);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleCheck = (page: FleetPage, key: keyof FleetReadinessChecks) => {
    saveFleetPage({
      ...page,
      checks: {
        ...page.checks,
        [key]: !page.checks[key],
      },
      updatedAt: new Date().toISOString(),
    });
  };

  const adjustBucket = (
    page: FleetPage,
    key:
      | "highViewsPaying"
      | "highViewsNotPaying"
      | "lowViewsPaying"
      | "lowViewsNotPaying",
    delta: number
  ) => {
    saveFleetPage({
      ...page,
      fourBucket: {
        ...page.fourBucket,
        [key]: Math.max(0, (page.fourBucket[key] ?? 0) + delta),
      },
      updatedAt: new Date().toISOString(),
    });
  };

  const updateWeeklyNote = (page: FleetPage, weeklyNote: string) => {
    saveFleetPage({
      ...page,
      fourBucket: {
        ...page.fourBucket,
        weeklyNote,
      },
      updatedAt: new Date().toISOString(),
    });
  };

  const updateBuffer = (page: FleetPage, days: number) => {
    saveFleetPage({
      ...page,
      bufferDays: Math.max(0, Math.min(30, days)),
      updatedAt: new Date().toISOString(),
    });
  };

  const loadStarterTemplate = () => {
    const now = new Date().toISOString();
    STARTER_EXAMPLES.forEach((ex, idx) => {
      saveFleetPage({
        id: `page_starter_${Date.now()}_${idx}`,
        name: ex.name,
        niche: ex.niche,
        igHandle: ex.igHandle,
        moneyPath: ex.moneyPath,
        metaStatus: "Not Checked",
        bufferDays: 0,
        checks: {
          igLinked1to1: false,
          styleGuideLocked: false,
          autoCrossPostOff: false,
          postizDraftOnly: true,
          aiLabelAndHumanComments: true,
        },
        fourBucket: {
          highViewsPaying: 0,
          highViewsNotPaying: 0,
          lowViewsPaying: 0,
          lowViewsNotPaying: 0,
          weeklyNote: "",
        },
        createdAt: now,
        updatedAt: now,
      });
    });
  };

  const lowBufferCount = pages.filter((p) => p.bufferDays < 3).length;
  const readyPagesCount = pages.filter((p) =>
    READINESS_ITEMS.every((item) => p.checks[item.key])
  ).length;

  return (
    <div className="space-y-8">
      {/* Fleet Summary + Add/Edit Form */}
      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="studio-card space-y-4 rounded-2xl p-6 lg:col-span-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-strong">
                {editingId
                  ? `Edit Page: ${name || "Untitled"}`
                  : "Add Facebook Page to Fleet"}
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                Pilot 1 Page first, then isolate each niche Page with its own
                paired IG Business account, style guide, and money path.
              </p>
            </div>
            {editingId ? (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 rounded-lg border border-subtle px-2.5 py-1 text-xs text-muted hover:text-strong"
              >
                <Plus className="h-3.5 w-3.5" />
                New Page
              </button>
            ) : null}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-strong">
                Facebook Page Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Tried for Love, Oddly True, The Cozy Setup"
                className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-sm text-strong placeholder:text-faint focus:border-strong focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-strong">
                Paired IG Business Handle (1:1)
              </label>
              <input
                type="text"
                value={igHandle}
                onChange={(e) => setIgHandle(e.target.value)}
                placeholder="e.g. @oddlytrue"
                className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 font-mono text-xs text-strong placeholder:text-faint focus:border-strong focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-strong">
              Niche / Core Audience Promise
            </label>
            <input
              type="text"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              placeholder="e.g. Verified strange history & visual contrasts for curious scrollers"
              className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-strong placeholder:text-faint focus:border-strong focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-strong">
                Chosen Money Path (1 per Page)
              </label>
              <select
                value={moneyPath}
                onChange={(e) => setMoneyPath(e.target.value as FleetMoneyPath)}
                className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-strong focus:border-strong focus:outline-none"
              >
                {MONEY_PATHS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-strong">
                Meta Business Suite Status
              </label>
              <select
                value={metaStatus}
                onChange={(e) =>
                  setMetaStatus(e.target.value as FleetMetaStatus)
                }
                className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs text-strong focus:border-strong focus:outline-none"
              >
                {META_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-strong">
                Approved Buffer (Days)
              </label>
              <input
                type="number"
                min={0}
                max={30}
                value={bufferDays}
                onChange={(e) => setBufferDays(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-subtle bg-surface-muted px-3 py-2 font-mono text-xs text-strong focus:border-strong focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs text-faint">
              Saved locally in browser &amp; included in JSON backup exports.
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#f5a623] px-4 py-2.5 text-xs font-bold text-zinc-950 transition hover:opacity-95"
            >
              <Save className="h-3.5 w-3.5" />
              {editingId ? "Update Page" : "Add Page to Fleet"}
            </button>
          </div>
        </form>

        {/* Fleet Health Sidebar */}
        <div className="studio-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-4">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 accent-gold-text" />
              <h3 className="font-display text-base font-bold text-strong">
                Fleet Telemetry
              </h3>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-subtle bg-surface-muted/70 p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-faint">
                  Pages
                </p>
                <p className="font-display mt-1 text-2xl font-extrabold text-strong">
                  {pages.length}
                </p>
              </div>
              <div className="rounded-xl border border-subtle bg-surface-muted/70 p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-faint">
                  5/5 Ready
                </p>
                <p className="font-display mt-1 text-2xl font-extrabold accent-money-text">
                  {readyPagesCount}
                </p>
              </div>
            </div>

            {lowBufferCount > 0 ? (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/[0.06] p-3 text-xs text-rose-300">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  <strong>{lowBufferCount}</strong>{" "}
                  {lowBufferCount === 1 ? "Page has" : "Pages have"} &lt;3 days
                  of approved buffer. Target ≥7 days.
                </span>
              </div>
            ) : (
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Target ≥7 days of approved Postiz drafts per Page (alert if
                under 3 days / 6 posts).
              </p>
            )}
          </div>

          <div className="mt-5 border-t border-subtle pt-4">
            <p className="text-[11px] text-faint">
              Want to test the board with 5 example niche Pages (Tried for Love,
              Oddly True, Daily Dubs, The Cozy Setup, Stories for Grandkids)?
            </p>
            <button
              type="button"
              onClick={loadStarterTemplate}
              className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs font-semibold text-strong transition hover:border-strong"
            >
              <Sparkles className="h-3.5 w-3.5 accent-gold-text" />
              Load 5 Starter Niche Templates
            </button>
          </div>
        </div>
      </div>

      {/* Page Cards Grid */}
      {pages.length === 0 ? (
        <div className="studio-card rounded-2xl p-10 text-center">
          <p className="font-display text-lg font-bold text-strong">
            No Facebook Pages tracked yet
          </p>
          <p className="mt-1.5 max-w-md mx-auto text-xs leading-relaxed text-muted">
            Add your pilot Page above (or load the 5 starter niche templates to
            preview the board) to track 1:1 IG Business linking, buffer health,
            compliance checks, and weekly Four-Bucket reads.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {pages.map((page) => {
            const passedChecks = READINESS_ITEMS.filter(
              (item) => page.checks[item.key]
            ).length;

            return (
              <div
                key={page.id}
                className="studio-card flex flex-col justify-between rounded-2xl p-5 sm:p-6"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-bold text-strong">
                          {page.name}
                        </h3>
                        {page.igHandle ? (
                          <span className="font-mono text-[11px] accent-fb-text">
                            {page.igHandle}
                          </span>
                        ) : null}
                      </div>
                      {page.niche ? (
                        <p className="mt-0.5 text-xs text-muted">{page.niche}</p>
                      ) : null}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => loadForEdit(page)}
                        aria-label={`Edit ${page.name}`}
                        className="rounded-lg p-1.5 text-muted transition hover:bg-surface-hover hover:text-strong"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteFleetPage(page.id)}
                        aria-label={`Delete ${page.name}`}
                        className="rounded-lg p-1.5 text-rose-300 transition hover:bg-rose-500/15"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Money Path + Meta Status + Buffer */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-2 text-[11px]">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-semibold ${statusPillStyle(
                        page.metaStatus
                      )}`}
                    >
                      {page.metaStatus}
                    </span>
                    <span className="rounded-full border border-subtle bg-surface-muted px-2.5 py-0.5 text-body">
                      {page.moneyPath}
                    </span>
                  </div>

                  {/* Buffer Controls */}
                  <div className="mt-4 flex items-center justify-between rounded-xl border border-subtle bg-surface-muted/60 px-3.5 py-2.5 text-xs">
                    <div>
                      <span className="text-muted">Approved Buffer: </span>
                      <span
                        className={`font-mono font-bold ${bufferStyle(
                          page.bufferDays
                        )}`}
                      >
                        {page.bufferDays}d
                      </span>
                      <span className="ml-1.5 text-[10px] text-faint">
                        (target ≥7d)
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => updateBuffer(page, page.bufferDays - 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-md border border-subtle bg-surface font-mono text-xs text-strong hover:border-strong"
                      >
                        -
                      </button>
                      <button
                        type="button"
                        onClick={() => updateBuffer(page, page.bufferDays + 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-md border border-subtle bg-surface font-mono text-xs text-strong hover:border-strong"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* 5 Binary Readiness Checks */}
                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between text-[11px]">
                      <span className="font-mono font-bold uppercase tracking-wider text-faint">
                        Isolation &amp; Compliance Checks
                      </span>
                      <span className="font-mono font-semibold text-strong">
                        {passedChecks}/5
                      </span>
                    </div>
                    <div className="grid gap-1.5 sm:grid-cols-2">
                      {READINESS_ITEMS.map((item) => {
                        const checked = page.checks[item.key];
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => toggleCheck(page, item.key)}
                            className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-medium transition ${
                              checked
                                ? "border-emerald-500/40 bg-emerald-500/10 text-strong"
                                : "border-subtle bg-surface-muted/50 text-muted hover:border-strong"
                            }`}
                          >
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                checked
                                  ? "border-emerald-500 bg-emerald-500 text-zinc-950"
                                  : "border-strong bg-surface"
                              }`}
                            >
                              {checked ? (
                                <Check className="h-3 w-3 stroke-[3]" />
                              ) : null}
                            </span>
                            <span className="truncate">{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quick Weekly Four-Bucket Logger */}
                  <div className="mt-4 border-t border-subtle pt-4">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-faint">
                      Weekly Four-Bucket Tally (vs. 30d Median)
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {(
                        [
                          {
                            key: "highViewsPaying",
                            label: "High Views · Paying",
                            color: "accent-money-text",
                          },
                          {
                            key: "highViewsNotPaying",
                            label: "High Views · Not Paying",
                            color: "accent-gold-text",
                          },
                          {
                            key: "lowViewsPaying",
                            label: "Low Views · Paying",
                            color: "accent-fb-text",
                          },
                          {
                            key: "lowViewsNotPaying",
                            label: "Low Views · Not Paying",
                            color: "accent-viral-text",
                          },
                        ] as const
                      ).map((bucket) => (
                        <div
                          key={bucket.key}
                          className="flex items-center justify-between rounded-lg border border-subtle bg-surface-muted/50 px-2.5 py-1.5 text-[11px]"
                        >
                          <span className={`truncate font-medium ${bucket.color}`}>
                            {bucket.label}
                          </span>
                          <div className="ml-1.5 flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              onClick={() => adjustBucket(page, bucket.key, -1)}
                              className="flex h-5 w-5 items-center justify-center rounded border border-subtle bg-surface font-mono text-[10px] text-muted hover:text-strong"
                            >
                              -
                            </button>
                            <span className="w-4 text-center font-mono text-xs font-bold text-strong">
                              {page.fourBucket[bucket.key]}
                            </span>
                            <button
                              type="button"
                              onClick={() => adjustBucket(page, bucket.key, 1)}
                              className="flex h-5 w-5 items-center justify-center rounded border border-subtle bg-surface font-mono text-[10px] text-muted hover:text-strong"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <input
                      type="text"
                      value={page.fourBucket.weeklyNote}
                      onChange={(e) => updateWeeklyNote(page, e.target.value)}
                      placeholder="Weekly note: winning opening to scale, CTA fix, or format retired…"
                      className="mt-2.5 w-full rounded-lg border border-subtle bg-surface-muted px-2.5 py-1.5 text-xs text-strong placeholder:text-faint focus:border-strong focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
