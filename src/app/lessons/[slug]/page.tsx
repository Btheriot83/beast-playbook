import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Disclaimer } from "@/components/Disclaimer";
import {
  categoryLabel,
  getAllLessons,
  getLessonBySlug,
} from "@/lib/lessons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllLessons().map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) return { title: "Lesson not found" };
  return {
    title: lesson.title,
    description: lesson.claim,
  };
}

export default async function LessonPage({ params }: Props) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) notFound();

  const sectionHref = lesson.category === "viral" ? "/viral" : "/money";

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
        <Link href={sectionHref} className="hover:text-zinc-300">
          ← {categoryLabel(lesson.category)}
        </Link>
        <span
          className={`rounded-full px-2 py-0.5 font-medium uppercase tracking-wide ${
            lesson.category === "viral"
              ? "bg-violet-500/15 text-violet-300"
              : "bg-emerald-500/15 text-emerald-300"
          }`}
        >
          {categoryLabel(lesson.category)}
        </span>
      </div>

      <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
        {lesson.title}
      </h1>

      <section className="mt-10">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
          Claim
        </h2>
        <p className="mt-2 text-lg leading-relaxed text-zinc-200">
          {lesson.claim}
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
          Why it works
        </h2>
        <p className="mt-2 text-base leading-relaxed text-zinc-400">
          {lesson.whyItWorks}
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
          How to apply
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-base leading-relaxed text-zinc-300">
          {lesson.howToApply.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
          Sources
        </h2>
        <ul className="mt-3 space-y-4">
          {lesson.sources.map((source) => (
            <li key={source.url} className="text-sm">
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-violet-300 underline-offset-2 hover:underline"
              >
                {source.title}
              </a>
              {source.date ? (
                <span className="ml-2 text-zinc-500">{source.date}</span>
              ) : null}
              {source.note ? (
                <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                  {source.note}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <Disclaimer />
      </div>
    </article>
  );
}
