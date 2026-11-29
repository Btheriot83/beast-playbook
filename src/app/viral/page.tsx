import type { Metadata } from "next";
import { TrackView } from "@/components/TrackView";
import { getLessonsByCategory } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Go viral",
  description:
    "Sourced MrBeast & 2024–2026 cross-platform lessons on CTR, AVD/AVP, packaging, hooks, viral Facebook Page images, and the Rule of 100.",
};

export default function ViralPage() {
  const lessons = getLessonsByCategory("viral");

  return (
    <TrackView
      category="viral"
      eyebrow="Track 01 · Go viral"
      title="Packaging, hooks, and the volume→quality loop"
      description="Lessons drawn from Jimmy's public advice, the attributed production handbook, Chucky Appleby's YouTube thumbnail interview, and 2024–2026 Meta creator updates on Facebook Reels and viral Page images."
      lessons={lessons}
    />
  );
}
