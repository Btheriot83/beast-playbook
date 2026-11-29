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
  ShieldCheck,
  Sparkles,
  Video,
  XCircle,
} from "lucide-react";
import type { Lesson } from "@/lib/types";
import { useProgress } from "@/lib/progress";
import { LessonCard } from "./LessonCard";
import { Disclaimer } from "./Disclaimer";

const CROSSOVER_ROWS = [
  {
    dimension: "Core Viral Physics",
    youtube: "Specific visual premise, instant curiosity, honest payoff, tight pacing.",
    facebook: "Exact same physics—great YouTube concepts cut into high-performing Reels and native videos.",
    same: true,
  },
  {
    dimension: "Opening Hook",
    youtube: "First 5–15 seconds must visually & verbally confirm the title/thumbnail click.",
    facebook: "First 2–3 seconds must read clearly with sound OFF (silent Feed autoplay + crisp captions).",
    same: false,
  },
  {
    dimension: "Packaging / Visual Stop",
    youtube: "Title + 16:9 Thumbnail read in <1 second at mobile feed size.",
    facebook: "Opening Reel frame + standalone 4:5 / 1:1 original Page images read in <1 second.",
    same: true,
  },
  {
    dimension: "Distribution Engine",
    youtube: "CTR × AVD / AVP drives Home & Suggested expansion.",
    facebook: "Watch time + shares + genuine comments drive Meta's AI unconnected discovery.",
    same: false,
  },
  {
    dimension: "Monetization (2024–2026)",
    youtube: "AdSense RPM + integrated sponsors + owned products.",
    facebook: "Unified Facebook Content Monetization (Reels, longer video, photos & text) + sponsors + owned offers.",
    same: false,
  },
  {
    dimension: "Originality & Trust",
    youtube: "Honest delivery builds returning CTR; misleading clicks kill trust.",
    facebook: "2025–2026 Meta crackdown strips monetization & reach from unoriginal reposts, watermarks & spam bait.",
    same: true,
  },
];

const IMAGE_DO_LIST = [
  "Shoot or design strictly original visuals (4:5 vertical fills mobile Feed; 1:1 square works cleanly too).",
  "Apply YouTube thumbnail zoom-out discipline: ONE focal subject, high contrast, parsed in under 1 second.",
  "Use high-share visual frames: before/after transformations, concrete visual proof from your videos, clean original side-by-side contrasts, or crisp 1-glance takeaways.",
  "Keep captions to 1–2 direct sentences that add context or ask a genuine, specific opinion question.",
  "Turn every flagship video shoot into 2–4 behind-the-scenes stills or visual comparison posts for your Page.",
];

const IMAGE_DONT_LIST = [
  "No explicit engagement bait ('Type YES!', 'Comment AMEN!', 'Like for A, Share for B') — penalized by Meta's spam systems.",
  "No long, distracting, off-topic captions or stuffing 15+ hashtags (explicitly targeted in Meta's April 2025 spam crackdown).",
  "No scraped memes, uncredited photography, or low-effort copycat/AI-slop dumps — triggers Page-wide reach and monetization penalties.",
  "No text walls crammed inside an image graphic that viewers cannot read while scrolling fast on a phone.",
];

