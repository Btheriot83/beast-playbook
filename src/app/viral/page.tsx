import type { Metadata } from "next";
import { Disclaimer } from "@/components/Disclaimer";
import { LessonCard } from "@/components/LessonCard";
import { getLessonsByCategory } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Go viral",
  description:
    "Sourced MrBeast lessons on titles, thumbnails, hooks, retention, packaging tests, and iteration.",
};

export default function ViralPage() {
  const lessons = getLessonsByCategory("viral");

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-400/80">
        Go viral
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50">
        Packaging, hooks, and the volume→quality loop
      </h1>
      <p className="mt-3 max-w-2xl text-zinc-400 leading-relaxed">
        Lessons drawn from Jimmy&apos;s public advice, the production handbook
        (attributed / leaked — cite carefully), and Chucky Appleby&apos;s
        YouTube thumbnail interview. CTR and retention first; money later.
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
