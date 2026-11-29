import Link from "next/link";
import { SITE } from "@/lib/site";

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <p className="text-xs leading-relaxed text-faint">
        Unofficial educational playbook. Not affiliated with or endorsed by
        MrBeast / Beast Industries.{" "}
        <Link
          href="/about"
          className="underline underline-offset-2 hover:text-strong transition-colors"
        >
          Full disclaimer
        </Link>
      </p>
    );
  }

  return (
    <aside className="rounded-xl border border-amber-500/25 bg-amber-500/5 px-4 py-3 text-sm leading-relaxed">
      <p className="font-medium text-amber-200/90">Disclaimer</p>
      <p className="mt-1 text-muted">{SITE.disclaimer}</p>
    </aside>
  );
}
