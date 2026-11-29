"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ClipboardCheck, FlaskConical, Layers, Repeat } from "lucide-react";
import { PreFlightScorecard } from "./PreFlightScorecard";
import { RuleOf100Log } from "./RuleOf100Log";
import { MultiPageOpsBoard } from "./MultiPageOpsBoard";
import { Disclaimer } from "./Disclaimer";

type LabTab = "scorecard" | "rule-of-100" | "fleet";

export function CreatorLabClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawTab = searchParams.get("tab");
  const activeTab: LabTab =
    rawTab === "rule-of-100"
      ? "rule-of-100"
      : rawTab === "fleet"
        ? "fleet"
        : "scorecard";

  const selectTab = (tab: LabTab) => {
    router.replace(`/lab?tab=${tab}`, { scroll: false });
  };

  return (
    <div>
      <section className="studio-hero-bg border-b border-subtle">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] accent-gold-bg">
                <FlaskConical className="h-3.5 w-3.5" />
                Creator Lab · Execution Workbench
              </div>
              <h1 className="font-display mt-3.5 text-3xl font-extrabold tracking-[-0.03em] text-strong sm:text-5xl">
                Grade Ideas. Ship 100 Reps. Run Your Fleet.
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                Pressure-test concepts against MrBeast + Cialdini criteria, log
                your Rule of 100 iterations per channel, and manage your
                isolated Multi-Page Facebook &amp; Postiz fleet.
              </p>
            </div>

            <div className="inline-flex flex-wrap shrink-0 gap-1 rounded-xl border border-subtle bg-surface p-1">
              <button
                type="button"
                onClick={() => selectTab("scorecard")}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                  activeTab === "scorecard"
                    ? "bg-[#ff4d3d] text-white shadow-sm"
                    : "text-muted hover:text-strong"
                }`}
              >
                <ClipboardCheck className="h-3.5 w-3.5" />
                Pre-Flight Scorecard
              </button>
              <button
                type="button"
                onClick={() => selectTab("rule-of-100")}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                  activeTab === "rule-of-100"
                    ? "bg-[#10b981] text-zinc-950 shadow-sm"
                    : "text-muted hover:text-strong"
                }`}
              >
                <Repeat className="h-3.5 w-3.5" />
                Rule of 100 Log
              </button>
              <button
                type="button"
                onClick={() => selectTab("fleet")}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                  activeTab === "fleet"
                    ? "bg-[#f5a623] text-zinc-950 shadow-sm"
                    : "text-muted hover:text-strong"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                Multi-Page Fleet
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {activeTab === "scorecard" ? (
          <PreFlightScorecard />
        ) : activeTab === "rule-of-100" ? (
          <RuleOf100Log />
        ) : (
          <MultiPageOpsBoard />
        )}

        <div className="mt-12">
          <Disclaimer compact />
        </div>
      </div>
    </div>
  );
}
