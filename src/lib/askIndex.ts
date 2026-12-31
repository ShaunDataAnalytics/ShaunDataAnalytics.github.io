export type CitationLink = {
  label: string;
  href: string;
};

export type CuratedQA = {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  projectSlug?: string;
  citations: CitationLink[];
};

export const ASK_SUGGESTION_CHIPS: string[] = [
  "Show warehouse proof",
  "Why citation-gated",
  "Gap since 2024",
  "Stack depth",
];

export const HONEST_FALLBACK = {
  answer:
    "That question is not in my verified Q&A index. I do not free-generate claims outside documented projects and career facts. Email Shaun directly at shouyuanlin@gmail.com for a straight answer.",
  citations: [
    { label: "Email Shaun", href: "mailto:shouyuanlin@gmail.com?subject=Portfolio%20Question%20for%20Shaun%20Lin" },
    { label: "Hiring Manager FAQ", href: "/#faq" },
  ],
};

export const CURATED_QA_INDEX: CuratedQA[] = [
  {
    id: "warehouse-proof",
    question: "Show warehouse proof",
    answer:
      "Two cloud warehouse systems back the claims on this site. At American Student Assistance (paid production AE, Jun 2022 to Jun 2024), I rebuilt 3-tier dbt marts and partitioned Snowflake tables to cut daily ELT runtime by 20%, drop morning query latency from 8-10 minutes to under 15 seconds, and cut ad-hoc analyst tickets by 80%. At NAAAP Boston (volunteer Lead AE, Jan 2025 to Present), I replaced 196-column manual Wix exports with a BigQuery + dbt Kimball dual-fact warehouse, reclaiming 12+ hours per week.",
    keywords: [
      "warehouse",
      "proof",
      "snowflake",
      "bigquery",
      "dbt",
      "kimball",
      "asa",
      "naaap",
      "metrics",
      "latency",
    ],
    projectSlug: "naaap-boston-dw",
    citations: [
      { label: "ASA Snowflake + dbt Case Study", href: "/projects/asa-snowflake-dbt" },
      { label: "NAAAP Boston 0->1 DW Case Study", href: "/projects/naaap-boston-dw" },
    ],
  },
  {
    id: "why-citation-gated",
    question: "Why citation-gated",
    answer:
      "Prompt instructions alone still let LLMs invent plausible-looking ticket IDs. In SentinelDesk (2nd Place, GDG Cloud Boston x Northeastern Hackathon), a deterministic Python validator extracts every cited [TKT-xxxxx] token and verifies it is a subset of tickets actually retrieved from Redis Vector. Any ungrounded citation is rejected and falls back to extractive precedent snippets. On the 8,034-ticket holdout eval, the hybrid DistilBERT + 5-NN classifier reached 0.894 Type Macro-F1 and 87.0% P1 burst recall.",
    keywords: [
      "citation",
      "gated",
      "hallucination",
      "sentineldesk",
      "rag",
      "redis",
      "hackathon",
      "gdg",
      "eval",
      "ai",
    ],
    projectSlug: "sentineldesk",
    citations: [
      { label: "SentinelDesk Case Study", href: "/projects/sentineldesk" },
      { label: "Live Vercel Demo", href: "https://sentineldesk-showcase.vercel.app" },
    ],
  },
  {
    id: "gap-since-2024",
    question: "Gap since 2024",
    answer:
      "Since June 2024, I completed my Master of Science in Analytics at Georgia Tech (May 2025) and stepped in as Associate Director of Data Insights and Lead Analytics Engineer at NAAAP Boston (Jan 2025 to Present). There, I founded and lead a volunteer data engineering team with Kanban, Git PR reviews, Open Data Contracts, and the chapter's first BigQuery + dbt Kimball warehouse.",
    keywords: [
      "gap",
      "2024",
      "2025",
      "2026",
      "recent",
      "georgia tech",
      "ms",
      "masters",
      "current",
      "doing now",
    ],
    citations: [
      { label: "Hiring Manager FAQ", href: "/#faq" },
      { label: "Experience Timeline", href: "/#timeline" },
      { label: "NAAAP Boston Case Study", href: "/projects/naaap-boston-dw" },
    ],
  },
  {
    id: "stack-depth",
    question: "Stack depth",
    answer:
      "My verified core stack is SQL, Python (Pandas, NumPy, FastAPI), Snowflake, Google BigQuery, dbt (Core and Cloud), Kimball Star Schemas (SCD Type 2, dual-track facts), DuckDB CI fixtures, Open Data Contracts, Power BI (Microsoft Certified PL-300), Looker Studio, Tableau, and GitHub CI/CD. I intentionally omit tools like Airflow unless backed by hands-on production ownership in my career record.",
    keywords: [
      "stack",
      "skills",
      "tools",
      "python",
      "sql",
      "power bi",
      "tableau",
      "looker",
      "duckdb",
      "airflow",
      "dax",
      "depth",
    ],
    citations: [
      { label: "Evidence-Backed Stack", href: "/#stack" },
      { label: "Hiring Manager FAQ", href: "/#faq" },
    ],
  },
  {
    id: "location-work-auth",
    question: "Location, remote availability, and work authorization",
    answer:
      "Based in Quincy / Boston, MA and open to US Remote or Greater Boston hybrid roles. Fully US-authorized to work without visa sponsorship now or in the future, and eligible for Military Spouse noncompetitive federal and MSEP hiring pathways (EO 13473).",
    keywords: [
      "location",
      "remote",
      "boston",
      "quincy",
      "hybrid",
      "visa",
      "sponsorship",
      "authorization",
      "military spouse",
      "availability",
      "relocate",
    ],
    citations: [
      { label: "Hiring Manager FAQ", href: "/#faq" },
    ],
  },
  {
    id: "roles-and-sprints",
    question: "Target roles and engagement types",
    answer:
      "Primarily targeting full-time Data Engineer, Analytics Engineer, and BI / Data Analytics Engineer roles. Selectively open to fixed-scope 2-week dbt/warehouse and KPI cleanup sprints for Seed to Series B teams.",
    keywords: [
      "role",
      "roles",
      "full-time",
      "contract",
      "sprint",
      "consulting",
      "salary",
      "compensation",
      "hiring",
      "open to",
    ],
    citations: [
      { label: "Hiring Manager FAQ", href: "/#faq" },
    ],
  },
  {
    id: "naaap-architecture",
    question: "How is the NAAAP Boston warehouse designed?",
    answer:
      "NAAAP Boston uses a dual-track Kimball schema in BigQuery + dbt: fct_subscriptions (accumulating snapshot for current active headcount) and fct_transaction (atomic billing-cycle ledger for additive cashflow), joined to SCD Type 2 dim_contacts and standardized dim_plans. An 8-row DuckDB golden edge-case suite plus Open Data Contracts catches SilkStart missing start dates and plan-label drift before PR merge.",
    keywords: [
      "naaap",
      "wix",
      "dual-track",
      "dual fact",
      "scd",
      "silkstart",
      "golden",
      "contracts",
      "renewal",
      "volunteer",
    ],
    projectSlug: "naaap-boston-dw",
    citations: [
      { label: "NAAAP Boston Case Study", href: "/projects/naaap-boston-dw" },
      { label: "Interactive BI Explorer", href: "/#bi-explorer" },
    ],
  },
  {
    id: "asa-snowflake",
    question: "What did you build at American Student Assistance (ASA)?",
    answer:
      "At ASA (Jun 2022 to Jun 2024), I separated mixed reporting objects into layered ODS, STG, DWH, and RPT environments in Snowflake, rebuilt 3-tier dbt marts, partitioned high-volume tables, and rolled out column-level masking for student PII. Morning dashboard latency dropped from 8-10 minutes to under 15 seconds, daily ELT runtime fell 20%, and ad-hoc query tickets dropped 80%.",
    keywords: [
      "asa",
      "american student assistance",
      "snowflake",
      "pii",
      "masking",
      "tableau",
      "15 seconds",
      "80%",
      "vendor",
    ],
    projectSlug: "asa-snowflake-dbt",
    citations: [
      { label: "ASA Snowflake + dbt Case Study", href: "/projects/asa-snowflake-dbt" },
      { label: "Experience Timeline", href: "/#timeline" },
    ],
  },
  {
    id: "spatial-metrics-audit",
    question: "What does the Spatial Metrics Audit project prove?",
    answer:
      "It audits 1,100 indoor-localization item IDs (900 paired) across disconnected floorplan graph components. A blended 51.0% exact match hid two completely different regimes: Types 0 and 1 hit 100.0% accuracy within 1 graph hop, while Type 2 accounted for 95.7% of all exact misses (0.976 type-only attribution AUC, verified across 9 scoring rules). You can search every 10-digit ID live in the zero-dependency workbench.",
    keywords: [
      "spatial",
      "graph",
      "bfs",
      "1100",
      "51%",
      "auc",
      "type 2",
      "sensitivity",
      "localization",
      "forensic",
    ],
    projectSlug: "spatial-metrics-audit",
    citations: [
      { label: "Spatial Metrics Audit Case Study", href: "/projects/spatial-metrics-audit" },
      { label: "Live Interactive Workbench", href: "https://shaundataanalytics.github.io/demos/spatial-metrics-audit/" },
    ],
  },
  {
    id: "speechify-socratic",
    question: "How does the Bilingual Neural Audiobook / Speechify studio work?",
    answer:
      "It is an offline-first audio active-recall workbench converting technical Markdown and EPUB texts into bilingual (EN and ZH) neural speech via Python, Edge-TTS, and ffmpeg. The static browser player aligns sentence-level karaoke highlighting within 15 ms using the Web Audio API and pairs reading with 60-second Feynman oral drill prompts.",
    keywords: [
      "speechify",
      "audiobook",
      "audio",
      "bilingual",
      "tts",
      "edge-tts",
      "karaoke",
      "feynman",
      "oral",
      "socratic",
    ],
    projectSlug: "bilingual-neural-audiobook",
    citations: [
      { label: "Bilingual Audiobook Case Study", href: "/projects/bilingual-neural-audiobook" },
      { label: "Live Netlify Demo", href: "https://shaundataanalytics.netlify.app/demos/speechify-socratic/" },
    ],
  },
  {
    id: "data-quality-governance",
    question: "How do you prevent broken dashboards and data quality regressions?",
    answer:
      "Shift-left checks before merge: Open Data Contracts on raw landing schemas, dbt unique/not_null/relationships/accepted_values tests, local 8-row DuckDB golden edge-case fixtures at NAAAP, and GitHub CI/CD SQL constraint suites at Kafene that blocked 90% of corrupted records pre-production and cut cross-team bug reports by 30%.",
    keywords: [
      "quality",
      "testing",
      "tests",
      "ci/cd",
      "kafene",
      "governance",
      "broken",
      "contracts",
      "regression",
      "corrupted",
    ],
    citations: [
      { label: "Hiring Manager FAQ", href: "/#faq" },
      { label: "Interactive Tests Tab", href: "/#bi-explorer" },
      { label: "Experience Timeline", href: "/#timeline" },
    ],
  },
  {
    id: "private-repos-evidence",
    question: "Why do ASA and NAAAP say NO PUBLIC REPO?",
    answer:
      "Both warehouses belong to employers or organizations with member and student data. Rather than exposing proprietary schemas or PII, each case study documents the real grain, SQL patterns, architectural trade-offs, and verified resume outcomes. Public code is available on SentinelDesk, and interactive demos are live for SentinelDesk, Spatial Metrics Audit, and the Bilingual Audio Studio.",
    keywords: [
      "private",
      "repo",
      "github",
      "code",
      "public",
      "source",
      "nda",
      "evidence",
      "trust",
    ],
    citations: [
      { label: "ASA Case Study", href: "/projects/asa-snowflake-dbt" },
      { label: "NAAAP Case Study", href: "/projects/naaap-boston-dw" },
      { label: "SentinelDesk Repo", href: "https://github.com/ShaunDataAnalytics/sentineldesk-showcase" },
    ],
  },
  {
    id: "education-certifications",
    question: "What are Shaun's degrees and certifications?",
    answer:
      "Master of Science in Analytics from Georgia Institute of Technology (May 2025) and B.B.A. in Finance from University of Massachusetts Amherst (May 2014). Certifications include Microsoft Certified: Power BI Data Analyst Associate (PL-300), Per Scholas AI Data Analytics (Sep 2026), and Springboard Data Science (Aug 2020).",
    keywords: [
      "education",
      "degree",
      "certification",
      "pl-300",
      "microsoft",
      "umass",
      "georgia tech",
      "per scholas",
      "springboard",
      "biogen",
    ],
    citations: [
      { label: "Experience Timeline", href: "/#timeline" },
      { label: "Download Resume PDF", href: "/Shaun Lin - Data Analytics Engineer Resume.pdf" },
    ],
  },
  {
    id: "biogen-early-career",
    question: "What did you do at Biogen and earlier in your career?",
    answer:
      "At Biogen (Data Analyst, Dec 2017 to Dec 2019), I remediated data quality across 10+ GxP-compliant datasets and built automated Excel VBA ETL migration pipelines that cut manual processing time by 50% (reclaiming 20+ hours per week). Before Biogen (2014 to 2017), I worked in financial analytics and SQL reporting across Yellowstone Capital, FDM Group, and GE Healthcare contracts.",
    keywords: [
      "biogen",
      "vba",
      "excel",
      "early",
      "finance",
      "fdm",
      "ge",
      "gxp",
      "migration",
      "experience",
    ],
    citations: [
      { label: "Experience Timeline", href: "/#timeline" },
    ],
  },
];

