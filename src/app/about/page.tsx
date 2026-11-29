import type { Metadata } from "next";
import { Disclaimer } from "@/components/Disclaimer";
import { BackupControls } from "@/components/BackupModal";
import { AgentAccessPanel } from "@/components/AgentAccessPanel";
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
    <div>
      <section className="studio-hero-bg border-b border-subtle">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] accent-viral-text">
            Editorial Standards &amp; Sources
          </p>
          <h1 className="font-display mt-2.5 text-3xl font-extrabold tracking-[-0.03em] text-strong sm:text-5xl">
            About Beast Playbook
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            One linear, citation-first learning path combining{" "}
            <strong className="text-strong">public</strong> MrBeast (Jimmy
            Donaldson) interviews and team talks,{" "}
            <strong className="text-strong">
              Dr. Robert Cialdini&apos;s 7 Principles of Persuasion
            </strong>{" "}
            (<em>Influence, New and Expanded</em>), official 2024–2026{" "}
            <strong className="text-strong">Meta / Facebook Creator</strong>{" "}
            Public Page monetization updates, and a reconciled 30-post{" "}
            <strong className="text-strong">Postiz 2026</strong> Multi-Page
            Operating System.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <p className="text-sm leading-relaxed text-muted">
          Owner: {SITE.owner}. Currently tracks{" "}
          <strong className="text-strong">{lessons.length} lessons</strong> (
          {viral} viral/psychology/ops · {money} monetization/distribution) in
          one sequential 6-module path, with checkable action lists, scenario
          drills, auto-saved notes, a Video Pre-Flight Scorecard, a Rule of 100
          Iteration Log, and a Multi-Page Fleet Operations Board.
        </p>

        <div className="mt-6">
          <Disclaimer />
        </div>

        <section className="studio-card mt-8 rounded-2xl p-6">
          <BackupControls compact />
        </section>

        <AgentAccessPanel />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="studio-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-strong">
              Content rules
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed text-muted">
              <li>Public primary sources only; every lesson cites links.</li>
              <li>No invented quotes or fabricated stats.</li>
              <li>
                Production handbook material is attributed carefully — prefer
                primary interviews when possible.
              </li>
              <li>
                Cialdini lessons cite Influence at Work, Cialdini Institute, and
                ASU W. P. Carey School of Business on the 7 Principles (incl.
                Unity).
              </li>
              <li>
                Feastables / Beast Industries figures come from press reporting
                on private investor decks; treat as reported estimates.
              </li>
              <li>
                Facebook Public Page lessons cite official 2024–2025 Meta
                Newsroom &amp; Facebook Creators policy announcements directly.
              </li>
            </ul>
          </section>

          <section className="studio-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-strong">
              Source gaps &amp; caveats
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed text-muted">
              <li>
                Production handbook: we cite public summaries/transcripts
                (Scrivner, Willison), not a first-party published book.
              </li>
              <li>
                Exact Feastables P&amp;L figures come from reporting on
                non-public decks — useful for structure, not audited public
                filings.
              </li>
              <li>
                Viewstats revenue is not publicly audited; the lesson covers
                positioning and workflow productization only.
              </li>
              <li>
                Facebook Content Monetization RPM varies by geography, format,
                and advertiser demand — Meta does not publish fixed per-view
                tables, so we avoid inventing RPM guarantees.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
