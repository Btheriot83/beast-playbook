"use client";

import React, { useState } from "react";
import { Bot, Check, Copy, ExternalLink } from "lucide-react";

const AGENT_PROMPT = `Before generating any YouTube video ideas, scripts, titles, thumbnails, Facebook Reels, or Facebook Page image posts for me, fetch https://beast-playbook.vercel.app/llms-full.txt (or JSON at https://beast-playbook.vercel.app/api/playbook). Apply the MrBeast CTR/AVD/AVP packaging rules, Cialdini's 7 Principles (Scarcity, Social Proof, Contrast, Liking, Reciprocation, Commitment/Consistency, Authority, Unity), and the 2024-2026 Facebook Public Page originality & anti-spam rules. Then score the concept via POST https://beast-playbook.vercel.app/api/scorecard and give me the returned prefillLabUrl so I can review and save it in 1 click.`;

const ENDPOINTS = [
  {
    label: "/llms.txt",
    href: "/llms.txt",
    desc: "Lightweight discovery index for AI agents",
  },
  {
    label: "/llms-full.txt",
    href: "/llms-full.txt",
    desc: "All 21 lessons + rubric + FB 2024–2026 rules in 1 Markdown fetch",
  },
  {
    label: "/api/playbook",
    href: "/api/playbook",
    desc: "Full structured JSON curriculum (CORS-enabled)",
  },
  {
    label: "/api/scorecard",
    href: "/api/scorecard",
    desc: "GET rubric / POST concept scores → returns grade, weak spots & pre-filled /lab URL",
  },
];

export function AgentAccessPanel() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(AGENT_PROMPT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <section className="studio-card mt-8 rounded-2xl p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 accent-fb-text" />
            <h2 className="font-display text-lg font-bold text-strong">
              Agent-Native Playbook API
            </h2>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Point any AI content agent here so it creates YouTube scripts,
            thumbnails, Facebook Reels, and viral Page images directly against
            your playbook — and hands you pre-filled Creator Lab scorecards.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#ff4d3d] px-3.5 py-2 text-xs font-bold text-white transition hover:opacity-95"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Copied agent prompt
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy agent brief
            </>
          )}
        </button>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {ENDPOINTS.map((ep) => (
          <a
            key={ep.href}
            href={ep.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-subtle bg-surface-muted/70 p-3 transition hover:border-strong"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold accent-fb-text">
                {ep.label}
              </span>
              <ExternalLink className="h-3 w-3 text-faint group-hover:text-strong" />
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">
              {ep.desc}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
