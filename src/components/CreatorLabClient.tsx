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
                Grade Ideas. Ship 100 Reps.
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                Pressure-test every video concept against MrBeast + Cialdini
                criteria before cameras roll, then track your Rule of 100
                iterations across YouTube and Facebook Public Pages.
              </p>
            </div>

            <div className="inline-flex shrink-0 rounded-xl border border-subtle bg-surface p-1">
              <button
                type="button"
                onClick={() => selectTab("scorecard")}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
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
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
                  activeTab === "rule-of-100"
                    ? "bg-[#10b981] text-zinc-950 shadow-sm"
                    : "text-muted hover:text-strong"
                }`}
              >
                <Repeat className="h-3.5 w-3.5" />
                Rule of 100 Log
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {activeTab === "scorecard" ? <PreFlightScorecard /> : <RuleOf100Log />}

        <div className="mt-12">
          <Disclaimer compact />
        </div>
      </div>
    </div>
  );
}
