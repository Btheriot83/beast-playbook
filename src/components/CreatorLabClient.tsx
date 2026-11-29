"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ClipboardCheck, FlaskConical, Repeat } from "lucide-react";
import { PreFlightScorecard } from "./PreFlightScorecard";
import { RuleOf100Log } from "./RuleOf100Log";
import { Disclaimer } from "./Disclaimer";

type LabTab = "scorecard" | "rule-of-100";

export function CreatorLabClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab: LabTab =
    searchParams.get("tab") === "rule-of-100" ? "rule-of-100" : "scorecard";

  const selectTab = (tab: LabTab) => {
    router.replace(`/lab?tab=${tab}`, { scroll: false });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-300">
            <FlaskConical className="h-3.5 w-3.5" />
            Creator Lab
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-strong sm:text-4xl">
            Turn Playbook Principles Into Published Reps
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Score every video concept before you film it, then track your Rule
            of 100 iterations across YouTube and Facebook Public Pages—saved
            100% locally in your browser.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex shrink-0 rounded-xl border border-subtle bg-surface p-1">
          <button
            type="button"
            onClick={() => selectTab("scorecard")}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              activeTab === "scorecard"
                ? "bg-violet-500/20 text-violet-300"
                : "text-muted hover:text-strong"
            }`}
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            Pre-Flight Scorecard
          </button>
          <button
            type="button"
            onClick={() => selectTab("rule-of-100")}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              activeTab === "rule-of-100"
                ? "bg-emerald-500/20 text-emerald-300"
                : "text-muted hover:text-strong"
            }`}
          >
            <Repeat className="h-3.5 w-3.5" />
            Rule of 100 Log
          </button>
        </div>
      </div>

      <div className="mt-8">
        {activeTab === "scorecard" ? <PreFlightScorecard /> : <RuleOf100Log />}
      </div>

      <div className="mt-12">
        <Disclaimer compact />
      </div>
    </div>
  );
}
