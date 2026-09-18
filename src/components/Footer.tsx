import Link from "next/link";
import { Disclaimer } from "./Disclaimer";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-800/80">
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-10 sm:px-6">
        <Disclaimer compact />
        <div className="flex flex-wrap gap-4 text-xs text-zinc-500">
          <Link href="/viral" className="hover:text-zinc-300">
            Go viral
          </Link>
          <Link href="/money" className="hover:text-zinc-300">
            Make money
          </Link>
          <Link href="/about" className="hover:text-zinc-300">
            About & sources
          </Link>
          <a
            href="https://github.com/Btheriot83/beast-playbook"
            className="hover:text-zinc-300"
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </a>
        </div>
        <p className="text-[11px] text-zinc-600">
          Independent research playbook for Btheriot83. Read the primary
          sources.
        </p>
      </div>
    </footer>
  );
}
