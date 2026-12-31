export type MetricHighlight = {
  label: string;
  value: string;
  change?: string;
};

export type TableSchema = {
  tableName: string;
  tableType: "Fact Table" | "Dimension Table" | "Staging View" | "Data Mart";
  grain: string;
  columns: {
    name: string;
    type: string;
    keyType?: "PK" | "FK";
    description: string;
  }[];
};

export type CaseStudyPhase = {
  phaseNumber: number;
  phaseName: string;
  objective: string;
  tech: string[];
  deliverables: string[];
  keyInsight?: string;
};

export type ArchitectureNode = {
  step: string;
  title: string;
  tool: string;
  description: string;
};

export type DesignTradeoff = {
  decision: string;
  why: string;
  result: string;
};

export type EvidenceLabel = "LIVE DEMO" | "CASE STUDY" | "NO PUBLIC REPO" | "EVAL-SCORED";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  thumbnail?: string;
  badge?: string;
  evidenceLabels: EvidenceLabel[];
  kpiSource: string;
  tech: string[];
  repoUrl?: string;
  repoNote?: string;
  demoUrl?: string;
  category: "AI Systems" | "Machine Learning" | "Data Analytics" | "Web App" | "Productivity";
  projectGroup?: "ai" | "data";
  featured: boolean;
  metrics: MetricHighlight[];
  quickHighlights: string[];
  problemStatement: string;
  architectureFlow?: ArchitectureNode[];
  tradeoffs?: DesignTradeoff[];
  phases: CaseStudyPhase[];
  schemas?: TableSchema[];
  keyResults: string[];
  codeSnippet?: {
    language: string;
    title: string;
    code: string;
  };
};

