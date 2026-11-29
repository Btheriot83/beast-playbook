import { NextResponse } from "next/server";
import { getAllLessons, getLessonBySlug } from "@/lib/lessons";
import { getStageMeta } from "@/lib/curriculum";
import { LIVE_ORIGIN } from "@/lib/agent";

export function generateStaticParams() {
  return getAllLessons().map((l) => ({ slug: l.slug }));
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const lesson = getLessonBySlug(slug);
  if (!lesson) {
    return NextResponse.json(
      { error: "Lesson not found", slug },
      { status: 404, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  }

  const stage = getStageMeta(lesson.stage);
  return NextResponse.json(
    {
      ...lesson,
      moduleNumber: stage.number,
      moduleName: stage.shortName,
      url: `${LIVE_ORIGIN}/lessons/${lesson.slug}`,
      apiUrl: `${LIVE_ORIGIN}/api/lessons/${lesson.slug}`,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
}
