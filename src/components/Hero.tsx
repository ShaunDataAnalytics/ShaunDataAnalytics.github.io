"use client";

import { motion } from "framer-motion";
import { ArrowDown, Award, Database, FileText, Github, Linkedin, Mail } from "lucide-react";

const proofStats = [
  { value: "5+ Yrs · GT MS", label: "Data & Analytics Engineering" },
  { value: "🏆 2nd Place", label: "GDG Cloud Boston AI Hackathon" },
  { value: "12+ hrs/wk", label: "Manual Ops Reclaimed (0→1 DW)" },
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
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative flex flex-col items-center justify-center pt-12 pb-12 text-center"
    >
      {/* Positioning Pill */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold text-cyan-600 dark:text-cyan-400"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
        </span>
        Data &amp; Analytics Engineer · Boston, MA (US Remote)
      </motion.div>

      {/* Main Headline */}
      <h1 className="mb-4 text-4xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl">
        Shaun Lin
      </h1>

      {/* Subtitle */}
      <p className="mb-7 max-w-2xl text-base text-zinc-600 dark:text-zinc-300 sm:text-lg leading-relaxed">
        Turning messy raw SaaS &amp; event data into tested{" "}
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
          Snowflake, BigQuery &amp; dbt Kimball warehouses
        </span>{" "}
        and zero-hallucination AI incident pipelines.
      </p>

      {/* 3-Metric Proof Strip */}
      <div className="mb-8 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
        {proofStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-zinc-200/80 bg-white/80 px-4 py-3 shadow-xs backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/70"
          >
            <p className="text-base font-extrabold text-cyan-600 dark:text-cyan-400">
              {stat.value}
            </p>
            <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Primary CTA Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.45 }}
        className="mb-7 flex flex-wrap items-center justify-center gap-3"
      >
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-cyan-600/20 transition-all hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400"
        >
          Explore Proof-of-Work
          <ArrowDown size={15} />
        </a>
        <a
          href="/projects/naaap-boston-dw"
          className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-5 py-2.5 text-sm font-bold text-indigo-700 transition-all hover:bg-indigo-500/20 dark:text-indigo-300"
        >
          <Database size={15} />
          0→1 Cloud DW Case Study
        </a>
        <a
          href="mailto:shouyuanlin@gmail.com?subject=Resume%20Request%20%26%20Intro%20%E2%80%94%20Shaun%20Lin"
          className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white/90 px-5 py-2.5 text-sm font-bold text-zinc-800 shadow-xs transition-all hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-zinc-600"
        >
          <FileText size={15} />
          Request Resume / Email
        </a>
      </motion.div>

      {/* Labeled Social Links */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {socialLinks.map(({ href, icon: Icon, label }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            aria-label={label}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white/70 px-3.5 py-2 text-xs font-semibold text-zinc-700 shadow-xs transition-all hover:border-cyan-500/50 hover:text-cyan-600 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-400"
          >
            <Icon size={15} />
            <span>{label}</span>
          </a>
        ))}
        <a
          href="/projects/sentineldesk"
          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-700 transition-all hover:bg-amber-500/20 dark:text-amber-300"
        >
          <Award size={15} />
          <span>SentinelDesk AI</span>
        </a>
      </div>
    </motion.section>
  );
}
