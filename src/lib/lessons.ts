import fs from "fs";
import path from "path";
import type { Lesson, LessonCategory } from "./types";

const LESSONS_DIR = path.join(process.cwd(), "content/lessons");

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
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getLessonBySlug(slug: string): Lesson | undefined {
  return getAllLessons().find((l) => l.slug === slug);
}

export function getLessonsByCategory(category: LessonCategory): Lesson[] {
  return getAllLessons().filter((l) => l.category === category);
}

export function categoryLabel(category: LessonCategory): string {
  return category === "viral" ? "Go viral" : "Make money";
}
