"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { Github, Mail, Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-4 z-50 mx-auto max-w-6xl px-4">
      <div className="flex items-center justify-between rounded-2xl border border-white/20 bg-white/80 px-6 py-3 shadow-lg backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-900/80">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold text-zinc-900 transition-colors hover:text-cyan-600 dark:text-zinc-50 dark:hover:text-cyan-400"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-600 text-white shadow-sm dark:bg-cyan-500">
            <Sparkles size={18} />
          </div>
          <span>Shaun Lin</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/#data-projects"
            className="text-sm font-bold text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 flex items-center gap-1"
          >
            <span>📊</span>
            <span>Data Systems</span>
          </Link>
          <Link
            href="/#ai-projects"
            className="text-sm font-bold text-cyan-600 transition-colors hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300 flex items-center gap-1"
          >
            <span>🤖</span>
            <span>AI Demos</span>
          </Link>
          <Link
            href="/#stack"
            className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            Stack
          </Link>
          <Link
            href="/#timeline"
            className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            Experience
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href="mailto:shouyuanlin@gmail.com?subject=Intro%20%E2%80%94%20Shaun%20Lin"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-cyan-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-cyan-400"
          >
            <Mail size={14} />
            <span>Contact</span>
          </a>
          <a
            href="https://github.com/ShaunDataAnalytics"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg p-2 text-zinc-600 transition-colors hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            aria-label="GitHub Profile"
          >
            <Github size={19} />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
