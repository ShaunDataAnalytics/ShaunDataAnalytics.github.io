"use client";

import { useEffect } from "react";
import Link from "next/link";

const TARGET = "/projects/spatial-metrics-audit";

export default function SpatialReasoningRedirectPage() {
  useEffect(() => {
    window.location.replace(TARGET);
  }, []);

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
      <meta httpEquiv="refresh" content={`0;url=${TARGET}`} />
      <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
        Redirecting
      </p>
      <h1 className="mb-3 text-2xl font-extrabold text-zinc-900 dark:text-zinc-100">
        Moved to Spatial Metrics Audit
      </h1>
      <p className="mb-6 text-sm text-zinc-600 dark:text-zinc-400">
        If you are not redirected automatically, use the link below.
      </p>
      <Link
        href={TARGET}
        className="rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-cyan-500"
      >
        Open Spatial Metrics Audit
      </Link>
    </main>
  );
}
