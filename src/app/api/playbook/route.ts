import { NextResponse } from "next/server";
import { buildPlaybookJson } from "@/lib/agent";

export const dynamic = "force-static";

export function GET() {
  return NextResponse.json(buildPlaybookJson(), {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
