import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import TechStackGrid from "@/components/TechStackGrid";
import CareerTimeline from "@/components/CareerTimeline";
import RecruiterFaq from "@/components/RecruiterFaq";
import ProjectSection from "@/components/ProjectSection";
import { projects } from "@/data";

async function fetchStars(repoUrl: string): Promise<number | null> {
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
    <div className="relative min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 pb-24">
        <Hero />

        {/* Proof-of-Work First: Flagship Projects Above the Fold */}
        <div id="projects" className="scroll-mt-24" />

        {/* 1. FLAGSHIP DATA & ANALYTICS ENGINEERING */}
        <ProjectSection
          id="data-projects"
          badge="Flagship Proof-of-Work · Analytics Engineering"
          badgeColor="indigo"
          title="📊 Data & Analytics Engineering Systems"
          description="0→1 cloud data warehouses (BigQuery, dbt, Kimball Star Schema), Open Data Contracts, and automated two-way ETL integrity audits."
          projects={dataProjects}
          initialCount={2}
        />

        {/* 2. APPLIED AI SYSTEMS & INTERACTIVE DEMOS */}
        <ProjectSection
          id="ai-projects"
          badge="Award-Winning AI Systems & Labs"
          badgeColor="cyan"
          title="🤖 Applied AI Systems & Interactive Demos"
          description="Zero-hallucination incident triage with precedent citation gates (GDG Cloud Boston 2nd Place) and neural speech active-recall workbenches."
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

      <footer className="border-t border-zinc-200 py-8 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        © {new Date().getFullYear()} Shaun Lin • Boston, MA (US Remote) • Built with Next.js &amp; GitHub Pages
      </footer>
    </div>
  );
}
