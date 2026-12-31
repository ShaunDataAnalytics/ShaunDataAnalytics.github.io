"use client";

import { ArrowRight, ExternalLink, Github, MessageSquareText, Star } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/data";
import EvidenceBadge from "./EvidenceBadge";
import { useAskShaun } from "./AskShaunProvider";

type ProjectCardProps = {
  project: Project & { stars?: number | null };
  index: number;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const { openAsk } = useAskShaun();

  const caseStudyLink = (
    <Link
      href={`/projects/${project.slug}`}
      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-bold text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-200 dark:hover:bg-zinc-700"
    >
      <span>Case Study</span>
      <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );

  const liveDemoLink =
    project.demoUrl != null && project.demoUrl !== "" ? (
      <a
        href={project.demoUrl}
        target={project.demoUrl.startsWith("http") ? "_blank" : undefined}
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400"
        title="Open Live Interactive Demo"
      >
        <ExternalLink size={13} />
        <span>Live Demo</span>
      </a>
    ) : null;

  const askButton = (
    <button
      type="button"
      onClick={() => openAsk(`Tell me about ${project.title}`, project.slug)}
      className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold text-cyan-700 transition-colors hover:bg-cyan-500/20 dark:text-cyan-300"
      title={`Ask about ${project.title}`}
    >
      <MessageSquareText size={13} />
      <span>Ask about this</span>
    </button>
  );

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/95 shadow-sm backdrop-blur-md transition-all hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-zinc-800 dark:bg-zinc-900/75 dark:hover:border-cyan-500/40">
      <div>
        {/* Architecture Thumbnail Banner */}
        {project.thumbnail && (
          <Link
            href={`/projects/${project.slug}`}
            className="block overflow-hidden border-b border-zinc-200/80 bg-zinc-950 dark:border-zinc-800"
          >
            <img
              src={project.thumbnail}
              alt={`${project.title} architecture diagram`}
              className="aspect-[16/8.4] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
              loading="lazy"
            />
          </Link>
        )}

        <div className="p-4 pb-4 sm:p-6 sm:pb-4">
          {/* Keith Evidence Labels Row */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {project.evidenceLabels.map((lbl) => (
                <EvidenceBadge key={lbl} label={lbl} />
              ))}
            </div>
            {project.stars != null && project.stars > 0 && (
              <div className="flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                <Star size={13} className="fill-amber-400 text-amber-400" />
                <span>{project.stars}</span>
              </div>
            )}
          </div>

          {/* Category + Source Tag */}
          <div className="mb-2 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
            <span className="text-cyan-700 dark:text-cyan-400">{project.category}</span>
            <span className="text-zinc-300 dark:text-zinc-700">·</span>
            <span className="font-mono text-zinc-500 dark:text-zinc-400">
              source: {project.kpiSource}
            </span>
          </div>

          {/* Title */}
          <Link href={`/projects/${project.slug}`}>
            <h3 className="mb-2 text-lg font-extrabold tracking-tight text-zinc-900 transition-colors group-hover:text-cyan-600 dark:text-zinc-50 dark:group-hover:text-cyan-400 sm:text-xl">
              {project.title}
            </h3>
          </Link>

          {/* Concise Description */}
          <p className="mb-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-sm">
            {project.description}
          </p>

          {/* Metrics Highlight Pills with Source Tag */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="mb-4 grid grid-cols-2 gap-2">
              {project.metrics.slice(0, 2).map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-2.5 dark:border-zinc-800/80 dark:bg-zinc-950/40"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    {m.label}
                  </p>
                  <p className="text-sm font-extrabold text-cyan-600 dark:text-cyan-400 sm:text-base">
                    {m.value}
                  </p>
                  <p className="mt-0.5 font-mono text-[9.5px] text-zinc-400">
                    {project.kpiSource}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Tech Stack Badges (Capped at 4) */}
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="rounded-md border border-zinc-200/80 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="rounded-md px-1.5 py-0.5 text-[11px] text-zinc-400">
                +{project.tech.length - 4} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 px-4 py-3.5 dark:border-zinc-800/80 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          {liveDemoLink}
          {caseStudyLink}
          {askButton}
        </div>
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            title="View GitHub Repository"
            aria-label={`GitHub repository for ${project.title}`}
          >
            <Github size={17} />
          </a>
        ) : null}
      </div>
    </article>
  );
}
