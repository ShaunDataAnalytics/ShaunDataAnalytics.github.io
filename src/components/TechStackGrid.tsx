"use client";

import { Database, ShieldCheck, Workflow, Cpu } from "lucide-react";
import { motion } from "framer-motion";

const stackGroups = [
  {
    title: "Warehouses & Modeling",
    icon: Database,
    accent: "text-indigo-600 dark:text-indigo-400",
    items: ["Snowflake", "BigQuery", "DuckDB", "Kimball Star Schema", "SCD Type 2"],
  },
  {
    title: "Transform & Data Quality",
    icon: ShieldCheck,
    accent: "text-emerald-600 dark:text-emerald-400",
    items: ["dbt Core / Cloud", "SQL Optimization", "Data Contracts", "GitHub CI/CD Tests", "SQLAlchemy 2.0"],
  },
  {
    title: "Pipelines & Orchestration",
    icon: Workflow,
    accent: "text-cyan-600 dark:text-cyan-400",
    items: ["Python", "Apache Airflow", "REST / Wix APIs", "Incremental ELT", "Pandas"],
  },
  {
    title: "Applied AI & BI Delivery",
    icon: Cpu,
    accent: "text-amber-600 dark:text-amber-400",
    items: ["Vertex AI / Gemini", "Redis Vector DB", "FastAPI / Go", "Power BI / Tableau", "Looker Studio"],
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
          Production Toolkit
        </span>
        <h2 className="mt-3 text-3xl font-extrabold text-zinc-900 dark:text-zinc-100 sm:text-4xl">
          Core Data &amp; AI Stack
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stackGroups.map(({ title, icon: Icon, accent, items }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.3 }}
            className="rounded-2xl border border-zinc-200/90 bg-white/85 p-5 shadow-xs backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/70"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <Icon size={20} className={accent} />
              <h3 className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100">
                {title}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 text-xs font-medium font-mono text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
