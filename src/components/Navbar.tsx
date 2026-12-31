"use client";

import { useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { FileText, Github, Mail, Menu, Sparkles, X } from "lucide-react";

const navLinks = [
  { href: "/#bi-explorer", label: "Explorer" },
  { href: "/#data-projects", label: "Data Systems" },
  { href: "/#ai-projects", label: "AI Demos" },
  { href: "/#stack", label: "Stack" },
  { href: "/#timeline", label: "Experience" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 mx-auto max-w-6xl px-4">
      <div className="rounded-2xl border border-white/20 bg-white/80 px-4 py-3 shadow-lg backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-900/80 sm:px-6">
        <div className="flex items-center justify-between gap-3">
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
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <a
              href="/Shaun Lin - Data Analytics Engineer Resume.pdf"
              download="Shaun Lin - Data Analytics Engineer Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-bold text-zinc-800 transition-colors hover:border-cyan-500/50 hover:text-cyan-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            >
              <FileText size={14} />
              <span>Download Resume</span>
            </a>
            <a
              href="mailto:shouyuanlin@gmail.com?subject=Intro%20-%20Shaun%20Lin"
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
            <button
              type="button"
              className="rounded-lg p-2 text-zinc-700 hover:bg-zinc-200/70 md:hidden dark:text-zinc-200 dark:hover:bg-zinc-800"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="mt-3 grid gap-1 border-t border-zinc-200 pt-3 md:hidden dark:border-zinc-800">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="/Shaun Lin - Data Analytics Engineer Resume.pdf"
              download="Shaun Lin - Data Analytics Engineer Resume.pdf"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Download Resume
            </a>
            <a
              href="mailto:shouyuanlin@gmail.com?subject=Intro%20-%20Shaun%20Lin"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Contact
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
