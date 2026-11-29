import fs from "fs";
import path from "path";
import type { Lesson, LessonCategory, LessonStageId } from "./types";
import { categoryLabel } from "./curriculum";

const LESSONS_DIR = path.join(process.cwd(), "content/lessons");

export { categoryLabel };

export function getAllLessons(): Lesson[] {
  const files = fs
    .readdirSync(LESSONS_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort();

  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(LESSONS_DIR, file), "utf8");
      return JSON.parse(raw) as Lesson;
    })
    .sort((a, b) => a.order - b.order);
}

export function getLessonBySlug(slug: string): Lesson | undefined {
  return getAllLessons().find((l) => l.slug === slug);
}

export function getLessonsByCategory(category: LessonCategory): Lesson[] {
  return getAllLessons().filter((l) => l.category === category);
}

export function getLessonsByStage(stage: LessonStageId): Lesson[] {
  return getAllLessons().filter((l) => l.stage === stage);
}

export function getAdjacentLessons(slug: string): {
  prev: Lesson | null;
  next: Lesson | null;
} {
  const all = getAllLessons();
  const idx = all.findIndex((l) => l.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
  };
}
