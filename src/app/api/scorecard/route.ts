import { NextResponse } from "next/server";
import { SCORECARD_CRITERIA } from "@/lib/curriculum";
import { LIVE_ORIGIN, evaluateScorecardPayload } from "@/lib/agent";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export function GET() {
  return NextResponse.json(
    {
      endpoint: `${LIVE_ORIGIN}/api/scorecard`,
      method: "POST",
      description:
        "Score a draft YouTube video, Facebook Reel, or Page concept against Beast Playbook's 6 pre-flight criteria (1-5 each). Returns total score (/30), readiness grade, weak-spot diagnostics linked to exact lessons, and a clickable pre-filled Creator Lab URL.",
      rubric: SCORECARD_CRITERIA,
      exampleRequest: {
        title: "$1 vs $100 Home Studio Setup (Same Script)",
        concept:
          "Side-by-side perceptual contrast comparing a $1 phone setup to a $100 setup using the exact same hook.",
        thumbnailIdea:
          "Split frame: dim cluttered desk on left vs sharp lit desk on right, 1-second read.",
        facebookRepurposePlan:
          "30s silent-hook 9:16 Reel + 4:5 original side-by-side desk photo post.",
        scores: {
          concept: 5,
          ctr: 4,
          alignment: 5,
          hook: 4,
          retention: 4,
          leverage: 5,
        },
      },
    },
    { headers: CORS_HEADERS }
  );
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Request body must be a JSON object." },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const result = evaluateScorecardPayload(body);
    return NextResponse.json(result, { headers: CORS_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400, headers: CORS_HEADERS }
    );
  }
}
