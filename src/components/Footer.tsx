import Link from "next/link";
import { Disclaimer } from "./Disclaimer";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-subtle">
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-10 sm:px-6">
        <Disclaimer compact />
        <div className="flex flex-wrap gap-4 text-xs text-faint">
          <Link href="/" className="hover:text-strong transition-colors">
            Curriculum
          </Link>
          <Link href="/viral" className="hover:text-strong transition-colors">
            Go viral
          </Link>
          <Link href="/money" className="hover:text-strong transition-colors">
            Make money
          </Link>
          <Link href="/facebook" className="hover:text-strong transition-colors">
            Facebook Pages
          </Link>
          <Link href="/lab" className="hover:text-strong transition-colors">
            Creator Lab
          </Link>
          <Link href="/about" className="hover:text-strong transition-colors">
            About &amp; sources
          </Link>
          <a
            href="https://github.com/Btheriot83/beast-playbook"
            className="hover:text-strong transition-colors"
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </a>
        </div>
        <p className="text-[11px] text-faint">
          Independent research playbook for Brandon Theriot (Btheriot83).
          Progress &amp; notes stay 100% local in your browser. Read the primary
          sources.
        </p>
      </div>
    </footer>
  );
}
