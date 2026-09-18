import type { Metadata } from "next";
import { Disclaimer } from "@/components/Disclaimer";
import { LessonCard } from "@/components/LessonCard";
import { getLessonsByCategory } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Make money",
  description:
    "Sourced MrBeast lessons on reinvestment, content as CAC, Feastables, monetization layers, and trust.",
};

export default function MoneyPage() {
  const lessons = getLessonsByCategory("money");

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-400/80">
        Make money
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50">
        Beyond YouTube RPM
      </h1>
      <p className="mt-3 max-w-2xl text-zinc-400 leading-relaxed">
        Reinvest into content, treat videos as customer acquisition, stack ads
        and sponsors with owned products, and protect trust. Figures about
        Feastables / Beast Industries come from Bloomberg, The Verge, and
        Fortune reporting on investor materials — treat as reported estimates.
      </p>
      <div className="mt-6">
        <Disclaimer compact />
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {lessons.map((lesson) => (
          <LessonCard key={lesson.slug} lesson={lesson} />
        ))}
      </div>
    </div>
  );
}
