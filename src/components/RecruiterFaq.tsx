"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "Where are you based, and what is your work authorization?",
    a: "Based in Quincy / Boston, MA (US Remote or Greater Boston hybrid). Fully US-authorized to work without sponsorship, and eligible for Military Spouse noncompetitive federal/MSEP hiring pathways (EO 13473).",
  },
  {
    q: "What have you been focused on since June 2024?",
    a: "Completed my MS in Analytics at Georgia Tech (May 2025) and stepped in as Associate Director of Data Insights & Lead Analytics Engineer at NAAAP Boston (Jan 2025–Present), where I built the chapter's first BigQuery + dbt Kimball warehouse from scratch and lead a volunteer DE team with Kanban, Git PR reviews, and Open Data Contracts.",
  },
  {
    q: "What is your core data and analytics stack?",
    a: "Snowflake, BigQuery, dbt Core/Cloud, Kimball dimensional modeling (Star Schema, SCD Type 2, Dual-Track Facts), Python, DuckDB, Power BI, Looker Studio, Tableau, SQL performance tuning, and GitHub CI/CD data quality tests, plus Vertex AI, Redis Vector, and Go for applied AI demos.",
  },
  {
    q: "How do you prevent broken data from silently reaching executive dashboards?",
    a: "Shift-left governance: Open Data Contracts on raw sources, deterministic fallback rules with audit lineage flags, 8-row DuckDB golden edge-case test fixtures before PR merge, and automated two-way DataFrame-to-SQL distinct-key reconciliation.",
  },
  {
    q: "Are you looking for full-time roles or short-term sprints?",
    a: "Primarily targeting full-time Data Engineer, Analytics Engineer, and BI / Data Analytics Engineer roles. Selectively open to fixed-scope 2-week dbt/warehouse and KPI cleanup sprints for Seed to Series B teams.",
  },
];

export default function RecruiterFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-16 scroll-mt-24 border-t border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="mb-10 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3.5 py-1 text-xs font-bold text-cyan-600 dark:bg-cyan-400/10 dark:text-cyan-400">
          <HelpCircle size={13} />
          Quick Answers
        </span>
        <h2 className="mt-3 text-3xl font-extrabold text-zinc-900 dark:text-zinc-100 sm:text-4xl">
          Hiring Manager FAQ
        </h2>
      </div>

      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/90 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/75"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-zinc-900 transition-colors hover:text-cyan-600 dark:text-zinc-100 dark:hover:text-cyan-400"
              >
                <span>{item.q}</span>
                {isOpen ? (
                  <ChevronUp size={16} className="shrink-0 text-cyan-500" />
                ) : (
                  <ChevronDown size={16} className="shrink-0 text-zinc-400" />
                )}
              </button>
              {isOpen && (
                <div className="border-t border-zinc-100 px-5 py-3.5 text-xs leading-relaxed text-zinc-600 dark:border-zinc-800/80 dark:text-zinc-300 sm:text-sm">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
