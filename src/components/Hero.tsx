"use client";

import { useState } from "react";
import { ArrowDown, Award, Database, FileText, Github, Linkedin, Mail, Play } from "lucide-react";

type WorksheetTab = {
  id: string;
  filename: string;
  engine: string;
  sql: string;
  columns: string[];
  rows: string[][];
};

const worksheetTabs: WorksheetTab[] = [
  {
    id: "profile",
    filename: "profile.sql",
    engine: "bigquery · prod",
    sql: `SELECT name, role, location, stack, status
FROM portfolio.shaun_lin
WHERE ready_to_ship = TRUE;`,
    columns: ["name", "role", "location", "status"],
    rows: [
      ["Shaun Lin", "Data & Analytics Engineer", "Quincy / Boston, MA (US Remote)", "5+ yrs · GT MS Analytics"],
    ],
  },
  {
    id: "impact",
    filename: "impact_kpis.sql",
    engine: "snowflake · mart_impact",
    sql: `SELECT project, primary_lever, measured_outcome
FROM mart_career_proof
ORDER BY impact_rank ASC;`,
    columns: ["project", "primary_lever", "measured_outcome"],
    rows: [
      ["NAAAP Boston (0→1 DW)", "BigQuery + dbt Kimball", "12+ hrs/wk saved · 10× vol"],
      ["SentinelDesk AI", "Go PII + DistilBERT + Redis", "2nd Place · citation-gated"],
      ["ASA (Snowflake/dbt)", "dbt marts + SQL tuning", "8–10 min → <15 sec"],
    ],
  },
  {
    id: "tests",
    filename: "dbt_tests.sql",
    engine: "duckdb · ci_gate",
    sql: `-- Shift-left CI gate: catch broken dashboards before merge
SELECT test_suite, assertion, status
FROM ci_data_contracts
WHERE branch = 'main';`,
    columns: ["test_suite", "assertion", "status"],
    rows: [
      ["grain_purity", "fct_subscriptions unique(sub_sk)", "✓ PASS"],
      ["golden_fixtures", "duckdb 8-row edge-case suite", "✓ PASS (8/8)"],
      ["citation_validator", "cited_tkt_ids ⊆ retrieved_precedents", "✓ PASS (eval-gated)"],
    ],
  },
];

const socialLinks = [
  { href: "https://github.com/ShaunDataAnalytics", icon: Github, label: "GitHub" },
  { href: "https://www.linkedin.com/in/shaundataanalytics/", icon: Linkedin, label: "LinkedIn" },
  {
    href: "mailto:shouyuanlin@gmail.com?subject=Data%20%2F%20Analytics%20Engineering%20Chat%20%E2%80%94%20Shaun%20Lin",
    icon: Mail,
    label: "Email",
  },
];

export default function Hero() {
  const [activeTabId, setActiveTabId] = useState<string>("impact");
  const activeTab = worksheetTabs.find((t) => t.id === activeTabId) ?? worksheetTabs[0];

  return (
    <section className="relative grid min-w-0 items-center gap-10 pt-10 pb-14 lg:grid-cols-12">
      {/* Left Column: Thesis H1 + Identity + CTAs */}
      <div className="min-w-0 text-left lg:col-span-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-bold text-cyan-700 dark:text-cyan-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          Shaun Lin · Quincy / Boston, MA (US Remote)
        </div>

        {/* Thesis H1 (Wen Yuan Pattern) */}
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-cyan-700 dark:text-cyan-400">
          Data &amp; Analytics Engineer
        </p>
        <h1 className="mb-4 text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl leading-[1.08]">
          I build data warehouses &amp; AI pipelines that{" "}
          <span className="text-cyan-600 dark:text-cyan-400">prove their numbers.</span>
        </h1>

        <p className="mb-6 text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
          I&apos;m <strong className="text-zinc-900 dark:text-zinc-100">Shaun Lin</strong>, a Data &amp; Analytics Engineer
          (5+ yrs, Georgia Tech MS Analytics). I turn messy SaaS and event data into tested{" "}
          <span className="font-semibold text-zinc-800 dark:text-zinc-100">
            Snowflake, BigQuery &amp; dbt Kimball models
          </span>{" "}
          and citation-gated, eval-scored AI triage systems.
        </p>

        {/* Primary CTA Buttons */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-cyan-600/20 transition-all hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400"
          >
            Explore Proof-of-Work
            <ArrowDown size={15} />
          </a>
          <a
            href="/projects/naaap-boston-dw"
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 text-sm font-bold text-indigo-700 transition-all hover:bg-indigo-500/20 dark:text-indigo-300"
          >
            <Database size={15} />
            0→1 Cloud DW
          </a>
          <a
            href="/Shaun Lin - Data Analytics Engineer Resume.pdf"
            download="Shaun Lin - Data Analytics Engineer Resume.pdf"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white/90 px-4 py-2.5 text-sm font-bold text-zinc-800 shadow-xs transition-all hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-zinc-600"
          >
            <FileText size={15} />
            Download Resume
          </a>
        </div>

        {/* Labeled Social + Award Links */}
        <div className="flex flex-wrap items-center gap-2.5">
          {socialLinks.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white/75 px-3 py-1.5 text-xs font-semibold text-zinc-700 shadow-xs transition-all hover:border-cyan-500/50 hover:text-cyan-600 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
            >
              <Icon size={14} />
              <span>{label}</span>
            </a>
          ))}
          <a
            href="/projects/sentineldesk"
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 transition-all hover:bg-amber-500/20 dark:text-amber-300"
          >
            <Award size={14} />
            <span>GDG Cloud 2nd Place</span>
          </a>
        </div>
      </div>

      {/* Right Column: Interactive SQL/dbt Worksheet (David Merilus Pattern) */}
      <div className="min-w-0 lg:col-span-6">
        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-left shadow-2xl">
          {/* Worksheet Top Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/90 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              {worksheetTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    activeTab.id === tab.id
                      ? "bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/40"
                      : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                  }`}
                >
                  {tab.filename}
                </button>
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-emerald-400">
              <Play size={10} className="fill-emerald-400" />
              {activeTab.engine}
            </span>
          </div>

          {/* SQL Code Area */}
          <div className="border-b border-zinc-800/90 px-4 py-3.5 font-mono text-xs leading-relaxed text-cyan-200">
            <pre className="overflow-x-auto whitespace-pre-wrap">{activeTab.sql}</pre>
          </div>

          {/* Query Result Grid */}
          <div className="bg-zinc-950/90 px-4 py-3">
            <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              <span>Query Output ({activeTab.rows.length} rows)</span>
              <span className="text-emerald-400">static proof table</span>
            </div>
            <div className="overflow-x-auto rounded-lg border border-zinc-800/80">
              <table className="w-full text-left font-mono text-[11px]">
                <thead>
                  <tr className="border-b border-zinc-800 bg-zinc-900/70 text-zinc-400">
                    {activeTab.columns.map((col) => (
                      <th key={col} className="px-2.5 py-1.5 font-semibold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60 text-zinc-200">
                  {activeTab.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-zinc-900/50">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-2.5 py-1.5 ${
                            cIdx === row.length - 1
                              ? "font-semibold text-emerald-300"
                              : cIdx === 0
                              ? "font-semibold text-zinc-100"
                              : "text-zinc-300"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