export function matchCuratedAnswer(query: string, preferredSlug?: string): CuratedQA | null {
  const cleaned = query.trim().toLowerCase();
  if (!cleaned) return null;

  // Exact match on question or chip
  const exact = CURATED_QA_INDEX.find((item) => item.question.toLowerCase() === cleaned);
  if (exact) return exact;

  // If invoked from a specific project card with default prompt, prefer that project's Q&A
  if (preferredSlug && cleaned.includes("tell me about")) {
    const bySlug = CURATED_QA_INDEX.find((item) => item.projectSlug === preferredSlug);
    if (bySlug) return bySlug;
  }

  const tokens = cleaned
    .replace(/[^a-z0-9%+\-\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  let best: CuratedQA | null = null;
  let bestScore = 0;

  for (const item of CURATED_QA_INDEX) {
    let score = 0;
    const qLower = item.question.toLowerCase();
    for (const kw of item.keywords) {
      if (cleaned.includes(kw)) {
        score += kw.includes(" ") ? 4 : 3;
      } else if (tokens.some((t) => kw.startsWith(t) && t.length >= 3)) {
        score += 1.5;
      }
    }
    for (const t of tokens) {
      if (t.length >= 4 && qLower.includes(t)) {
        score += 1;
      }
    }
    if (preferredSlug && item.projectSlug === preferredSlug) {
      score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  return bestScore >= 2.5 ? best : null;
}
