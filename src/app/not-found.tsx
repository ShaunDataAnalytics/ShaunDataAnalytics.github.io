import Link from "next/link";
import { ArrowLeft, Compass, FolderKanban } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <Navbar />
      <main className="mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
          <Compass size={28} />
        </div>
        <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
          404 · Route Not Found
        </p>
        <h1 className="mb-4 text-3xl font-black tracking-tight sm:text-4xl">
          This page moved or no longer exists.
        </h1>
        <p className="mb-8 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Some case studies were renamed to match their current architecture. Head back to the
          portfolio home or jump straight to the active case studies below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-bold text-zinc-800 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:text-cyan-400"
          >
            <FolderKanban size={16} />
            View Case Studies
          </Link>
        </div>
      </main>
    </div>
  );
}
