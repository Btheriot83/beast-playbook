"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Image as ImageIcon,
  Layers,
  MessageSquare,
  Share2,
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
    fb: "First 2–3 seconds must land with SOUND OFF (silent autoplay + bold on-screen text).",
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
    fb: "Watch time + organic shares + genuine discussion drive Meta AI unconnected reach.",
  },
  {
    lever: "Monetization (2024–2026)",
    badge: "Adapt Format",
    same: false,
    yt: "AdSense RPM + integrated brand deals + owned products.",
    fb: "Unified Facebook Content Monetization (Reels, longer video, photos & text) + owned offers.",
  },
  {
    lever: "Originality & Trust",
    badge: "Same Core",
    same: true,
    yt: "Honest delivery builds returning CTR; clickbait taxes every future upload.",
    fb: "2025–2026 Meta enforcement strips reach & payouts from unoriginal reposts, watermarks & spam.",
  },
];

export function FacebookHub({ lessons }: { lessons: Lesson[] }) {
  const { stats, isHydrated } = useProgress();
  const fbStats = isHydrated
    ? stats.byStage.facebook
    : { total: lessons.length, completed: 0, mastered: 0, percent: 0 };

  return (
    <div>
      {/* Studio Hero */}
      <section className="studio-hero-bg border-b border-subtle">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] accent-fb-bg">
                <span>Module 05 Quick-Reference</span>
                <span className="opacity-50">·</span>
                <span>2024–2026</span>
              </div>
              <h1 className="font-display mt-4 text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-strong sm:text-5xl">
                Facebook Public Pages, Reels &amp; Viral Images.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted">
                <strong className="text-strong">
                  Yes — the core viral craft is identical on YouTube and
                  Facebook.
                </strong>{" "}
                One original shoot fuels YouTube, watermark-free Facebook Reels,
                and standalone thumbnail-grade Page images that earn inside
                Meta&apos;s unified 2024–2026 Content Monetization program.
              </p>
            </div>

            <div className="studio-card w-full rounded-2xl p-5 lg:w-72">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-strong">
                  Module 5 Progress
                </span>
                <span className="font-mono font-bold text-strong">
                  {fbStats.completed}/{fbStats.total} ({fbStats.percent}%)
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-hover">
                <div
                  className="h-full rounded-full bg-[#3b82f6] transition-all duration-500"
                  style={{ width: `${fbStats.percent}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3 w-3 accent-gold-text" />
                  {fbStats.mastered} mastered
                </span>
                <Link
                  href="/"
                  className="font-semibold accent-fb-text hover:underline"
                >
                  Part of 1 path →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* 1. Visual Viral Facebook Page Image Blueprint (Mock Feed Comparison) */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] accent-fb-text">
                Visual Blueprint · 2024–2026 Feed Physics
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
                {/* Mock Facebook Page Post Header */}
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

                  {/* Visual Split Contrast Frame */}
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
                    <span className="inline-flex items-center gap-1 accent-money-text font-semibold">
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
                    Your own set stills, original photos, or custom graphics
                    stay eligible for payouts.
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
                    COMMENT &ldquo;YES&rdquo; IF YOU AGREE!! 🔥🔥🔥 Here is a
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

        {/* 2. YouTube <-> Facebook Crossover Grid */}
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

        {/* 3. 1-Shoot -> 4 Formats + Compliance Hygiene */}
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
                captions.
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
                Candid behind-the-scenes lessons or real questions (zero spam
                bait).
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
                <strong className="text-strong">Unified Program:</strong> Check{" "}
                <span className="font-mono text-strong">
                  Professional Dashboard → Monetization → Content Monetization
                </span>{" "}
                to confirm invite status or submit interest.
              </li>
              <li>
                <strong className="text-strong">Clean Audio:</strong> Use
                original voice/SFX or Meta Sound Collection to keep Reel payouts
                intact.
              </li>
              <li>
                <strong className="text-strong">Content Protection:</strong>{" "}
                Enable Meta&apos;s Content Protection tools to protect original
                uploads from copycat pages.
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

        {/* 4. Module 5 Trackable Lessons */}
        <section className="mt-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] accent-fb-text">
                Module 05 Lessons (19–21)
              </p>
              <h2 className="font-display mt-1 text-2xl font-extrabold text-strong">
                Complete These in Your Course Path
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
            {lessons.map((lesson) => (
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
