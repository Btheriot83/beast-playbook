import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CreatorLabClient } from "@/components/CreatorLabClient";

export const metadata: Metadata = {
  title: "Creator Lab — Pre-Flight Scorecard & Rule of 100",
  description:
    "Interactive creator tools: score upcoming video ideas against the Beast Playbook before filming and log your Rule of 100 iterations across YouTube and Facebook.",
};

export default function LabPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 text-sm text-muted sm:px-6">
          Loading Creator Lab…
        </div>
      }
    >
      <CreatorLabClient />
    </Suspense>
  );
}
