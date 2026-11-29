"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  GitBranch,
  Image as ImageIcon,
  Layers,
  MessageSquare,
  Scale,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  ThumbsUp,
  Video,
  XCircle,
} from "lucide-react";
import type { Lesson } from "@/lib/types";
import { useProgress } from "@/lib/progress";
import { LessonCard } from "./LessonCard";
import { Disclaimer } from "./Disclaimer";

const CROSSOVER_CARDS = [
  {
    lever: "Core Viral Physics",
    badge: "Same Core",
    same: true,
    yt: "Specific extreme premise, Cialdini Contrast + Scarcity, honest payoff.",
    fb: "Exact same physics — strong YouTube concepts cut directly into Reels & native Page posts.",
  },
  {
    lever: "Opening Hook",
    badge: "Adapt Format",
    same: false,
    yt: "First 5–15 seconds visually & verbally confirm the title/thumbnail click.",
    fb: "First 2–3 seconds must land with SOUND OFF (silent autoplay + ≤8 words on screen).",
  },
  {
    lever: "Packaging / Scroll Stop",
    badge: "Same Core",
    same: true,
    yt: "16:9 Thumbnail + Title parsed in <1 second at mobile feed size.",
    fb: "Opening 9:16 Reel frame + standalone 4:5 original Page photos parsed in <1 second.",
  },
  {
    lever: "Distribution Signal",
    badge: "Adapt Format",
    same: false,
    yt: "CTR × AVD / AVP drives Home & Suggested expansion.",
    fb: "Watch time + organic shares + saves + genuine comments drive Meta AI unconnected reach.",
  },
  {
    lever: "Monetization (2024–2026)",
    badge: "Adapt Format",
    same: false,
    yt: "AdSense RPM + integrated brand deals + owned products.",
    fb: "Unified Facebook Content Monetization (Reels, longer video, photos & text) + first-comment funnels.",
  },
  {
    lever: "Originality & Trust",
    badge: "Same Core",
    same: true,
    yt: "Honest delivery builds returning CTR; clickbait taxes every future upload.",
    fb: "2025–2026 Meta enforcement strips reach & payouts from unoriginal reposts, watermarks & spam.",
  },
];

const BATCH_PIPELINE_STEPS = [
  { step: "01", label: "Research", detail: "Competitor Pages & ≥5× median outliers", gate: false },
  { step: "02", label: "Extract", detail: "Chief of Staff kills <7/10 topics", gate: false },
  { step: "03", label: "20×3 Drafts", detail: "400–900 token Writer packet, 3 angles", gate: false },
  { step: "04", label: "Critic ≥8/10", detail: "Independent model + 54-pattern Avoid-Slop", gate: false },
  { step: "G1", label: "Gate 1: Script", detail: "Human approves words & test variable before render", gate: true },
  { step: "05", label: "Build Assets", detail: "Deterministic PIL/Sharp/FFmpeg (0 tokens)", gate: false },
  { step: "06", label: "Postiz Draft", detail: "Upload-first CDN → type: \"draft\" only", gate: false },
  { step: "G2", label: "Gate 2: Final", detail: "Human 9-post grid + anti-robotic tone check", gate: true },
  { step: "07", label: "Schedule", detail: "1–2/day/Page, ±60–90m jitter, ISO UTC", gate: false },
  { step: "08", label: "4-Bucket Read", detail: "Weekly Postiz + native read vs 30d median", gate: false },
];

