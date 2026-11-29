"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  CheckCircle2,
  Circle,
  Bookmark,
  Sparkles,
  FlaskConical,
  ArrowRight,
  Clock,
} from "lucide-react";
import { useProgress } from "@/lib/progress";
import { categoryLabel } from "@/lib/curriculum";

function CommandPaletteDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { lessons, getLessonProgress } = useProgress();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedLessons = lessons
      .filter((l) => {
        if (!q) return true;
        const haystack = [
          l.title,
          l.claim,
          l.whyItWorks,
          ...l.tags,
          ...l.howToApply,
          ...l.commonMistakes,
          categoryLabel(l.category),
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      })
      .map((lesson) => ({
        kind: "lesson" as const,
        id: lesson.slug,
        href: `/lessons/${lesson.slug}`,
        lesson,
      }));

    const labShortcuts = [
      {
        kind: "tool" as const,
        id: "fb-hub",
        href: "/facebook",
        title: "Facebook Public Pages & Viral Images Hub (2024–2026)",
        subtitle:
          "YouTube ↔ Facebook crossover matrix, viral Page images & Content Monetization",
      },
      {
        kind: "tool" as const,
        id: "lab-scorecard",
        href: "/lab?tab=scorecard",
        title: "Video Pre-Flight Scorecard",
        subtitle: "Score an upcoming video idea across 6 playbook criteria",
      },
      {
        kind: "tool" as const,
        id: "lab-100",
        href: "/lab?tab=rule-of-100",
        title: "Rule of 100 Iteration Log",
        subtitle:
          "Track published uploads 1–100 and one concrete craft upgrade each",
      },
      {
        kind: "tool" as const,
        id: "lab-fleet",
        href: "/lab?tab=fleet",
        title: "Multi-Page Fleet Operations Board",
        subtitle:
          "Track isolated Facebook Pages, 1:1 IG links, buffers & Four-Bucket reads",
      },
    ].filter((t) => {
      if (!q) return true;
      return `${t.title} ${t.subtitle} creator lab facebook postiz fleet images pages`
        .toLowerCase()
        .includes(q);
    });

    return [...matchedLessons, ...labShortcuts];
  }, [lessons, query]);

  const clampedIndex =
    items.length > 0 ? Math.min(selectedIndex, items.length - 1) : 0;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          items.length > 0 ? (prev + 1) % items.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          items.length > 0 ? (prev - 1 + items.length) % items.length : 0
        );
      } else if (e.key === "Enter" && items[clampedIndex]) {
        e.preventDefault();
        router.push(items[clampedIndex].href);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [items, clampedIndex, router, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-16 backdrop-blur-sm sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-strong bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-subtle px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-faint" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search lessons, claims, traps, Facebook tips, or Creator Lab…"
            className="w-full bg-transparent text-sm text-strong placeholder:text-faint focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-md p-1 text-faint hover:bg-surface-hover hover:text-strong"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {items.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-muted">
              No lessons or tools match &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="space-y-1">
              {items.map((item, idx) => {
                const isSelected = idx === clampedIndex;
                if (item.kind === "tool") {
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={() => {
                          router.push(item.href);
                          onClose();
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                          isSelected
                            ? "bg-[#ff4d3d]/15 text-strong"
                            : "text-body hover:bg-surface-hover"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                            <FlaskConical className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-sm font-medium text-strong">
                              {item.title}
                            </p>
                            <p className="text-xs text-muted">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-faint" />
                      </button>
                    </li>
                  );
                }

                const { lesson } = item;
                const progress = getLessonProgress(lesson.slug);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        router.push(item.href);
                        onClose();
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        isSelected
                          ? "bg-[#ff4d3d]/15 text-strong"
                          : "text-body hover:bg-surface-hover"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="font-mono text-xs text-faint">
                          {String(lesson.order).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-sm font-medium text-strong">
                              {lesson.title}
                            </p>
                            {progress.bookmarked ? (
                              <Bookmark className="h-3 w-3 shrink-0 fill-amber-400 text-amber-400" />
                            ) : null}
                          </div>
                          <p className="truncate text-xs text-muted">
                            {lesson.claim}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="hidden items-center gap-1 text-[11px] text-faint sm:inline-flex">
                          <Clock className="h-3 w-3" />
                          {lesson.estimatedMinutes}m
                        </span>
                        {progress.status === "mastered" ? (
                          <Sparkles className="h-4 w-4 text-amber-400" />
                        ) : progress.status === "completed" ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        ) : progress.status === "in_progress" ? (
                          <Circle className="h-4 w-4 text-sky-400" />
                        ) : (
                          <Circle className="h-4 w-4 text-faint" />
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-subtle px-4 py-2 text-[11px] text-faint">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
            <span>Esc Close</span>
          </div>
          <span>{lessons.length} lessons indexed</span>
        </div>
      </div>
    </div>
  );
}

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;
  return <CommandPaletteDialog onClose={onClose} />;
}
