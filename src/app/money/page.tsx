import type { Metadata } from "next";
import { TrackView } from "@/components/TrackView";
import { getLessonsByCategory } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Make money",
  description:
    "Sourced lessons on reinvestment, content as CAC, Feastables, monetization layers, Facebook Public Page Content Monetization, and audience trust.",
};

export default function MoneyPage() {
  const lessons = getLessonsByCategory("money");

  return (
    <TrackView
      category="money"
      eyebrow="Track 02 · Make money"
      title="Beyond single-platform RPM"
      description="Reinvest into content, treat videos as customer acquisition, stack ads and sponsors with owned products, protect trust, and monetize clean Public Pages via Meta's 2024–2026 Content Monetization program. Feastables / Beast Industries figures come from Bloomberg, The Verge, and Fortune reporting on private investor materials — treat as reported estimates."
      lessons={lessons}
    />
  );
}
