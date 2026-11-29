import Link from "next/link";
import { Disclaimer } from "./Disclaimer";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-subtle bg-surface/40">
      <div className="mx-auto max-w-6xl space-y-5 px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#ff4d3d] font-display text-xs font-extrabold text-white">
              BP
            </span>
            <div>
              <p className="font-display text-sm font-bold text-strong">
                Beast Playbook
              </p>
              <p className="text-[11px] text-faint">
                Independent research playbook · 100% local progress
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-5 text-xs font-medium text-muted">
            <Link href="/" className="hover:text-strong transition-colors">
              Playbook
            </Link>
            <Link href="/viral" className="hover:text-strong transition-colors">
              Go Viral
            </Link>
            <Link href="/money" className="hover:text-strong transition-colors">
              Make Money
            </Link>
            <Link
              href="/facebook"
              className="hover:text-strong transition-colors"
            >
              Facebook Pages
            </Link>
            <Link href="/lab" className="hover:text-strong transition-colors">
              Creator Lab
            </Link>
            <Link href="/about" className="hover:text-strong transition-colors">
              About &amp; Sources
            </Link>
            <a
              href="/llms.txt"
              className="font-mono hover:text-strong transition-colors"
            >
              llms.txt
            </a>
            <a
              href="https://github.com/Btheriot83/beast-playbook"
              className="hover:text-strong transition-colors"
              rel="noopener noreferrer"
              target="_blank"
            >
              GitHub
            </a>
          </div>
        </div>
        <div className="border-t border-subtle pt-5">
          <Disclaimer compact />
        </div>
      </div>
    </footer>
  );
}
