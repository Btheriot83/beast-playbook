import type { Metadata } from "next";
import { FacebookHub } from "@/components/FacebookHub";
import { getLessonsByStage } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Facebook Public Pages & Viral Images (2024–2026)",
  description:
    "How YouTube viral craft crosses over to Facebook Reels, original viral Page images, and Meta's unified 2024–2026 Facebook Content Monetization program.",
};

export default function FacebookPage() {
  const lessons = getLessonsByStage("facebook");
  return <FacebookHub lessons={lessons} />;
}
