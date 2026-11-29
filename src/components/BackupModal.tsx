"use client";

import React, { useRef, useState } from "react";
import {
  Check,
  Download,
  RotateCcw,
  Upload,
  X,
  AlertTriangle,
  Database,
} from "lucide-react";
import { useProgress } from "@/lib/progress";

export function BackupControls({
  onClose,
  compact = false,
}: {
  onClose?: () => void;
  compact?: boolean;
}) {
  const { exportJson, importJson, resetAll, stats, state } = useProgress();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExport = () => {
    const json = exportJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const today = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `beast-playbook-backup-${today}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage({ type: "ok", text: "Exported backup JSON to your downloads." });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = importJson(text);
      if (result.ok) {
        setMessage({
          type: "ok",
          text: "Backup imported and progress restored.",
        });
      } else {
        setMessage({
          type: "err",
          text: result.error ?? "Failed to import backup.",
        });
      }
    } catch {
      setMessage({ type: "err", text: "Could not read selected file." });
    } finally {
      e.target.value = "";
    }
  };

  const handleReset = () => {
    resetAll();
    setConfirmReset(false);
    setMessage({ type: "ok", text: "All local progress and lab data cleared." });
  };

  return (
    <div className={compact ? "space-y-4" : "space-y-5"}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-violet-400" />
            <h3 className="text-base font-semibold text-strong">
              Local Progress &amp; Backup
            </h3>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Saved 100% locally in this browser&apos;s storage — no account, no
            cloud tracking. Export JSON anytime to back up or move across
            devices.
          </p>
        </div>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close backup panel"
            className="rounded-lg p-1.5 text-muted transition hover:bg-surface-hover hover:text-strong"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        <div className="rounded-xl border border-subtle bg-surface-muted p-3">
          <p className="text-[11px] uppercase tracking-wider text-faint">
            Completed
          </p>
          <p className="mt-1 text-lg font-semibold text-strong">
            {stats.completedCount}/{stats.totalLessons}
          </p>
        </div>
        <div className="rounded-xl border border-subtle bg-surface-muted p-3">
          <p className="text-[11px] uppercase tracking-wider text-faint">
            Checklist
          </p>
          <p className="mt-1 text-lg font-semibold text-strong">
            {stats.checkedActions}/{stats.totalActions}
          </p>
        </div>
        <div className="rounded-xl border border-subtle bg-surface-muted p-3">
          <p className="text-[11px] uppercase tracking-wider text-faint">
            Scorecards
          </p>
          <p className="mt-1 text-lg font-semibold text-strong">
            {state.scorecards.length}
          </p>
        </div>
        <div className="rounded-xl border border-subtle bg-surface-muted p-3">
          <p className="text-[11px] uppercase tracking-wider text-faint">
            Rule of 100
          </p>
          <p className="mt-1 text-lg font-semibold text-strong">
            {state.iterationLog.length}/100
          </p>
        </div>
        <div className="rounded-xl border border-subtle bg-surface-muted p-3">
          <p className="text-[11px] uppercase tracking-wider text-faint">
            Fleet Pages
          </p>
          <p className="mt-1 text-lg font-semibold text-strong">
            {(state.fleetPages ?? []).length}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-2 rounded-xl bg-[#ff4d3d] px-3.5 py-2 text-xs font-bold text-white transition hover:opacity-95"
        >
          <Download className="h-3.5 w-3.5" />
          Export JSON backup
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-xl border border-subtle bg-surface-muted px-3.5 py-2 text-xs font-medium text-strong transition hover:border-strong hover:bg-surface-hover"
        >
          <Upload className="h-3.5 w-3.5" />
          Import JSON backup
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleFileChange}
          className="hidden"
        />

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset all
          </button>
        ) : (
          <div className="ml-auto flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/15 px-3 py-1.5 text-xs">
            <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
            <span className="text-rose-200">Clear all data?</span>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-md bg-rose-600 px-2 py-0.5 font-medium text-white hover:bg-rose-500"
            >
              Confirm
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="text-muted hover:text-strong"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {message ? (
        <div
          className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs ${
            message.type === "ok"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              : "border-rose-500/30 bg-rose-500/10 text-rose-300"
          }`}
        >
          {message.type === "ok" ? (
            <Check className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      ) : null}
    </div>
  );
}

export function BackupModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-strong bg-surface p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <BackupControls onClose={onClose} />
      </div>
    </div>
  );
}