const KEEP_VS_REJECT_ROWS = [
  {
    area: "Opening & Hook Testing",
    keep: "Lock proven body; test 5 structurally different sound-off openings on paired IG Business Trial Reels (MANUAL graduation, ≤5/day), read at 48h, upload winner natively to FB.",
    reject: "Mirroring, cropping, or 1.1×-speed cloning one video 5× onto Facebook Pages (triggers Meta 2025–2026 LOC / duplicate strikes).",
  },
  {
    area: "Multi-Page Fleet Scaling",
    keep: "Pilot 1 Page first; isolate every Page in its own workspace (style-guide.md, 40-post dedup log, draft/ → approved/ folders) and 1:1 IG Business link with auto-cross-post OFF.",
    reject: "Posting identical copy or media across multiple owned Facebook Pages or cramming 5 Pages into one 30k-token mega-prompt.",
  },
  {
    area: "Source Material & Assets",
    keep: "Mine neighboring-niche mechanisms (≥5× median), create original scripts/visuals + hybrid rights-cleared library, and upload-first to Postiz CDN.",
    reject: "Ripping others' YouTube Shorts to stitch CTAs, 3D-hook clip splicing onto posted videos, uncredited Pinterest scraping, or hotlinking social CDN URLs.",
  },
  {
    area: "Publishing & Accounts",
    keep: "Postiz Cloud OAuth MCP / REST, type: \"draft\" hard agent boundary, first-comment links (~15m delay), Facebook AI label ON, and real human comment/DM replies.",
    reject: "iPhone/WebDriverAgent device farms, bought starter followers, proxy geo-spoofing, fake-person AI testimonials, or spammy auto-comment Plugs.",
  },
];

const FOUR_BUCKET_QUADRANTS = [
  {
    title: "High Views + Paying",
    tag: "SCALE",
    style: "border-emerald-500/35 bg-emerald-500/[0.06]",
    badgeClass: "accent-money-bg border",
    action: "Produce 3 structural variations this week (new story, character, or scenario keeping the winning mechanism — never raw clones).",
  },
  {
    title: "High Views + Not Paying",
    tag: "FIX FUNNEL",
    style: "border-amber-500/35 bg-amber-500/[0.06]",
    badgeClass: "accent-gold-bg border",
    action: "Keep the winning hook and body. Fix the CTA, first-comment link, owned offer, or verify Meta Business Suite Monetization eligibility.",
  },
  {
    title: "Low Views + Paying",
    tag: "FIX OPENING",
    style: "border-blue-500/35 bg-blue-500/[0.06]",
    badgeClass: "accent-fb-bg border",
    action: "Keep the proven angle and offer. Test 3 new structurally different sound-off openings via IG Trial Reels before re-uploading natively.",
  },
  {
    title: "Low Views + Not Paying",
    tag: "RETIRE",
    style: "border-rose-500/35 bg-rose-500/[0.06]",
    badgeClass: "accent-viral-bg border",
    action: "Retire the format cleanly and record why it missed in failure-log.md so agents stop re-pitching the same dead angle.",
  },
];

