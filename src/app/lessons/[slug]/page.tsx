import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonWorkspace } from "@/components/LessonWorkspace";
import {
  getAdjacentLessons,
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

  const all = getAllLessons();
  const { prev, next } = getAdjacentLessons(slug);

  return (
    <LessonWorkspace
      lesson={lesson}
      prevLesson={prev}
      nextLesson={next}
      totalLessons={all.length}
    />
  );
}
