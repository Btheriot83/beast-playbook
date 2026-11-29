"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Sun,
  Moon,
  Database,
  Flame,
  Menu,
  X,
} from "lucide-react";
import { useProgress } from "@/lib/progress";
import { useTheme } from "@/lib/theme";
import { CommandPalette } from "./CommandPalette";
import { BackupModal } from "./BackupModal";

const NAV_LINKS = [
  { href: "/", label: "The Course" },
  { href: "/facebook", label: "Facebook Guide" },
  { href: "/lab", label: "Creator Lab" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const { stats, isHydrated } = useProgress();
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const pct = isHydrated ? stats.percentComplete : 0;
  const doneCount = isHydrated ? stats.completedCount : 0;
  const streak = isHydrated ? stats.currentStreak : 0;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-subtle bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Left: Brand + Primary Nav */}
          <div className="flex items-center gap-6">
            <Link href="/" className="group flex items-center gap-2.5">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[#ff4d3d] font-display text-sm font-extrabold tracking-tighter text-white shadow-[0_0_20px_rgba(255,77,61,0.35)] transition-transform group-hover:scale-105">
                BP
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[15px] font-bold tracking-tight text-strong">
                  Beast Playbook
                </span>
                <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  Field Manual
                </span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                      active
                        ? "bg-surface-muted text-strong"
                        : "text-muted hover:text-strong"
                    }`}
                  >
                    {link.label}
                    {active ? (
                      <span className="absolute inset-x-3 -bottom-[13px] h-[2px] rounded-full bg-[#ff4d3d]" />
                    ) : null}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Progress + Utilities */}
          <div className="flex items-center gap-2">
            <Link
              href="/"
              title="Overall curriculum mastery"
              className="hidden items-center gap-2.5 rounded-full border border-subtle bg-surface px-3 py-1.5 text-xs transition hover:border-strong sm:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d3d] shadow-[0_0_8px_#ff4d3d]" />
              <span className="font-mono text-[11px] font-semibold text-strong">
                {doneCount}/{stats.totalLessons}
              </span>
              <span className="h-1.5 w-10 overflow-hidden rounded-full bg-surface-hover">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-[#ff4d3d] via-[#f5a623] to-[#10b981] transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </span>
              <span className="font-mono text-[11px] text-faint">{pct}%</span>
              {streak > 0 ? (
                <span className="inline-flex items-center gap-0.5 border-l border-subtle pl-2 font-mono text-[11px] font-semibold accent-gold-text">
                  <Flame className="h-3 w-3" />
                  {streak}d
                </span>
              ) : null}
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-subtle bg-surface px-2.5 py-1.5 text-xs font-medium text-muted transition hover:border-strong hover:text-strong"
              aria-label="Search lessons (Command K)"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-subtle bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] text-faint sm:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setBackupOpen(true)}
              aria-label="Progress backup and export"
              title="Export / Import JSON backup"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-subtle bg-surface text-muted transition hover:border-strong hover:text-strong"
            >
              <Database className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-subtle bg-surface text-muted transition hover:border-strong hover:text-strong"
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-subtle bg-surface text-muted transition hover:border-strong hover:text-strong lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen ? (
          <div className="border-t border-subtle bg-surface px-4 py-4 lg:hidden">
            <div className="mb-3 flex items-center justify-between rounded-xl border border-subtle bg-surface-muted px-3.5 py-2.5 text-xs">
              <span className="text-muted">Playbook mastery</span>
              <span className="font-mono font-semibold text-strong">
                {doneCount}/{stats.totalLessons} ({pct}%)
              </span>
            </div>
            <nav className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                      active
                        ? "accent-viral-bg border"
                        : "text-body hover:bg-surface-hover"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        ) : null}

        {/* Ultra-thin studio progress bar */}
        <div className="h-[2px] w-full bg-transparent">
          <div
            className="h-full bg-gradient-to-r from-[#ff4d3d] via-[#f5a623] to-[#10b981] transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </header>

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      <BackupModal open={backupOpen} onClose={() => setBackupOpen(false)} />
    </>
  );
}
