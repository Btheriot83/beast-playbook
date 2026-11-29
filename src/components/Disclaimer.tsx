import Link from "next/link";
import { SITE } from "@/lib/site";

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <p className="text-xs leading-relaxed text-faint">
        Unofficial educational synthesis. Not affiliated with or endorsed by
        MrBeast, Beast Industries, or Meta.{" "}
        <Link
          href="/about"
          className="text-muted underline underline-offset-4 hover:text-strong transition-colors"
        >
          Full disclaimer &amp; source rules
        </Link>
      </p>
    );
  }

  return (
    <aside className="rounded-2xl border border-subtle bg-surface px-5 py-4 text-xs leading-relaxed">
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] accent-gold-text">
        Editorial Disclaimer
      </p>
      <p className="mt-1.5 text-muted">{SITE.disclaimer}</p>
    </aside>
  );
}