export const projects: Project[] = [
  {
    slug: "naaap-boston-dw",
    title: "The 0→1 Cloud Warehouse That Reclaimed 12+ Volunteer Hours a Week",
    subtitle: "NAAAP Boston · Wix API → BigQuery → dbt Kimball Star Schema, Open Data Contracts & Executive BI",
    description:
      "Architected and led NAAAP Boston's first production cloud data stack from scratch, replacing fragile 196-column SaaS CSV exports with incremental BigQuery + dbt Kimball models, Open Data Contracts, and board-level retention/revenue dashboards.",
    thumbnail: "/images/naaap-dw-thumb.svg",
    badge: "0→1 Production DW",
    evidenceLabels: ["CASE STUDY", "NO PUBLIC REPO"],
    kpiSource: "volunteer warehouse",
    tech: ["BigQuery", "dbt", "Kimball Star Schema", "DuckDB", "Python", "Data Contracts", "Power BI", "Looker Studio"],
    repoNote: "Private production warehouse. Case study uses sanitized models, grain, and SQL.",
    category: "Data Analytics",
    projectGroup: "data",
    featured: true,
    quickHighlights: [
      "Eliminated 12+ hrs/week of manual CSV wrangling by unifying Wix Subscriptions, Contacts & Events into BigQuery + dbt",
      "Unnested 46 horizontal billing-cycle columns into clean ARRAY<STRUCT> staging views and dual-track Kimball facts",
      "Built 8-row DuckDB golden edge-case test suite + Open Data Contracts blocking schema drift before merge",
      "Resolved cross-page executive KPI conflicts (mixed grain double-counting, cumulative LTV vs. annual ARPU, PII separation)",
    ],
    metrics: [
      { label: "Manual Ops Saved", value: "12+ hrs/wk", change: "Automated ELT" },
      { label: "Pipeline Throughput", value: "10× Volume", change: "BigQuery + dbt" },
      { label: "Kimball Marts", value: "Dual Fact + 4 Dim", change: "SCD Type 2" },
      { label: "PII Governance", value: "Zero Exposure", change: "Role-Gated Views" },
    ],
    problemStatement:
      "As a 100% volunteer-run professional chapter, NAAAP Boston relied on manual 196-column Wix CSV exports with 46 horizontal renewal-cycle columns, legacy SilkStart backfills missing start dates, and drifting plan labels ('Volunteer' vs. 'Volunteer Membership'). Leadership had no trusted view of active headcount, first-year cohort retention, or upcoming renewals, and spent 12+ hours weekly reconciling spreadsheets.",
    architectureFlow: [
      { step: "01", title: "Wix API & Raw Landing", tool: "Python / Scheduled ELT", description: "Extracts Wix Subscriptions, Contacts, Events & Orders incrementally into raw BigQuery tables." },
      { step: "02", title: "Staging & Unnesting", tool: "dbt Incremental Views", description: "Standardizes plan names, casts SAFE.PARSE_DATETIME strings, and unnests 46 cycle columns into ARRAY<STRUCT>." },
      { step: "03", title: "Kimball Dimensions", tool: "BigQuery / dbt", description: "Builds conformed dim_contacts (SCD Type 2), dim_plans, dim_date spine, and dim_subscription_profile." },
      { step: "04", title: "Dual-Track Fact Layer", tool: "fct_subscriptions + fct_transaction", description: "Separates accumulating snapshot state (current status) from atomic billing-cycle ledger events." },
      { step: "05", title: "Semantic & Board BI", tool: "Data Contracts / BI", description: "Powers dynamic 30-day renewal alerts and PII-free board dashboards backed by DuckDB CI tests." },
    ],
    tradeoffs: [
      {
        decision: "Dual-Track Facts (Accumulating Snapshot + Transaction Ledger) instead of 1 Wide Table",
        why: "Querying active headcount directly on a transaction table double-counted multi-year renewals across cohorts.",
        result: "Cleanly separated point-in-time active status (fct_subscriptions) from additive cashflow (fct_transaction).",
      },
      {
        decision: "Deterministic Start-Date Fallback with Audit Lineage Flag instead of Dropping 34 Legacy Rows",
        why: "Legacy SilkStart imports had blank subscription start dates, silently excluding ~16% of active members.",
        result: "Coalesced startDate → earliest cycle date → contact createdDate and tagged Start_Date_Source for full transparency.",
      },
      {
        decision: "8-Row DuckDB Golden Edge-Case Suite instead of Testing Only Against Live Cloud Tables",
        why: "Cloud warehouse runs were slow and hid rare edge cases (SilkStart imports, dual plans, negative refunds).",
        result: "Sub-second local dbt verification in DuckDB catching regressions before PR merge.",
      },
    ],
    schemas: [
      {
        tableName: "fct_subscriptions",
        tableType: "Fact Table",
        grain: "Accumulating snapshot: 1 row per subscription ID (latest lifecycle state)",
        columns: [
          { name: "subscription_sk", type: "STRING", keyType: "PK", description: "Surrogate key for subscription record" },
          { name: "contact_sk", type: "STRING", keyType: "FK", description: "FK to dim_contacts (SCD Type 2)" },
          { name: "plan_sk", type: "STRING", keyType: "FK", description: "FK to standardized dim_plans" },
          { name: "effective_start_date_key", type: "INT64", keyType: "FK", description: "Deterministic start date (YYYYMMDD)" },
          { name: "expiry_risk_bucket", type: "STRING", description: "Dynamic status: Overdue, <=30d, 31-60d, 60+d" },
        ],
      },
      {
        tableName: "fct_transaction",
        tableType: "Fact Table",
        grain: "Transactional ledger: 1 row per billing cycle payment event",
        columns: [
          { name: "cycle_event_sk", type: "STRING", keyType: "PK", description: "Unique payment cycle key" },
          { name: "subscription_sk", type: "STRING", keyType: "FK", description: "Parent subscription identifier" },
          { name: "cycle_date_key", type: "INT64", keyType: "FK", description: "Billing cycle start date key" },
          { name: "revenue_type", type: "STRING", description: "Acquisition vs. Renewal classification" },
          { name: "net_paid_amount", type: "NUMERIC", description: "Additive collected cycle dues" },
        ],
      },
      {
        tableName: "dim_contacts",
        tableType: "Dimension Table",
        grain: "SCD Type 2: 1 row per member identity revision (PII isolated to restricted views)",
        columns: [
          { name: "contact_sk", type: "STRING", keyType: "PK", description: "Surrogate member key" },
          { name: "first_join_date", type: "DATE", description: "Unambiguous first cohort assignment date" },
          { name: "effective_from", type: "TIMESTAMP", description: "SCD Type 2 validity window start" },
          { name: "is_current", type: "BOOL", description: "Active record flag for point-in-time joins" },
        ],
      },
      {
        tableName: "dim_plans",
        tableType: "Dimension Table",
        grain: "1 row per deduplicated standardized membership tier",
        columns: [
          { name: "plan_sk", type: "STRING", keyType: "PK", description: "Plan surrogate key" },
          { name: "standardized_plan_name", type: "STRING", description: "Canonical tier (General, Student, Volunteer, Sponsor)" },
          { name: "plan_category", type: "STRING", description: "Paid Individual vs. Complimentary / Corporate" },
          { name: "annual_list_price", type: "NUMERIC", description: "Official annual dues benchmark ($100 / $35 / $0)" },
        ],
      },
    ],
    phases: [
      {
        phaseNumber: 1,
        phaseName: "Wix Extraction, Schema Discovery & Open Data Contracts",
        objective: "Catalog 12 Wix datasets and lock upstream field contracts to prevent silent breaking changes.",
        tech: ["Python", "Wix REST API", "YAML Data Contracts", "BigQuery"],
        deliverables: [
          "Audited raw Wix Subscriptions, Contacts, and Event exports, documenting SilkStart timestamp drift and plan naming fragmentation.",
          "Authored Open Data Contracts defining required keys, non-null invariants, and outlier quarantine rules.",
        ],
      },
      {
        phaseNumber: 2,
        phaseName: "dbt Kimball Dimensional Modeling & DuckDB Golden Tests",
        objective: "Transform wide nested SaaS exports into a clean star schema with fast, deterministic local CI tests.",
        tech: ["dbt", "BigQuery SQL", "DuckDB", "GitHub Actions"],
        deliverables: [
          "Unnested 46 horizontal cycle columns into normalized billing events feeding fct_transaction.",
          "Implemented SCD Type 2 dim_contacts and standardized dim_plans eliminating categorical split counts.",
          "Built a local DuckDB golden-dataset test suite validating deduplication, null start-date fallbacks, and renewal cohorts.",
        ],
      },
      {
        phaseNumber: 3,
        phaseName: "Board Executive Dashboard Audit & PII Governance",
        objective: "Eliminate cross-page KPI discrepancies and separate member PII from board-level executive reporting.",
        tech: ["Power BI", "Looker Studio", "RBAC / RLS"],
        deliverables: [
          "Identified and resolved cumulative LTV vs. Annualized ARPU inflation and partial-year churn right-censoring bias.",
          "Designed dynamic 30-day renewal rescue queues gated to Membership Ops while keeping executive views 100% PII-free.",
        ],
      },
    ],
    keyResults: [
      "Reclaimed 12+ hours/week of manual volunteer reconciliation and unlocked 10× automated ELT volume.",
      "Surfaced Year-1 → Year-2 retention leak (~38% drop) and immediate overdue/expiring rescue queues for board action.",
      "Established Kanban engineering workflow, dbt PR reviews, and reusable documentation for incoming volunteer engineers.",
    ],
    codeSnippet: {
      language: "sql",
      title: "dbt Staging: Deterministic Start-Date Fallback & Plan Standardization",
      code: `WITH standardized AS (
  SELECT
    sub._id AS subscription_id,
    sub.contact_id,
    COALESCE(
      SAFE.PARSE_DATE('%Y-%m-%d', SUBSTR(sub.start_date, 1, 10)),
      SAFE.PARSE_DATE('%Y-%m-%d', SUBSTR(sub.cycle_0_started_date, 1, 10)),
      DATE(contacts.created_at)
    ) AS effective_start_date,
    CASE
      WHEN sub.start_date IS NOT NULL THEN 'WIX_SUBSCRIPTION'
      WHEN sub.cycle_0_started_date IS NOT NULL THEN 'CYCLE_FALLBACK'
      ELSE 'CONTACT_CREATED_FALLBACK'
    END AS start_date_source,
    CASE
      WHEN LOWER(sub.plan_name) LIKE '%general%' OR LOWER(sub.plan_name) LIKE '%premium%' THEN 'General Membership'
      WHEN LOWER(sub.plan_name) LIKE '%student%' THEN 'Student Membership'
      WHEN LOWER(sub.plan_name) LIKE '%volunteer%' THEN 'Volunteer Membership'
      WHEN LOWER(sub.plan_name) LIKE '%sponsor%' THEN 'Sponsor Membership'
      ELSE COALESCE(sub.plan_name, 'Unknown')
    END AS standardized_plan_name
  FROM {{ source('raw_wix', 'raw_wix_subscriptions') }} sub
  LEFT JOIN {{ ref('stg_wix_contacts') }} contacts
    ON sub.contact_id = contacts.contact_id
)
SELECT * FROM standardized;`,
    },
  },

  {
    slug: "asa-snowflake-dbt",
    title: "Snowflake + dbt Marts That Cut Executive Query Latency from 8–10 Minutes to Under 15 Seconds",
    subtitle: "American Student Assistance · Layered Snowflake warehouse, 3-tier dbt marts, PII masking & Tableau delivery",
    description:
      "Re-architected ASA's Snowflake warehouse and dbt marts so executive dashboards moved from 8–10 minute waits to under 15 seconds, while column-level masking kept student PII out of analyst views.",
    thumbnail: "/images/asa-snowflake-thumb.svg",
    badge: "Paid Production AE",
    evidenceLabels: ["CASE STUDY", "NO PUBLIC REPO"],
    kpiSource: "employer case study",
    tech: ["Snowflake", "dbt", "SQL Optimization", "Tableau", "PII Masking", "Python", "ELT Pipelines"],
    repoNote: "Employer production warehouse. Architecture and outcomes below are from the live resume and ASA project record.",
    category: "Data Analytics",
    projectGroup: "data",
    featured: true,
    quickHighlights: [
      "Cut core dashboard query latency from 8–10 minutes to under 15 seconds for executive morning reporting",
      "Reduced daily ELT / dbt build runtime by 20% through mart redesign and Snowflake table partitioning",
      "Standardized 10+ operational and education sources into dbt semantic models and cut ad-hoc query tickets by 80%",
      "Implemented column-level masking for sensitive student PII and audited a 3rd-party vendor with negative ROI",
    ],
    metrics: [
      { label: "Query Latency", value: "< 15 sec", change: "From 8–10 min" },
      { label: "ELT Runtime", value: "-20%", change: "Daily builds" },
      { label: "Ad-hoc Tickets", value: "-80%", change: "Trusted marts" },
      { label: "PII Control", value: "Column masking", change: "Student fields" },
    ],
    problemStatement:
      "ASA analysts and executives depended on Snowflake reporting tables that mixed raw and modeled data. Core dashboards took 8–10 minutes to load, ad-hoc SQL tickets piled up, and sensitive student fields were reachable from analyst roles. The warehouse needed layered environments, tested dbt marts, and masking policies before morning reporting could be trusted.",
    architectureFlow: [
      { step: "01", title: "Source Landing", tool: "Fivetran / ODS", description: "Landed 10+ operational, education, GA4, Salesforce, and Postgres sources into Snowflake ODS." },
      { step: "02", title: "dbt Staging & Marts", tool: "dbt Core", description: "Replaced ad-hoc SQL with 3-tier staging, mart, and reporting models plus tests and documentation." },
      { step: "03", title: "Warehouse Tuning", tool: "Snowflake", description: "Partitioned high-volume tables and clustered reporting paths used by executive Tableau extracts." },
      { step: "04", title: "PII Governance", tool: "Masking policies", description: "Applied column-level masking so privileged roles saw raw values and analyst roles saw masked student fields." },
      { step: "05", title: "Executive Delivery", tool: "Tableau / RPT", description: "Served Tableau from the reporting layer so morning dashboards returned in under 15 seconds." },
    ],
    tradeoffs: [
      {
        decision: "Layered ODS / STG / DWH / RPT environments instead of one mixed warehouse",
        why: "Legacy load and reporting objects lived together, which made access control and performance tuning unsafe.",
        result: "Raw, transformed, mart, and reporting data had clear boundaries and safer role access.",
      },
      {
        decision: "Version-controlled dbt marts instead of Fivetran-side transforms and one-off SQL",
        why: "Transform logic was split across tools, with weak tests and no shared semantic models.",
        result: "Analysts queried trusted marts; ad-hoc ticket volume fell about 80%.",
      },
      {
        decision: "Column-level masking instead of copying PII into every reporting table",
        why: "Student PII in raw schemas was reachable from analyst workflows and slowed dashboard scans.",
        result: "Privileged roles kept raw access; broader roles consumed masked fields on modeled tables.",
      },
    ],
    phases: [
      {
        phaseNumber: 1,
        phaseName: "Snowflake Layering & Access Boundaries",
        objective: "Separate raw landing, history, transforms, marts, and Tableau-ready reporting.",
        tech: ["Snowflake", "RBAC", "ODS", "RPT"],
        deliverables: [
          "Mapped legacy load vs reporting objects onto ODS, DS, STG, DWH, and RPT environments.",
          "Documented role hierarchy so reporting consumers stayed on the most restricted layer.",
          "Supported DEV → UAT → PRD DDL and permission changes during the migration.",
        ],
      },
      {
        phaseNumber: 2,
        phaseName: "dbt Mart Modernization & Query Tuning",
        objective: "Make dbt the transformation layer and restore executive dashboard speed.",
        tech: ["dbt", "SQL", "Snowflake", "Tableau"],
        deliverables: [
          "Re-architected 3-tier dbt marts and partitioned Snowflake tables used by morning reporting.",
          "Cut daily ELT runtime by 20% and query latency from 8–10 minutes to under 15 seconds.",
          "Standardized 10+ sources into dbt semantic models, reducing ad-hoc query tickets by 80%.",
        ],
      },
      {
        phaseNumber: 3,
        phaseName: "PII Masking & Vendor ROI Audit",
        objective: "Protect student data and stop spend on a vendor feed that did not pay back.",
        tech: ["Snowflake masking", "PII", "Vendor audit"],
        deliverables: [
          "Implemented column-level masking policies for sensitive student PII.",
          "Audited 3rd-party vendor data and documented negative ROI, avoiding recurring licensing spend.",
        ],
      },
    ],
    keyResults: [
      "Executive dashboard query latency fell from 8–10 minutes to under 15 seconds.",
      "Daily ELT / dbt build runtime dropped 20% after mart and table redesign.",
      "Ad-hoc query tickets fell about 80% after trusted dbt semantic models shipped.",
      "Student PII moved behind column-level masking policies on the Snowflake warehouse.",
    ],
  },

  {
    slug: "sentineldesk",
    title: "Incident Triage That Refuses to Hallucinate a Citation",
    subtitle: "SentinelDesk · GDG Cloud Boston 2nd Place · Hybrid DistilBERT + Redis Vector & Go PII Gateway",
    description:
      "2nd Place winner at the GDG Cloud Boston × Northeastern Hackathon (shipped demo, eval-gated). Combines calibrated hybrid classifiers (DistilBERT + k-NN), Redis Vector precedent retrieval, Go PII sanitization, and citation validation across 28,600+ multilingual tickets.",
    thumbnail: "/images/sentineldesk-thumb.svg",
    badge: "2nd Place · GDG Cloud Boston",
    evidenceLabels: ["LIVE DEMO", "CASE STUDY", "EVAL-SCORED"],
    kpiSource: "hackathon eval",
    tech: ["Python", "Go Gateway", "Vertex AI", "Redis Vector DB", "React 19", "PyTorch", "Tailwind CSS v4", "Recharts"],
    repoUrl: "https://github.com/ShaunDataAnalytics/sentineldesk-showcase",
    demoUrl: "https://sentineldesk-showcase.vercel.app",
    category: "AI Systems",
    projectGroup: "ai",
    featured: true,
    quickHighlights: [
      "2nd Place Winner, GDG Cloud Boston × Northeastern AI Hackathon (Data & QA Engineering Lead)",
      "Calibrated Multilingual Classification: Type (0.894 Macro-F1), Priority (0.704 F1), and Queue routing",
      "Safety & Escalation Gates: <2ms Go PII tokenization, prompt-injection guardrails, and P1 outage burst detection",
      "Citation-Gated Validator rejecting any draft quoting unretrieved precedent ticket IDs with extractive fallback",
    ],
    metrics: [
      { label: "Type Macro-F1", value: "0.894", change: "Holdout 8,034 tkts" },
      { label: "P1 Burst Recall", value: "87.0%", change: "93.4% Tuned" },
      { label: "Offline Inference", value: "9.0 ms", change: "p50 Latency" },
      { label: "Citation Gate", value: "Eval-Gated", change: "Extractive Fallback" },
    ],
    problemStatement:
      "Enterprise support operations face mounting backlogs of unstructured, multilingual incident tickets. Pure LLM wrappers hallucinate policies, leak PII into external model APIs, and miss coordinated P1 outage bursts. SentinelDesk enforces <2ms Go PII masking, calibrated hybrid routing, and deterministic citation validation.",
    architectureFlow: [
      { step: "01", title: "Ingestion & PII Masking", tool: "Go Gateway", description: "Sanitizes emails, phones, IPs, and credentials in < 2ms before model exposure." },
      { step: "02", title: "Hybrid Classification", tool: "DistilBERT + k-NN Vote", description: "Blends neural transformer embeddings with 5 nearest solved precedent votes to lift accuracy." },
      { step: "03", title: "Policy & Escalation Gate", tool: "Confidence & Safety Rules", description: "Enforces 9 reason codes to escalate severe incidents or prompt injections to human on-call." },
      { step: "04", title: "Precedent Grounding", tool: "Redis Vector Store", description: "Hierarchically searches routed queues to retrieve exact historical precedent tickets." },
      { step: "05", title: "Citation Validator & UI", tool: "React 19 / Recharts", description: "Validates every [TKT-xxxxx] citation in the draft against retrieved evidence in the Kanban console." },
    ],
    tradeoffs: [
      {
        decision: "Hybrid DistilBERT + 5-NN Precedent Voting instead of Pure LLM Classification",
        why: "Zero-shot LLMs had high latency, drift, and overconfident misclassifications on rare security queues.",
        result: "Sub-10ms p50 inference, 0.894 Macro-F1 on Type, and 0.008 Expected Calibration Error (ECE).",
      },
      {
        decision: "Deterministic Citation Validator with Extractive Fallback instead of Prompt-Only Guardrails",
        why: "Prompt instructions alone still occasionally invented plausible-looking ticket IDs.",
        result: "Citation-gated drafts on the holdout eval; any ungrounded ticket ID falls back to extractive precedent snippets.",
      },
    ],
    phases: [
      {
        phaseNumber: 1,
        phaseName: "Hybrid Classification & Calibration Pipeline",
        objective: "Train multi-head classifier and calibrate confidence probabilities to eliminate overconfident misclassifications.",
        tech: ["Python", "PyTorch", "Hugging Face", "Isotonic Calibration", "ECE"],
        deliverables: [
          "Engineered hybrid classifier blending neural logits with 5 nearest neighbour votes (0.5 weight).",
          "Reduced Expected Calibration Error (ECE) to 0.008 on Type and 0.015 on Priority via isotonic calibration.",
          "Attained 87.0% high-priority incident recall on the 20% unseen holdout dataset (8,034 tickets).",
        ],
      },
      {
        phaseNumber: 2,
        phaseName: "Hierarchical Vector Retrieval & Grounding Validator",
        objective: "Index historical knowledge base and enforce strict citation-gated validation checks on generated drafts.",
        tech: ["Redis Vector Search", "Vertex AI / Gemini", "Pydantic", "Python"],
        deliverables: [
          "Implemented hierarchical two-stage KNN search in Redis (queue routing first, then intra-queue KNN).",
          "Built citation validator rejecting any draft quoting unretrieved tickets or ungrounded claims.",
          "Enabled cross-lingual evidence synthesis: multilingual embeddings with automated translation into customer language.",
        ],
      },
      {
        phaseNumber: 3,
        phaseName: "Go Gateway & Reactive Incident Console",
        objective: "Architect low-latency reverse proxy gateway with streaming telemetry and interactive Kanban UI.",
        tech: ["Go", "React 19", "Tailwind CSS v4", "Recharts", "Vite"],
        deliverables: [
          "Engineered Go proxy handling PII tokenization and burst rate-limiting in sub-millisecond execution.",
          "Constructed responsive React 19 triage dashboard, SLA counters, Kanban board, and outage burst simulator.",
          "Shipped dual-role portal: self-service ticket status tracking for end-users and analytical funnel for incident managers.",
        ],
      },
    ],
    keyResults: [
      "Won 2nd Place at the GDG Cloud Boston × Northeastern Hackathon with a shipped, eval-gated AI triage demo.",
      "Achieved 0.894 Macro-F1 across 4 incident types and 87.0% recall on high-priority P1 incidents (8,034-ticket holdout).",
      "Citation-gated validator rejected ungrounded ticket IDs on holdout eval, falling back to extractive precedent snippets.",
    ],
    codeSnippet: {
      language: "python",
      title: "Precedent Grounding Citation & Validation Guardrail",
      code: `def validate_grounded_draft(draft: str, retrieved_precedents: list[Precedent]) -> ValidationResult:
    # Extract all cited ticket tokens, e.g. [TKT-10492]
    cited_ids = set(re.findall(r"\\[(TKT-\\d+)\\]", draft))
    valid_ids = {p.ticket_id for p in retrieved_precedents}

    # Citation-gate check: every citation must exist in retrieved evidence
    hallucinated = cited_ids - valid_ids
    if hallucinated:
        return ValidationResult(
            is_valid=False,
            reason=f"Hallucinated precedent citation detected: {hallucinated}",
            action="FALLBACK_TO_EXTRACTIVE"
        )
    return ValidationResult(is_valid=True, action="APPROVE_DRAFT")`,
    },
  },

  {
    slug: "spatial-metrics-audit",
    title: "The 51% Accuracy Mirage: Forensic Spatial Graph Audit Across 1,100 Item IDs",
    subtitle: "Spatial Metrics Studio · Zero-Dependency Interactive Graph Workbench, 9-Rule Sensitivity Audit & Root-Cause Attribution",
    description:
      "Interactive spatial evaluation workbench auditing 1,100 indoor-localization item IDs across disconnected floorplan graph components. Proves that a 51.0% blended exact score hides 100% 1-hop accuracy on Types 0–1 alongside a 95.7%-miss breakdown in Type 2 (AUC 0.976 attribution).",
    thumbnail: "/images/spatial-metrics-thumb.svg",
    badge: "Interactive Graph Studio",
    evidenceLabels: ["LIVE DEMO", "CASE STUDY", "EVAL-SCORED", "NO PUBLIC REPO"],
    kpiSource: "eval workbench",
    tech: ["Python", "Graph BFS", "Statistical Testing", "HTML/SVG", "Data Quality", "Root-Cause Attribution"],
    repoNote: "Zero-dependency interactive workbench deployed directly on this portfolio. Launch Live Demo to inspect every ID.",
    demoUrl: "https://shaundataanalytics.github.io/demos/spatial-metrics-audit/",
    category: "AI Systems",
    projectGroup: "ai",
    featured: true,
    quickHighlights: [
      "Decomposed a 51.0% blended accuracy headline into two regimes: Types 0–1 (100% within 1 graph hop) vs. Type 2 (1.4% exact, 4.9% 1-hop)",
      "Isolated 95.7% of all exact localization misses into Type 2 (AUC 0.976 type-only attribution; 82.5% variance explained)",
      "Built an interactive zero-dependency SVG graph explorer with instant 10-digit ID search, 3 Hero ID walkthroughs, and 6-tab statistical appendix",
      "Validated robustness across 9 scoring rules (paired, outer-union, 2-hop, off-graph, and null controls) with Fisher's exact & chi-square tests",
    ],
    metrics: [
      { label: "Attribution AUC", value: "0.976", change: "82.5% Variance" },
      { label: "Types 0–1 (1-Hop)", value: "100.0%", change: "vs. 4.9% Type 2" },
      { label: "Detection F1", value: "90.0%", change: "900 / 1,100 IDs" },
      { label: "Miss Share (Type 2)", value: "95.7%", change: "Single Class" },
    ],
    problemStatement:
      "Blended ML evaluation metrics routinely mask catastrophic slice failures. Across 1,000 predictions and 1,000 ground-truth labels (1,100 unique item IDs, 900 paired), a headline 51.0% exact match (54.8% within 1 graph hop) looked like uniform model mediocrity until stratified graph forensics proved Types 0 and 1 were nearly production-ready while Type 2 scattered guesses across 97 of 100 nodes.",
    architectureFlow: [
      { step: "01", title: "ID Join & Schema Check", tool: "Python / Set Audit", description: "Joins 1,000 predictions against 1,000 labels (900 paired, 100 pred-only, 100 label-only; 90.0% Detection F1, 0 serial conflicts)." },
      { step: "02", title: "Graph BFS & Component Map", tool: "Adjacency BFS", description: "Computes exact match, 1-hop neighbor slips, multi-hop tails, cross-island jumps, and off-graph coverage across 100 graph nodes." },
      { step: "03", title: "Root-Cause Attribution", tool: "Stratified Stats", description: "Proves item type alone reaches 0.976 AUC for predicting misses; rules out row order, serial, and node degree via null controls." },
      { step: "04", title: "9-Rule Sensitivity Gate", tool: "Fisher / Chi-Square", description: "Tests 9 denominator & radius definitions (exact, 1-hop, 2-hop, end-to-end, outer union) to confirm Type 2 fails under every rule." },
      { step: "05", title: "Interactive Graph Workbench", tool: "Zero-Dep HTML/SVG", description: "Compiles all 1,100 IDs, 5 real hubs, 3 walkthrough examples, and 6 report tables into a fast standalone browser studio." },
    ],
    tradeoffs: [
      {
        decision: "Separate Detection F1 (90.0%) from Conditional Localization Accuracy (51.0%) instead of 1 Blended Number",
        why: "Folding 100 unmatched labels into localization conflated item-detection drops (Type 2 dropped 12.8% vs. Type 0 7.2%) with coordinate errors.",
        result: "Clear P0/P1/P2 engineering triage separating Type 2 localization failure from coverage gaps and off-graph map backfills.",
      },
      {
        decision: "Interactive Per-ID Graph Explorer instead of Static Slide Screenshots",
        why: "Stakeholders questioned whether relaxing the hop radius to 2 hops or checking specific outliers would change the conclusion.",
        result: "Any reviewer can search any 10-digit ID (`/`), inspect its exact BFS path or cross-island jump, and verify all 9 sensitivity rules live.",
      },
    ],
    phases: [
      {
        phaseNumber: 1,
        phaseName: "Coverage, Schema & Off-Graph Integrity Audit",
        objective: "Verify ID uniqueness, unmatched item asymmetry, and off-graph UUID behavior before scoring accuracy.",
        tech: ["Python", "Set Operations", "Fisher's Exact Test"],
        deliverables: [
          "Confirmed 0 serial collisions across 1,100 unique IDs (9-digit serial join equals full 10-digit join; min Hamming distance 3).",
          "Found every off-graph prediction is 100% exact for Types 0–1 (zero false alarms), while Type 2 never predicts an off-graph UUID.",
          "Flagged asymmetric drop-out: Type 2 labels are missed nearly 2× as often as Type 0 (12.8% vs. 7.2%, p = 0.0049).",
        ],
      },
      {
        phaseNumber: 2,
        phaseName: "Stratified Graph Forensics & 9-Rule Sensitivity Suite",
        objective: "Measure exact, 1-hop, 2-hop, and cross-island failures across item types and verify statistical robustness.",
        tech: ["Graph BFS", "Chi-Square", "ROC-AUC", "Null Controls"],
        deliverables: [
          "Proved Types 0–1 achieve 100% 1-hop accuracy while Type 2 scores 1.4% exact / 4.9% 1-hop, which is 20.3 points below a single constant-hub guess.",
          "Demonstrated relaxing tolerance from 1 hop to 2 hops adds only +0.67 pp because Type 2 guesses jump across disconnected graph components.",
          "Verified zero leakage or drift across row order, serial number, and node degree null controls.",
        ],
      },
      {
        phaseNumber: 3,
        phaseName: "Standalone Interactive Metrics Studio (Zero-Dep HTML/SVG)",
        objective: "Deliver an inspectable browser workbench where engineers can verify every item ID, hotspot hub, and sensitivity rule live.",
        tech: ["HTML5", "SVG", "Vanilla JS", "Keyboard Navigation"],
        deliverables: [
          "Engineered instant multi-ID/prefix search (`/`), dark/light modes, interactive SVG component map, and 3 guided Hero ID walkthroughs (A/B/C).",
          "Embedded 6-tab statistical appendix covering Tests & Checks, Outcome & Attribution, Coverage & Schema, 5 Hotspots, Sensitivity A–I, and P0–P2 Action Plan.",
        ],
      },
    ],
    keyResults: [
      "Unmasked a 51.0% blended accuracy mirage: Types 0–1 hit 100% within 1 graph hop while Type 2 accounted for 95.7% of all exact misses.",
      "Established 0.976 type-only attribution AUC (82.5% variance explained) and confirmed Type 2 stays broken under all 9 scoring rules.",
      "Shipped a 321 KB zero-dependency interactive graph studio letting reviewers inspect every single one of the 1,100 item IDs live in the browser.",
    ],
    codeSnippet: {
      language: "python",
      title: "Stratified Graph Evaluation: Separating Detection F1 from Conditional 1-Hop Accuracy",
      code: `def evaluate_spatial_slice(preds: dict[str, str], labels: dict[str, str], adj: dict[str, set[str]]):
    paired_ids = preds.keys() & labels.keys()
    detection_f1 = (2 * len(paired_ids)) / (len(preds) + len(labels))

    exact = sum(preds[i] == labels[i] for i in paired_ids)
    one_hop = sum(
        preds[i] == labels[i] or labels[i] in adj.get(preds[i], set())
        for i in paired_ids
    )
    return {
        "paired": len(paired_ids),
        "detection_f1": round(detection_f1, 4),
        "exact_rate": round(exact / len(paired_ids), 4),
        "one_hop_rate": round(one_hop / len(paired_ids), 4),
    }`,
    },
  },

  {
    slug: "bilingual-neural-audiobook",
    title: "Audio-First Study Workbench With 60s Active Recall",
    subtitle: "Speechify Socratic Studio · Offline Edge-TTS Pipeline, <15ms Karaoke Sync & Feynman Oral Drills",
    description:
      "Audio-first active-recall workbench converting technical Markdown and EPUB texts into bilingual neural speech streams (Edge-TTS + ffmpeg) paired with sub-15ms karaoke sentence highlighting and 60-second Feynman oral drill recording.",
    thumbnail: "/images/speechify-thumb.svg",
    badge: "Offline-First Audio Lab",
    evidenceLabels: ["LIVE DEMO", "CASE STUDY", "NO PUBLIC REPO"],
    kpiSource: "static studio",
    tech: ["Python", "Edge-TTS", "Web Audio API", "JavaScript", "ffmpeg", "Active Recall"],
    repoNote: "Static studio shipped with the portfolio. Open the live demo for the working player.",
    demoUrl: "https://shaundataanalytics.netlify.app/demos/speechify-socratic/",
    category: "AI Systems",
    projectGroup: "ai",
    featured: true,
    quickHighlights: [
      "Automated Python EPUB/Markdown → Edge-TTS + ffmpeg neural narration pipeline (EN & ZH)",
      "Sub-15ms client-side sentence karaoke teleprompter with variable 0.8x–2.0x playback",
      "Continuous Practice Mode with Auto Grill Me toggle to prevent mid-drill interruptions",
      "60-Second Feynman Oral Drills with live microphone WPM & pacing telemetry",
    ],
    metrics: [
      { label: "Karaoke Sync", value: "< 15 ms", change: "Web Audio API" },
      { label: "Voice Pipeline", value: "EN + ZH", change: "Edge-TTS Batch" },
      { label: "Practice Modes", value: "Teleprompter + Grill" },
      { label: "Runtime Footprint", value: "100% Static", change: "Zero Backend" },
    ],
    problemStatement:
      "Dense technical textbooks create severe screen fatigue, while passive audiobooks suffer from poor retention because listeners never pause to retrieve or articulate concepts aloud. This studio pairs automated neural audio synthesis with structured 60-second active-recall drills.",
    phases: [
      {
        phaseNumber: 1,
        phaseName: "Neural Synthesis & Media Pipeline",
        objective: "Automate chapter extraction from EPUB/Markdown and synthesize natural bilingual voice streams.",
        tech: ["Python", "Edge-TTS", "ffmpeg"],
        deliverables: [
          "Built batch conversion pipeline generating natural neural speech (en-US-ChristopherNeural & zh-CN-YunxiNeural).",
          "Engineered timestamped sentence metadata for exact client-side text-audio alignment.",
        ],
      },
      {
        phaseNumber: 2,
        phaseName: "Socratic Sparring Web Interface",
        objective: "Combine fluid audio playback with active cognitive retrieval challenges.",
        tech: ["Web Audio API", "Tailwind CSS", "JavaScript"],
        deliverables: [
          "Designed dual-language teleprompter player with variable speed controls (0.8x–2.0x).",
          "Integrated Socratic question drawers and 60-second Feynman oral drill timers.",
        ],
      },
    ],
    keyResults: [
      "Converted long-form technical books into eyes-free neural audio streams with zero cloud backend cost.",
      "Paired synchronized karaoke reading with immediate 60-second active-recall oral prompts.",
    ],
  },
];