export function FacebookHub({ lessons }: { lessons: Lesson[] }) {
  const { stats, isHydrated } = useProgress();
  const fbStats = isHydrated
    ? stats.byStage.facebook
    : { total: lessons.length, completed: 0, mastered: 0, percent: 0 };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      {/* Header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-300">
            <span>2024–2026 Playbook</span>
            <span className="opacity-50">·</span>
            <span>Public Pages</span>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-strong sm:text-4xl">
            Facebook Public Pages, Reels Crossover &amp; Viral Images
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Short answer: <strong className="text-strong">yes—the core viral craft is the same on YouTube and Facebook.</strong>{" "}
            Great videos built on MrBeast&apos;s north stars (specific concept,
            1-second clarity, instant hook, honest payoff) cut directly into
            high-performing Facebook Reels and original Page image posts under
            Meta&apos;s unified 2024–2026 Content Monetization program.
          </p>
        </div>

        {/* Stage 4 Progress Box */}
        <div className="w-full rounded-2xl border border-blue-500/30 bg-blue-500/[0.06] p-4 lg:w-72">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-strong">
              Stage 4 completion
            </span>
            <span className="font-mono font-semibold text-strong">
              {fbStats.completed}/{fbStats.total} ({fbStats.percent}%)
            </span>
          </div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-surface-muted">
            <div
              className="h-full rounded-full bg-blue-500 transition-all duration-500"
              style={{ width: `${fbStats.percent}%` }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[11px] text-muted">
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-amber-400" />
              {fbStats.mastered} mastered
            </span>
            <span>Meta 2024–2026 rules</span>
          </div>
        </div>
      </div>

      {/* 1. YouTube <-> Facebook Crossover Matrix */}
      <section className="mt-10 rounded-2xl border border-subtle bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Video className="h-4 w-4 text-sky-400" />
            <h2 className="text-base font-semibold text-strong">
              YouTube ↔ Facebook Crossover Matrix (2024–2026)
            </h2>
          </div>
          <span className="text-xs text-faint">
            What stays identical vs. what adapts natively
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-subtle text-[11px] uppercase tracking-wider text-faint">
                <th className="py-2.5 pr-4 font-semibold">Lever</th>
                <th className="py-2.5 pr-4 font-semibold text-violet-300">
                  YouTube Playbook
                </th>
                <th className="py-2.5 pr-4 font-semibold text-sky-300">
                  Facebook Public Page (2024–2026)
                </th>
                <th className="py-2.5 font-semibold">Overlap</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-subtle">
              {CROSSOVER_ROWS.map((row) => (
                <tr key={row.dimension}>
                  <td className="py-3 pr-4 font-semibold text-strong align-top">
                    {row.dimension}
                  </td>
                  <td className="py-3 pr-4 leading-relaxed text-muted align-top">
                    {row.youtube}
                  </td>
                  <td className="py-3 pr-4 leading-relaxed text-body align-top">
                    {row.facebook}
                  </td>
                  <td className="py-3 align-top">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        row.same
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-amber-500/15 text-amber-300"
                      }`}
                    >
                      {row.same ? "Same core" : "Adapt format"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. Viral Facebook Images Playbook (2024-2026) */}
      <section className="mt-8 rounded-2xl border border-subtle bg-surface p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <ImageIcon className="h-4 w-4 text-violet-400" />
          <h2 className="text-base font-semibold text-strong">
            Posting Viral Facebook Page Images (2024–2026)
          </h2>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Because Meta&apos;s unified{" "}
          <strong className="text-strong">Facebook Content Monetization</strong>{" "}
          program pays across <strong className="text-strong">photos and text posts</strong>{" "}
          alongside Reels and longer videos, original images are one of the
          highest-leverage daily formats for Public Pages. Think of every Page
          image as a standalone YouTube thumbnail whose payoff lands instantly in
          the Feed—driving natural shares and genuine discussion.
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.05] p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              What Travels in 2024–2026
            </div>
            <ul className="mt-3 space-y-2.5">
              {IMAGE_DO_LIST.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-body"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.05] p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-300">
              <XCircle className="h-4 w-4" />
              What Triggers Meta&apos;s 2025–2026 Penalties
            </div>
            <ul className="mt-3 space-y-2.5">
              {IMAGE_DONT_LIST.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-body"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. One Shoot -> Four Monetizable Facebook Formats */}
      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-subtle bg-surface p-5">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-emerald-400" />
            <h2 className="text-sm font-semibold text-strong">
              1-Shoot → 4-Format Public Page Cadence
            </h2>
          </div>
          <ol className="mt-3 space-y-2 text-xs leading-relaxed text-body">
            <li>
              <strong className="text-strong">1. Flagship Video (YT + FB):</strong>{" "}
              Lock extreme premise, title, and thumbnail before filming.
            </li>
            <li>
              <strong className="text-strong">2. 2–3 Native Reels (9:16):</strong>{" "}
              Cut the highest-retention beats watermark-free with bold silent-read
              captions in the first 3 seconds.
            </li>
            <li>
              <strong className="text-strong">3. 3–5 Original Page Images:</strong>{" "}
              Pull striking set stills, before/after contrasts, or visual proof
              frames with 1–2 line non-bait captions.
            </li>
            <li>
              <strong className="text-strong">4. Crisp Text Follow-Ups:</strong>{" "}
              Short behind-the-scenes takeaways or specific debate prompts tied
              directly to the video topic.
            </li>
          </ol>
        </div>

        <div className="rounded-2xl border border-subtle bg-surface p-5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-amber-400" />
            <h2 className="text-sm font-semibold text-strong">
              Public Page Monetization Hygiene (2024–2026)
            </h2>
          </div>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-body">
            <li>
              <strong className="text-strong">Unified Program:</strong> Open{" "}
              <span className="font-mono text-strong">
                Professional Dashboard → Monetization → Content Monetization
              </span>{" "}
              to check invite status or submit interest.
            </li>
            <li>
              <strong className="text-strong">Clean Audio:</strong> Use original
              audio or Meta Sound Collection so licensed music disputes never
              strip Reel revenue.
            </li>
            <li>
              <strong className="text-strong">Protect Originals:</strong> Enable
              Meta&apos;s Content Protection tools to flag copycats and preserve
              originality standing.
            </li>
            <li className="flex items-start gap-1.5 text-amber-300">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                Repeat unoriginal uploads can demote reach across your{" "}
                <em>entire Page</em> and suspend monetization.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* 4. Trackable Stage 4 Lessons */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
              Stage 4 · Trackable Lessons
            </p>
            <h2 className="mt-1 text-xl font-semibold text-strong">
              Study, check off actions &amp; pass drills
            </h2>
          </div>
          <Link
            href="/lab?tab=rule-of-100"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-300 hover:underline"
          >
            <FlaskConical className="h-3.5 w-3.5" />
            Log Facebook Reels &amp; Images in Rule of 100
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.slug} lesson={lesson} />
          ))}
        </div>
      </section>

      <div className="mt-10">
        <Disclaimer />
      </div>
    </div>
  );
}
