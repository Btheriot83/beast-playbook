import Link from "next/link";
import { Disclaimer } from "@/components/Disclaimer";
import { LessonCard } from "@/components/LessonCard";
import { getAllLessons, getLessonsByCategory } from "@/lib/lessons";

export default function HomePage() {
  const viral = getLessonsByCategory("viral");
  const money = getLessonsByCategory("money");
  const featured = getAllLessons().slice(0, 4);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-400/80">
        Unofficial · Citation-first
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
        Beast Playbook
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-400">
        Sourced lessons from public MrBeast (Jimmy Donaldson) interviews, team
        talks, and credible reporting — on going viral and making money.
        Independent educational synthesis. Not affiliated with or endorsed by
        MrBeast or Beast Industries.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Link
          href="/viral"
          className="rounded-2xl border border-violet-500/30 bg-violet-500/10 p-5 transition hover:border-violet-400/50"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-violet-300">
            Section
          </p>
          <h2 className="mt-1 text-xl font-semibold text-zinc-50">Go viral</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Titles, thumbnails, hooks, retention, packaging volume, Rule of 100.
            {viral.length} lessons.
          </p>
        </Link>
        <Link
          href="/money"
          className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 transition hover:border-emerald-400/50"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-emerald-300">
            Section
          </p>
          <h2 className="mt-1 text-xl font-semibold text-zinc-50">Make money</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Reinvestment, content as CAC, Feastables, ads vs owned products,
            trust, Viewstats. {money.length} lessons.
          </p>
        </Link>
      </div>

      <div className="mt-10">
        <Disclaimer />
      </div>

      <section className="mt-14">
        <div className="mb-5 flex items-end justify-between gap-4">
          <h2 className="text-lg font-semibold text-zinc-100">
            Featured lessons
          </h2>
          <p className="text-xs text-zinc-500">
            {getAllLessons().length} total · each with sources
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {featured.map((lesson) => (
            <LessonCard key={lesson.slug} lesson={lesson} />
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6">
        <h2 className="text-base font-semibold text-zinc-100">How to read this</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-400">
          <li>
            <strong className="text-zinc-200">Claim</strong> — one-sentence
            operator note
          </li>
          <li>
            <strong className="text-zinc-200">Why it works</strong> — mechanism,
            grounded in cited material
          </li>
          <li>
            <strong className="text-zinc-200">How to apply</strong> — practical
            steps at creator scale
          </li>
          <li>
            <strong className="text-zinc-200">Sources</strong> — links (and dates
            when known). Prefer primary interviews over tertiary blogs.
          </li>
        </ul>
        <p className="mt-4 text-sm text-zinc-500">
          Not a course. No affiliate funnel. Read the primary sources.
        </p>
      </section>
    </div>
  );
}
