"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowDown,
  Award,
  Database,
  FileText,
  Github,
  Linkedin,
  Mail,
  MessageSquareText,
  Play,
  Send,
} from "lucide-react";
import EvidenceBadge from "./EvidenceBadge";
import { useAskShaun } from "./AskShaunProvider";
import { ASK_SUGGESTION_CHIPS } from "@/lib/askIndex";
import type { EvidenceLabel } from "@/data";

type ProofRow = {
  cells: string[];
  source: string;
  labels: EvidenceLabel[];
  href?: string;
};

type WorksheetTab = {
  id: string;
  filename: string;
  engine: string;
  sql: string;
  columns: string[];
  rows: ProofRow[];
};

const heroFacts = [
  { label: "Core Stack", value: "Snowflake · BigQuery · dbt · Python" },
  { label: "Modeling", value: "Kimball Star Schema · SCD Type 2 · Contracts" },
  { label: "Location", value: "Quincy / Boston, MA (US Remote)" },
  { label: "Availability", value: "FT DE / AE · US-Authorized (No Visa)" },
];

const worksheetTabs: WorksheetTab[] = [
  {
    id: "impact",
    filename: "impact_kpis.sql",
    engine: "snowflake · mart_impact",
    sql: `SELECT project, measured_outcome, source_type
FROM mart_career_proof
ORDER BY impact_rank ASC;`,
    columns: ["project", "measured_outcome", "evidence"],
    rows: [
      {
        cells: ["NAAAP Boston (0->1 DW)", "12+ hrs/wk saved · 10x vol"],
        source: "volunteer warehouse",
        labels: ["CASE STUDY", "NO PUBLIC REPO"],
        href: "/projects/naaap-boston-dw",
      },
      {
        cells: ["ASA (Snowflake/dbt)", "8-10 min -> <15 sec · -80% tickets"],
        source: "employer case study",
        labels: ["CASE STUDY", "NO PUBLIC REPO"],
        href: "/projects/asa-snowflake-dbt",
      },
      {
        cells: ["SentinelDesk AI", "2nd Place · citation presence enforced"],
        source: "hackathon eval",
        labels: ["LIVE DEMO", "EVAL-SCORED"],
        href: "/projects/sentineldesk",
      },
    ],
  },
  {
    id: "profile",
    filename: "profile.sql",
    engine: "bigquery · prod",
    sql: `SELECT name, role, location, credentials
FROM portfolio.shaun_lin
WHERE ready_to_ship = TRUE;`,
    columns: ["name", "role", "evidence"],
    rows: [
      {
        cells: ["Shaun Lin", "Data & Analytics Engineer (5+ yrs)"],
        source: "GT MS Analytics · PL-300",
        labels: ["CASE STUDY"],
        href: "/#timeline",
      },
      {
        cells: ["Quincy / Boston, MA", "US Remote or Boston Hybrid"],
        source: "US-authorized · EO 13473",
        labels: ["CASE STUDY"],
        href: "/#faq",
      },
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
    columns: ["test_suite", "assertion", "evidence"],
    rows: [
      {
        cells: ["grain_purity", "fct_subscriptions unique(sub_sk) · PASS"],
        source: "volunteer warehouse",
        labels: ["CASE STUDY", "NO PUBLIC REPO"],
        href: "/#bi-explorer",
      },
      {
        cells: ["golden_fixtures", "duckdb 8-row edge-case suite · PASS (8/8)"],
        source: "volunteer warehouse",
        labels: ["CASE STUDY", "NO PUBLIC REPO"],
        href: "/projects/naaap-boston-dw",
      },
      {
        cells: ["citation_validator", "cited_tkt_ids subset of retrieved · eval linked"],
        source: "hackathon eval",
        labels: ["LIVE DEMO", "EVAL-SCORED"],
        href: "/projects/sentineldesk",
      },
    ],
  },
];

const socialLinks = [
  { href: "https://github.com/ShaunDataAnalytics", icon: Github, label: "GitHub" },
  { href: "https://www.linkedin.com/in/shaundataanalytics/", icon: Linkedin, label: "LinkedIn" },
  {
    href: "mailto:shouyuanlin@gmail.com?subject=Data%20%2F%20Analytics%20Engineering%20Chat%20-%20Shaun%20Lin",
    icon: Mail,
    label: "Email",
  },
];

export default function Hero() {
  const [activeTabId, setActiveTabId] = useState<string>("impact");
  const [heroQuestion, setHeroQuestion] = useState<string>("");
  const { openAsk } = useAskShaun();

  const activeTab = worksheetTabs.find((t) => t.id === activeTabId) ?? worksheetTabs[0];

  const handleHeroAsk = (e: FormEvent) => {
    e.preventDefault();
    if (!heroQuestion.trim()) {
      openAsk();
      return;
    }
    openAsk(heroQuestion);
    setHeroQuestion("");
  };

  return (
    <section className="relative grid min-w-0 items-start gap-8 pt-8 pb-12 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-10 lg:pb-14">
      {/* Left Column: Thesis H1 + 2x2 Fact Grid + CTAs + Ask Input */}
      <div className="min-w-0 text-left lg:col-span-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-bold text-cyan-700 dark:text-cyan-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500" />
          </span>
          Shaun Lin · Quincy / Boston, MA (US Remote)
        </div>

        <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-cyan-700 dark:text-cyan-400">
          Data &amp; Analytics Engineer · 5+ Yrs · GT MS Analytics
        </p>
        <h1 className="mb-5 text-3xl font-black leading-[1.08] tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
          I build data warehouses &amp; AI pipelines that{" "}
          <span className="text-cyan-600 dark:text-cyan-400">prove their numbers.</span>
        </h1>

        {/* 2x2 Scannable Fact Grid */}
        <div className="mb-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {heroFacts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-xl border border-zinc-200/90 bg-white/85 px-3.5 py-2.5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/75"
            >
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                {fact.label}
              </p>
              <p className="mt-0.5 text-xs font-bold text-zinc-800 dark:text-zinc-100">
                {fact.value}
              </p>
            </div>
          ))}
        </div>

        {/* Primary CTA Buttons */}
        <div className="mb-5 flex flex-wrap items-center gap-2.5">
          <a
            href="#bi-explorer"
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-cyan-600/20 transition-all hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400"
          >
            Inspect the Numbers
            <ArrowDown size={15} />
          </a>
          <a
            href="/projects/naaap-boston-dw"
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 text-sm font-bold text-indigo-700 transition-all hover:bg-indigo-500/20 dark:text-indigo-300"
          >
            <Database size={15} />
            0-&gt;1 Cloud DW
          </a>
          <a
            href="/Shaun Lin - Data Analytics Engineer Resume.pdf"
            download="Shaun Lin - Data Analytics Engineer Resume.pdf"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white/90 px-4 py-2.5 text-sm font-bold text-zinc-800 shadow-xs transition-all hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-zinc-600"
          >
            <FileText size={15} />
            Resume PDF
          </a>
        </div>

        {/* Citation-Gated Hero Ask Input + Suggestion Chips */}
        <div className="mb-5 rounded-2xl border border-zinc-200/90 bg-white/90 p-3 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/75">
          <form onSubmit={handleHeroAsk} className="flex items-center gap-2">
            <MessageSquareText size={16} className="shrink-0 text-cyan-600 dark:text-cyan-400" />
            <input
              type="text"
              value={heroQuestion}
              onChange={(e) => setHeroQuestion(e.target.value)}
              placeholder="Ask me anything about my work..."
              aria-label="Ask me anything about my work"
              className="min-w-0 flex-1 bg-transparent text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100 sm:text-sm"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-cyan-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-cyan-400"
            >
              <Send size={12} />
              <span>Ask</span>
            </button>
          </form>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {ASK_SUGGESTION_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => openAsk(chip)}
                className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-semibold text-zinc-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:text-cyan-400"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Labeled Social + Award Links */}
        <div className="flex flex-wrap items-center gap-2">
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
          <Link
            href="/projects/sentineldesk"
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 transition-all hover:bg-amber-500/20 dark:text-amber-300"
          >
            <Award size={14} />
            <span>GDG Cloud 2nd Place</span>
          </Link>
        </div>
      </div>

      {/* Right Column: Interactive SQL/dbt Proof Worksheet */}
      <div className="min-w-0 lg:col-span-6">
        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-left shadow-2xl">
          {/* Worksheet Top Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/90 px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {worksheetTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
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
          <div className="border-b border-zinc-800/90 px-4 py-3 font-mono text-xs leading-relaxed text-cyan-200">
            <pre className="overflow-x-auto whitespace-pre-wrap">{activeTab.sql}</pre>
          </div>

          {/* Query Result Grid with Evidence Badges + Source Tags */}
          <div className="bg-zinc-950/90 px-4 py-3">
            <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              <span>Query Output ({activeTab.rows.length} rows)</span>
              <span className="text-emerald-400">evidence-labeled proof</span>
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
                    <tr key={rIdx} className="align-top hover:bg-zinc-900/50">
                      <td className="px-2.5 py-2 font-semibold text-zinc-100">
                        {row.href ? (
                          <Link href={row.href} className="hover:text-cyan-300 hover:underline">
                            {row.cells[0]}
                          </Link>
                        ) : (
                          row.cells[0]
                        )}
                      </td>
                      <td className="px-2.5 py-2">
                        <div className="font-semibold text-emerald-300">{row.cells[1]}</div>
                        <div className="mt-0.5 text-[10px] text-zinc-400">
                          source: {row.source}
                        </div>
                      </td>
                      <td className="px-2.5 py-2">
                        <div className="flex flex-wrap gap-1">
                          {row.labels.map((lbl) => (
                            <EvidenceBadge key={lbl} label={lbl} compact darkSurface />
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Evidence Standard Line */}
            <p className="mt-3 border-t border-zinc-800/80 pt-2.5 text-[11px] leading-relaxed text-zinc-400">
              <strong className="font-mono uppercase tracking-wider text-zinc-300">
                Evidence standard:
              </strong>{" "}
              Labels mean exactly what they say. Private work shows method and outcome, not code.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
