"use client";

import Link from "next/link";
import { ArrowUpRight, Cpu, Database, ShieldCheck, Workflow } from "lucide-react";
import { motion } from "framer-motion";

const skillProofRows = [
  {
    pillar: "Cloud Warehouses & Dimensional Modeling",
    icon: Database,
    accent: "text-indigo-600 dark:text-indigo-400",
    skills: ["Snowflake", "BigQuery", "DuckDB", "Kimball Star Schema", "SCD Type 2"],
    whereUsed: "NAAAP Boston (0→1 DW) & American Student Assistance",
    proofLink: "/projects/naaap-boston-dw",
    outcome: "Reclaimed 12+ hrs/wk of manual CSV ops, cut dbt build time 20%, accelerated Snowflake queries 30%.",
  },
  {
    pillar: "Transformations, SQL Tuning & Data Quality",
    icon: ShieldCheck,
    accent: "text-emerald-600 dark:text-emerald-400",
    skills: ["dbt Core / Cloud", "SQL Optimization", "Data Contracts", "GitHub CI/CD Tests", "SQLAlchemy 2.0"],
    whereUsed: "Kafene, NAAAP Boston & Olist 100k+ ETL Pipeline",
    proofLink: "/projects/retail-supply-chain-pipeline",
    outcome: "Shifted SQL/Python constraint checks into GitHub CI/CD and verified 100% DF↔SQL key parity.",
  },
  {
    pillar: "Orchestration, APIs & Analytics Delivery",
    icon: Workflow,
    accent: "text-cyan-600 dark:text-cyan-400",
    skills: ["Python", "Apache Airflow", "REST / Wix APIs", "Power BI / DAX", "Tableau / Looker Studio"],
    whereUsed: "NAAAP Boston, ASA & Biogen",
    proofLink: "/#timeline",
    outcome: "Unified 10+ fragmented SaaS sources into governed executive dashboards and automated migrations (-50% manual effort).",
  },
  {
    pillar: "Applied AI & Production Evaluation",
    icon: Cpu,
    accent: "text-amber-600 dark:text-amber-400",
    skills: ["Vertex AI / Gemini", "Redis Vector DB", "PyTorch / DistilBERT", "Go Gateway", "Citation Validation"],
    whereUsed: "SentinelDesk AI (🏆 2nd Place · GDG Cloud Boston)",
    proofLink: "/projects/sentineldesk",
    outcome: "0.894 Type Macro-F1, 87.0% P1 burst recall, <2ms Go PII sanitization, and 100% grounded citations.",
  },
];

export default function TechStackGrid() {
  return (
    <motion.section
      id="stack"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="py-16 scroll-mt-24 border-t border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="mb-10 text-center">
        <span className="rounded-full bg-indigo-500/10 px-3.5 py-1 text-xs font-bold text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400">
          Evidence-Backed Stack
        </span>
        <h2 className="mt-3 text-3xl font-extrabold text-zinc-900 dark:text-zinc-100 sm:text-4xl">
          Skills, and Where I Used Them
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
          Every tool below maps directly to a shipped production pipeline, warehouse, or audited case study.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {skillProofRows.map(({ pillar, icon: Icon, accent, skills, whereUsed, proofLink, outcome }, i) => (
          <motion.div
            key={pillar}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white/90 p-5 shadow-xs backdrop-blur-sm transition-all hover:border-cyan-500/40 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/75"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Icon size={18} className={accent} />
                  <h3 className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100">
                    {pillar}
                  </h3>
                </div>
              </div>

              <div className="mb-4 flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2.5 py-0.5 text-[11.5px] font-medium font-mono text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-100 pt-3 dark:border-zinc-800/80">
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  Shipped At
                </span>
                <Link
                  href={proofLink}
                  className="inline-flex items-center gap-1 text-xs font-bold text-cyan-600 hover:underline dark:text-cyan-400"
                >
                  <span>{whereUsed}</span>
                  <ArrowUpRight size={13} />
                </Link>
              </div>
              <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                {outcome}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
