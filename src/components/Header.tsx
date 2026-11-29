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
  { href: "/", label: "Curriculum" },
  { href: "/viral", label: "Go viral" },
  { href: "/money", label: "Make money" },
  { href: "/facebook", label: "Facebook" },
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
      <header className="sticky top-0 z-40 border-b border-subtle bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-4">
            <Link href="/" className="group flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/40 bg-gradient-to-br from-violet-500/25 via-violet-500/10 to-emerald-500/20 font-mono text-xs font-bold text-violet-300 shadow-sm">
                BP
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-semibold tracking-tight text-strong group-hover:text-violet-300 transition-colors">
                  Beast Playbook
                </span>
                <span className="text-[10px] text-faint">
                  Sourced · Trackable
                </span>
              </span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-surface-muted text-strong"
                        : "text-muted hover:bg-surface-hover hover:text-strong"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            {/* Compact Live Progress Pill */}
            <Link
              href="/"
              title="Overall playbook completion"
              className="hidden items-center gap-2 rounded-full border border-subtle bg-surface px-2.5 py-1 text-xs transition hover:border-strong sm:inline-flex"
            >
              <span className="h-1.5 w-12 overflow-hidden rounded-full bg-surface-hover">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-violet-500 to-emerald-400 transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </span>
              <span className="font-mono text-[11px] font-medium text-strong">
                {doneCount}/{stats.totalLessons}
              </span>
              <span className="text-[11px] text-faint">{pct}%</span>
              {streak > 0 ? (
                <span className="inline-flex items-center gap-0.5 border-l border-subtle pl-1.5 font-mono text-[11px] text-amber-400">
                  <Flame className="h-3 w-3" />
                  {streak}
                </span>
              ) : null}
            </Link>

            {/* Cmd+K Search Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-subtle bg-surface px-2.5 py-1.5 text-xs text-muted transition hover:border-strong hover:text-strong"
              aria-label="Search lessons (Command K)"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-subtle bg-surface-muted px-1 py-0.5 font-mono text-[10px] text-faint sm:inline">
                ⌘K
              </kbd>
            </button>

            {/* Backup Button */}
            <button
              type="button"
              onClick={() => setBackupOpen(true)}
              aria-label="Progress backup and export"
              title="Export / Import progress JSON"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-subtle bg-surface text-muted transition hover:border-strong hover:text-strong"
            >
              <Database className="h-3.5 w-3.5" />
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark or light theme"
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-subtle bg-surface text-muted transition hover:border-strong hover:text-strong"
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>

            {/* Mobile Nav Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-subtle bg-surface text-muted transition hover:border-strong hover:text-strong md:hidden"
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
          <div className="border-t border-subtle bg-surface px-4 py-3 md:hidden">
            <div className="mb-3 flex items-center justify-between rounded-xl border border-subtle bg-surface-muted px-3 py-2 text-xs">
              <span className="text-muted">Playbook progress</span>
              <span className="font-mono font-medium text-strong">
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
                    className={`rounded-lg px-3 py-2 text-xs font-medium ${
                      active
                        ? "bg-violet-500/15 text-violet-300"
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

        {/* Thin global completion line */}
        <div className="h-[2px] w-full bg-surface-muted">
          <div
            className="h-full bg-gradient-to-r from-violet-500 via-sky-400 to-emerald-400 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </header>

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      <BackupModal open={backupOpen} onClose={() => setBackupOpen(false)} />
    </>
  );
}
