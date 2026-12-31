import Hero from "@/components/Hero";
import BiExplorer from "@/components/BiExplorer";
import Navbar from "@/components/Navbar";
import TechStackGrid from "@/components/TechStackGrid";
import CareerTimeline from "@/components/CareerTimeline";
import RecruiterFaq from "@/components/RecruiterFaq";
import ProjectSection from "@/components/ProjectSection";
import { projects } from "@/data";

async function fetchStars(repoUrl?: string): Promise<number | null> {
  if (!repoUrl) return null;
  const match = repoUrl.match(/github\.com\/([^/]+)\/([^/]+?)(?:\/|$)/);
  if (!match) return null;
  const [, owner, repo] = match;
  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers: process.env.GITHUB_TOKEN
        ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
        : undefined,
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { stargazers_count?: number };
    return data.stargazers_count ?? null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const projectsWithStars = await Promise.all(
    projects.map(async (project) => ({
      ...project,
      stars: await fetchStars(project.repoUrl),
    }))
  );

  const dataProjects = projectsWithStars.filter((p) => p.projectGroup === "data");
  const aiProjects = projectsWithStars.filter((p) => p.projectGroup === "ai");

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-zinc-50 dark:bg-zinc-950">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <Hero />

        {/* Interactive Synthetic BI Explorer */}
        <BiExplorer />

        {/* Proof-of-Work First: Flagship Projects */}
        <div id="projects" className="scroll-mt-24" />

        {/* 1. FLAGSHIP DATA & ANALYTICS ENGINEERING */}
        <ProjectSection
          id="data-projects"
          badge="Flagship Proof-of-Work · Analytics Engineering"
          badgeColor="indigo"
          title="Data & Analytics Engineering Systems"
          description="Paid Snowflake + dbt work at ASA, plus NAAAP Boston's 0→1 BigQuery warehouse, Open Data Contracts, and board-level KPI models."
          projects={dataProjects}
          initialCount={2}
        />

        {/* 2. APPLIED AI SYSTEMS & INTERACTIVE DEMOS */}
        <ProjectSection
          id="ai-projects"
          badge="Award-Winning AI Demos & Labs"
          badgeColor="cyan"
          title="Applied AI Systems & Interactive Demos"
          description="Citation-gated, eval-scored incident triage (GDG Cloud Boston 2nd Place) and an interactive 1,100-ID spatial graph evaluation workbench."
          projects={aiProjects}
          initialCount={2}
        />

        {/* 3. CONCRETE PRODUCTION STACK */}
        <TechStackGrid />

        {/* 4. COMPACT EXPERIENCE & IMPACT TIMELINE */}
        <CareerTimeline />

        {/* 5. HIRING MANAGER QUICK FAQ */}
        <RecruiterFaq />
      </main>

      <footer className="border-t border-zinc-200 px-4 py-8 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Available for FT DE / AE roles · US Remote or Boston Hybrid
          </span>
          <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            Updated Dec 30, 2026
          </span>
        </div>
        <p>© {new Date().getFullYear()} Shaun Lin • Quincy / Boston, MA (US Remote)</p>
        <p className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <a
            className="font-semibold text-cyan-700 hover:underline dark:text-cyan-400"
            href="/Shaun Lin - Data Analytics Engineer Resume.pdf"
            download="Shaun Lin - Data Analytics Engineer Resume.pdf"
          >
            Download Resume
          </a>
          <a className="hover:underline" href="mailto:shouyuanlin@gmail.com">
            shouyuanlin@gmail.com
          </a>
          <a className="hover:underline" href="https://www.linkedin.com/in/shaundataanalytics/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="hover:underline" href="https://github.com/ShaunDataAnalytics" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}
