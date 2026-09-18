import Link from "next/link";
import type { Lesson } from "@/lib/types";
import { categoryLabel } from "@/lib/lessons";

export function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <Link
      href={`/lessons/${lesson.slug}`}
      className="block rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-zinc-600 hover:bg-zinc-900/70"
    >
      <div className="mb-2 flex items-center gap-2">
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ${
            lesson.category === "viral"
              ? "bg-violet-500/15 text-violet-300"
              : "bg-emerald-500/15 text-emerald-300"
          }`}
        >
          {categoryLabel(lesson.category)}
        </span>
        <span className="text-[10px] text-zinc-500">
          {lesson.sources.length} source
          {lesson.sources.length === 1 ? "" : "s"}
        </span>
      </div>
      <h3 className="text-base font-semibold leading-snug text-zinc-100">
        {lesson.title}
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-400">
        {lesson.claim}
      </p>
    </Link>
  );
}
