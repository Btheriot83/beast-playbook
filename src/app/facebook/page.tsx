import type { Metadata } from "next";
import { FacebookHub } from "@/components/FacebookHub";
import { getLessonsByStage } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Facebook Public Pages & Multi-Page Postiz Operating Hub (2024–2026)",
  description:
    "How YouTube viral craft crosses over to Facebook Reels, original viral Page images, unified Content Monetization, and the Multi-Page Postiz Operating System.",
};

export default function FacebookPage() {
  const fbLessons = getLessonsByStage("facebook");
  const postizLessons = getLessonsByStage("postiz");
  return (
    <FacebookHub facebookLessons={fbLessons} postizLessons={postizLessons} />
  );
}