export function FacebookHub({
  facebookLessons,
  postizLessons,
}: {
  facebookLessons: Lesson[];
  postizLessons: Lesson[];
}) {
  const { stats, isHydrated } = useProgress();
  const fbStats = isHydrated
    ? stats.byStage.facebook
    : { total: facebookLessons.length, completed: 0, mastered: 0, percent: 0 };
  const postizStats = isHydrated
    ? stats.byStage.postiz
    : { total: postizLessons.length, completed: 0, mastered: 0, percent: 0 };

  const combinedTotal = fbStats.total + postizStats.total;
  const combinedDone = fbStats.completed + postizStats.completed;
  const combinedMastered = fbStats.mastered + postizStats.mastered;
  const combinedPct =
    combinedTotal > 0 ? Math.round((combinedDone / combinedTotal) * 100) : 0;

  return (
    <div>
      {/* Studio Hero */}
      <section className="studio-hero-bg border-b border-subtle">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] accent-fb-bg">
                <span>Modules 05 &amp; 06</span>
                <span className="opacity-50">·</span>
                <span>Multi-Page Facebook &amp; Postiz OS</span>
              </div>
              <h1 className="font-display mt-4 text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-strong sm:text-5xl">
                Facebook Public Pages, Viral Images &amp; Postiz Fleet Ops.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted">
                <strong className="text-strong">
                  Same viral physics — built into a repeatable multi-Page
                  operating system.
                </strong>{" "}
                Turn one original shoot into YouTube, native Facebook Reels, and
                original Page images, then scale isolated niche Pages with
                narrow anti-slop agents, two human gates, IG Trial Reels tests,
                and Postiz Cloud draft-only scheduling.
              </p>
            </div>

            <div className="studio-card w-full rounded-2xl p-5 lg:w-80">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-strong">
                  Modules 5–6 Mastery
                </span>
                <span className="font-mono font-bold text-strong">
                  {combinedDone}/{combinedTotal} ({combinedPct}%)
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-hover">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#3b82f6] to-[#f5a623] transition-all duration-500"
                  style={{ width: `${combinedPct}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3 w-3 accent-gold-text" />
                  {combinedMastered} mastered
                </span>
                <Link
                  href="/lab?tab=fleet"
                  className="font-semibold accent-gold-text hover:underline"
                >
                  Open Multi-Page Fleet →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* SECTION A: MODULE 6 MULTI-PAGE POSTIZ OPERATING SYSTEM */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] accent-gold-text">
                Module 06 · Reconciled From 30 Postiz 2026 Playbooks
              </p>
              <h2 className="font-display mt-1 text-2xl font-extrabold tracking-tight text-strong sm:text-3xl">
                Weekly Batch Loop &amp; Two Human Gates
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-muted">
                Agents never publish live directly (`type: &quot;draft&quot;` hard
                boundary). Human taste stays cheap by focusing at exactly two
                leverage checkpoints: Script Gate (before render spend) and
                Finished-Post Gate (9-post visual grid + robotic-tone audit).
              </p>
            </div>
            <Link
              href="/lab?tab=fleet"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#f5a623] px-3.5 py-2 text-xs font-bold text-zinc-950 transition hover:opacity-95"
            >
              <Layers className="h-3.5 w-3.5" />
              Manage Page Fleet in Lab
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Visual 10-Step Pipeline */}
          <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {BATCH_PIPELINE_STEPS.map((item) => (
              <div
                key={item.step}
                className={`rounded-2xl border p-4 ${
                  item.gate
                    ? "border-amber-500/50 bg-amber-500/[0.08]"
                    : "studio-card"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                      item.gate
                        ? "bg-[#f5a623] text-zinc-950"
                        : "border border-subtle bg-surface-muted text-faint"
                    }`}
                  >
                    {item.step}
                  </span>
                  {item.gate ? (
                    <span className="font-mono text-[9px] font-bold uppercase tracking-wider accent-gold-text">
                      Human Gate
                    </span>
                  ) : null}
                </div>
                <p className="font-display mt-2.5 text-sm font-bold text-strong">
                  {item.label}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION B: KEEP VS REJECT TABLE (META 2025-2026 RED-LINE REJECTIONS) */}
        <section className="mt-14">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 accent-viral-text" />
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-strong">
              Postiz Keep vs. Meta 2025–2026 Red-Line Rejections
            </h2>
          </div>
          <p className="mt-1.5 max-w-2xl text-sm text-muted">
            What we keep and adapt from Postiz&apos;s 2026 playbooks vs.
            TikTok/IG gray-hat tactics explicitly rejected to protect Facebook
            Page originality and Monetization eligibility.
          </p>

          <div className="studio-card mt-5 overflow-hidden rounded-2xl">
            <div className="hidden grid-cols-12 border-b border-subtle bg-surface-muted/60 px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em] md:grid">
              <span className="col-span-2 text-faint">Area</span>
              <span className="col-span-5 accent-money-text">
                Keep &amp; Adapt for Facebook
              </span>
              <span className="col-span-5 text-rose-300">
                Meta 2025–2026 Red-Line Rejection
              </span>
            </div>
            <div className="divide-y divide-subtle">
              {KEEP_VS_REJECT_ROWS.map((row) => (
                <div
                  key={row.area}
                  className="grid gap-4 px-5 py-4 md:grid-cols-12 md:items-start"
                >
                  <div className="md:col-span-2">
                    <p className="font-display text-sm font-bold text-strong">
                      {row.area}
                    </p>
                  </div>
                  <div className="flex items-start gap-2 md:col-span-5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <p className="text-xs leading-relaxed text-body">
                      {row.keep}
                    </p>
                  </div>
                  <div className="flex items-start gap-2 md:col-span-5">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <p className="text-xs leading-relaxed text-muted">
                      {row.reject}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION C: FOUR-BUCKET WEEKLY DECISION MATRIX */}
        <section className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Scale className="h-4 w-4 accent-money-text" />
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-strong">
                  The Weekly Four-Bucket Decision Matrix
                </h2>
              </div>
              <p className="mt-1.5 max-w-2xl text-sm text-muted">
                Read every Page weekly via{" "}
                <span className="font-mono text-xs text-strong">
                  postiz analytics:post &lt;id&gt;
                </span>{" "}
                (24h, 72h, 7d) against{" "}
                <strong className="text-strong">
                  that Page&apos;s own 30-day rolling median
                </strong>
                . Winner = ≥3× median (shares, saves, comments, revenue); ≥6
                posts for a pattern; 3 winning weeks to change slots; freeze
                live posts.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {FOUR_BUCKET_QUADRANTS.map((q) => (
              <div key={q.title} className={`rounded-2xl border p-5 ${q.style}`}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-strong">
                    {q.title}
                  </h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${q.badgeClass}`}
                  >
                    {q.tag}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-body">
                  {q.action}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION D: MODULE 6 TRACKABLE LESSONS (22-26) */}
        <section className="mt-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] accent-gold-text">
                Module 06 Lessons (22–26) · {postizStats.completed}/
                {postizStats.total} Done
              </p>
              <h2 className="font-display mt-1 text-2xl font-extrabold text-strong">
                Multi-Page Ops, Trial Reels &amp; Postiz Distribution
              </h2>
            </div>
            <Link
              href="/lab?tab=fleet"
              className="inline-flex items-center gap-1.5 text-xs font-semibold accent-gold-text hover:underline"
            >
              <GitBranch className="h-3.5 w-3.5" />
              Track your Pages in Multi-Page Fleet
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {postizLessons.map((lesson) => (
              <LessonCard key={lesson.slug} lesson={lesson} variant="card" />
            ))}
          </div>
        </section>

        {/* SECTION E: VISUAL VIRAL FACEBOOK PAGE IMAGE BLUEPRINT */}
        <section className="mt-16 border-t border-subtle pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] accent-fb-text">
                Module 05 Visual Blueprint · 2024–2026 Feed Physics
              </p>
              <h2 className="font-display mt-1 text-2xl font-extrabold tracking-tight text-strong sm:text-3xl">
                Anatomy of a Viral Facebook Page Image
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-muted">
                Original photos &amp; text posts earn directly under Meta&apos;s
                unified Content Monetization. Apply MrBeast thumbnail contrast +
                Cialdini&apos;s Unity/Social Proof — without tripping Meta&apos;s
                2025–2026 spam &amp; unoriginality filters.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {/* GOOD: 2024-2026 Original Viral Page Post Mockup */}
            <div className="studio-card overflow-hidden rounded-2xl !border-emerald-500/35">
              <div className="flex items-center justify-between border-b border-subtle bg-emerald-500/[0.06] px-5 py-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider accent-money-text">
                  <CheckCircle2 className="h-4 w-4" />
                  What Travels &amp; Monetizes (2024–2026)
                </span>
                <span className="font-mono text-[10px] text-faint">
                  4:5 Original Photo
                </span>
              </div>

              <div className="p-5">
                <div className="rounded-xl border border-subtle bg-surface-muted/60 p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3b82f6] font-display text-xs font-bold text-white">
                      YT
                    </span>
                    <div>
                      <p className="text-xs font-bold text-strong">
                        Your Public Page
                      </p>
                      <p className="font-mono text-[10px] text-faint">
                        Original · 1–2 line non-bait caption
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-body">
                    Same camera, same room — the only difference is 100
                    deliberate uploads. Which detail stands out first?
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-1.5 overflow-hidden rounded-lg border border-subtle">
                    <div className="flex aspect-[4/4] flex-col justify-between bg-zinc-900 p-3 text-left">
                      <span className="inline-block w-fit rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-zinc-300">
                        Day 1
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-zinc-400">
                          Flat, cluttered frame
                        </p>
                        <p className="mt-0.5 text-[10px] text-zinc-500">
                          Low contrast baseline
                        </p>
                      </div>
                    </div>
                    <div className="flex aspect-[4/4] flex-col justify-between bg-gradient-to-br from-[#ff4d3d]/25 via-zinc-900 to-[#10b981]/25 p-3 text-left">
                      <span className="inline-block w-fit rounded bg-[#10b981] px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-zinc-950">
                        Day 100
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-white">
                          1-second clear subject
                        </p>
                        <p className="mt-0.5 text-[10px] text-emerald-300">
                          Instant perceptual contrast
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-subtle pt-2.5 text-[11px] text-faint">
                    <span className="inline-flex items-center gap-1">
                      <ThumbsUp className="h-3 w-3" /> Natural reactions
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageSquare className="h-3 w-3" /> Real debate
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold accent-money-text">
                      <Share2 className="h-3 w-3" /> High share rate
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-muted">
                  <li>
                    <strong className="text-strong">
                      Cialdini Perceptual Contrast:
                    </strong>{" "}
                    Before/after or side-by-side proof stops mobile thumbs in
                    under 1 second.
                  </li>
                  <li>
                    <strong className="text-strong">
                      Cialdini Unity trigger:
                    </strong>{" "}
                    Followers share posts that express their own identity or
                    taste — zero begging required.
                  </li>
                  <li>
                    <strong className="text-strong">100% Original:</strong>{" "}
                    Your own set stills, original photos, or deterministic
                    branded templates stay eligible for payouts.
                  </li>
                </ul>
              </div>
            </div>

            {/* BAD: Penalized 2025-2026 Spam / Unoriginal Post */}
            <div className="studio-card overflow-hidden rounded-2xl !border-rose-500/35">
              <div className="flex items-center justify-between border-b border-subtle bg-rose-500/[0.06] px-5 py-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-rose-300">
                  <XCircle className="h-4 w-4" />
                  Penalized Under Meta 2025–2026 Rules
                </span>
                <span className="font-mono text-[10px] text-faint">
                  Reach Demoted
                </span>
              </div>

              <div className="p-5">
                <div className="rounded-xl border border-rose-500/20 bg-surface-muted/40 p-4 opacity-85">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-hover font-mono text-xs font-bold text-faint">
                      ??
                    </span>
                    <div>
                      <p className="text-xs font-bold text-muted">
                        Repost Aggregator Page
                      </p>
                      <p className="font-mono text-[10px] text-rose-300">
                        Flagged: Unoriginal / Spammy caption
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-faint">
                    COMMENT &ldquo;YES&rdquo; IF YOU AGREE!! Here is a
                    12-paragraph completely unrelated story to trick dwell time…
                    #viral #fyp #reels #trending #explore #motivation #money
                    #success #facebook
                  </p>

                  <div className="mt-3 flex aspect-[16/9] items-center justify-center rounded-lg border border-dashed border-rose-500/30 bg-rose-500/[0.04] p-4 text-center">
                    <div>
                      <ImageIcon className="mx-auto h-6 w-6 text-rose-400/70" />
                      <p className="mt-2 font-mono text-[11px] text-rose-300">
                        Scraped meme / watermarked rip / low-effort AI slop
                      </p>
                      <p className="mt-1 text-[10px] text-faint">
                        Triggers Page-wide distribution cut &amp; monetization
                        loss
                      </p>
                    </div>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-muted">
                  <li>
                    <strong className="text-rose-300">
                      April 2025 Spam Crackdown:
                    </strong>{" "}
                    Meta explicitly penalizes distracting/irrelevant long
                    captions and hashtag stuffing.
                  </li>
                  <li>
                    <strong className="text-rose-300">
                      July 2025 Unoriginality Sweep:
                    </strong>{" "}
                    Repeated reposts without meaningful original value strip
                    monetization &amp; throttle the whole Page.
                  </li>
                  <li>
                    <strong className="text-rose-300">Engagement Bait:</strong>{" "}
                    Explicit &ldquo;Comment YES / Share for B&rdquo; prompts
                    suppress organic unconnected discovery.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION F: YOUTUBE <-> FACEBOOK CROSSOVER GRID */}
        <section className="mt-14">
          <div className="flex items-center gap-2">
            <Video className="h-4 w-4 accent-fb-text" />
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-strong">
              YouTube ↔ Facebook Crossover Matrix
            </h2>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CROSSOVER_CARDS.map((card) => (
              <div key={card.lever} className="studio-card rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-strong">
                    {card.lever}
                  </h3>
                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold ${
                      card.same ? "accent-money-bg" : "accent-gold-bg"
                    }`}
                  >
                    {card.badge}
                  </span>
                </div>
                <div className="mt-3.5 space-y-2.5 text-xs leading-relaxed">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider accent-viral-text">
                      YouTube
                    </p>
                    <p className="mt-0.5 text-muted">{card.yt}</p>
                  </div>
                  <div className="border-t border-subtle pt-2.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider accent-fb-text">
                      Facebook (2024–2026)
                    </p>
                    <p className="mt-0.5 text-body">{card.fb}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION G: 1-SHOOT -> 4 FORMATS + COMPLIANCE HYGIENE */}
        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="studio-card rounded-2xl p-6">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 accent-money-text" />
              <h3 className="font-display text-lg font-bold text-strong">
                1-Shoot → 4-Format Weekly Cadence
              </h3>
            </div>
            <ol className="mt-4 space-y-2.5 text-xs leading-relaxed text-body">
              <li>
                <strong className="text-strong">
                  1. Flagship Video (YT + FB):
                </strong>{" "}
                Lock extreme premise, title, and thumbnail before filming.
              </li>
              <li>
                <strong className="text-strong">
                  2. 2–3 Native Reels (9:16):
                </strong>{" "}
                Watermark-free vertical cuts with sound-off readable opening
                captions (≤8 words).
              </li>
              <li>
                <strong className="text-strong">
                  3. 3–5 Original Page Images:
                </strong>{" "}
                Before/after frames, set stills, or crisp visual takeaways (4:5
                or 1:1).
              </li>
              <li>
                <strong className="text-strong">
                  4. Short Text Follow-Ups:
                </strong>{" "}
                Candid behind-the-scenes lessons or real questions (outbound
                links in first comment ~15m later).
              </li>
            </ol>
          </div>

          <div className="studio-card rounded-2xl p-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 accent-gold-text" />
              <h3 className="font-display text-lg font-bold text-strong">
                Public Page Monetization Hygiene
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-body">
              <li>
                <strong className="text-strong">Unified Program:</strong> Verify
                directly in{" "}
                <span className="font-mono text-strong">
                  Meta Business Suite → Monetization → Content Monetization
                </span>{" "}
                — never assume eligibility.
              </li>
              <li>
                <strong className="text-strong">Clean Audio &amp; AI Label:</strong>{" "}
                Use original voice/SFX or Meta Sound Collection and turn on
                Facebook&apos;s AI label for AI media.
              </li>
              <li>
                <strong className="text-strong">Human Replies:</strong> A real
                human replies to genuine comments and DMs; never run a
                silent bot-only Page.
              </li>
              <li className="flex items-start gap-2 accent-gold-text">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>
                  Stay 100% original — repeat strikes demote reach across your
                  entire Public Page.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* SECTION H: MODULE 5 TRACKABLE LESSONS (19-21) */}
        <section className="mt-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] accent-fb-text">
                Module 05 Lessons (19–21) · {fbStats.completed}/{fbStats.total}{" "}
                Done
              </p>
              <h2 className="font-display mt-1 text-2xl font-extrabold text-strong">
                Facebook Crossover, Viral Images &amp; Content Monetization
              </h2>
            </div>
            <Link
              href="/lab?tab=rule-of-100"
              className="inline-flex items-center gap-1.5 text-xs font-semibold accent-viral-text hover:underline"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              Log Facebook uploads in Rule of 100
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {facebookLessons.map((lesson) => (
              <LessonCard key={lesson.slug} lesson={lesson} variant="card" />
            ))}
          </div>
        </section>

        <div className="mt-12">
          <Disclaimer />
        </div>
      </div>
    </div>
  );
}
