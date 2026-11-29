import type { Metadata } from "next";
import { Disclaimer } from "@/components/Disclaimer";
import { BackupControls } from "@/components/BackupModal";
import { SITE } from "@/lib/site";
import { getAllLessons } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "About",
  description: SITE.description,
};

export default function AboutPage() {
  const lessons = getAllLessons();
  const viral = lessons.filter((l) => l.category === "viral").length;
  const money = lessons.filter((l) => l.category === "money").length;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight text-strong">
        About Beast Playbook
      </h1>
      <p className="mt-4 text-base leading-relaxed text-muted">
        Beast Playbook is an independent, citation-first learning site that
        extracts repeatable lessons from{" "}
        <strong className="text-strong">public</strong> MrBeast (Jimmy
        Donaldson) interviews, named team interviews (e.g. Chucky Appleby), the
        widely circulated production handbook (cited as attributed / leaked
        material), credible reporting (Bloomberg, The Verge, Fortune,
        TechCrunch, Tubefilter, Forbes), and official 2024–2026 Meta / Facebook
        Creator policy updates for cross-platform Public Page monetization.
      </p>
      <p className="mt-4 text-base leading-relaxed text-muted">
        Owner: {SITE.owner}. Currently tracks{" "}
        <strong className="text-strong">{lessons.length} lessons</strong> (
        {viral} viral · {money} money) across 4 sequential stages, with
        checkable action lists, scenario drills, auto-saved notes, a Video
        Pre-Flight Scorecard, and a Rule of 100 Iteration Log.
      </p>

      <div className="mt-8">
        <Disclaimer />
      </div>

      <section className="mt-10 rounded-2xl border border-subtle bg-surface p-5 sm:p-6">
        <BackupControls compact />
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-semibold text-strong">Content rules</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
          <li>Public primary sources only; every lesson cites links.</li>
          <li>No invented quotes or stats.</li>
          <li>
            Handbook material is attributed carefully — prefer primary interviews
            when possible.
          </li>
          <li>
            Feastables / Beast Industries numbers come from press reporting on
            private investor materials; treat as reported estimates.
          </li>
          <li>
            Facebook Public Page &amp; Content Monetization lessons cite
            official 2024–2025 Meta Newsroom and Facebook Creators policy
            announcements directly.
          </li>
          <li>
            No course funnels, affiliate spam, paid ads, auth walls, or
            &ldquo;buy my MrBeast course.&rdquo;
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-lg font-semibold text-strong">Source gaps</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
          <li>
            Production handbook: we cite public summaries/transcripts (Scrivner,
            Willison), not a first-party published book from Beast Industries.
          </li>
          <li>
            Exact Feastables P&amp;L figures are from reporting on non-public
            decks — useful for structure, not for copying as fact into your own
            financial model without primary diligence.
          </li>
          <li>
            Viewstats revenue is not well-sourced publicly; the lesson covers
            existence and positioning only.
          </li>
          <li>
            Facebook Content Monetization payout RPMs vary sharply by audience
            geography, watch time, and advertiser demand — Meta does not publish
            fixed per-view payout tables, so we avoid inventing RPM promises.
          </li>
          <li>
            Fast Company and Tubefilter may bot-block some crawlers (403) even
            when the articles exist in search indexes.
          </li>
        </ul>
      </section>
    </div>
  );
}
