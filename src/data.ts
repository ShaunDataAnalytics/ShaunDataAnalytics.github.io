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

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  thumbnail?: string;
  badge?: string;
  tech: string[];
  repoUrl: string;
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
    tech: ["BigQuery", "dbt", "Kimball Star Schema", "Airflow", "DuckDB", "Python", "Data Contracts", "Power BI / Looker"],
    repoUrl: "https://github.com/ShaunDataAnalytics",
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
      "As a 100% volunteer-run professional chapter, NAAAP Boston relied on manual 196-column Wix CSV exports with 46 horizontal renewal-cycle columns, legacy SilkStart backfills missing start dates, and drifting plan labels ('Volunteer' vs. 'Volunteer Membership'). Leadership had no trusted view of active headcount, first-year cohort retention, or upcoming renewals—spending 12+ hours weekly reconciling spreadsheets.",
    architectureFlow: [
      { step: "01", title: "Wix API & Raw Landing", tool: "Python / Airflow", description: "Extracts Wix Subscriptions, Contacts, Events & Orders incrementally into raw BigQuery tables." },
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
        grain: "Accumulating snapshot — 1 row per subscription ID (latest lifecycle state)",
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
        grain: "Transactional ledger — 1 row per billing cycle payment event",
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
        grain: "SCD Type 2 — 1 row per member identity revision (PII isolated to restricted views)",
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
        tech: ["Power BI", "Looker Studio", "DAX", "RBAC / RLS"],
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
      title: "dbt Staging — Deterministic Start-Date Fallback & Plan Standardization",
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
    slug: "retail-supply-chain-pipeline",
    title: "Olist ETL That Reconciles Every Key Before It Ships",
    subtitle: "100,000+ Orders · Local-First SQLAlchemy 2.0, DuckDB Kimball Star Schema & Two-Way SQL Audit Engine",
    description:
      "Production-grade automated ETL pipeline modeling 100,000+ Brazilian e-commerce orders (Olist). Features strict SQLAlchemy 2.0 typing, automated two-way integrity reconciliation (DataFrame vs. SQL distinct keys), 7-table Kimball star schema, and analytical SQL audits.",
    thumbnail: "/images/retail-pipeline-thumb.svg",
    badge: "100% Integrity Verified",
    tech: ["Python", "SQLAlchemy 2.0", "DuckDB", "SQLite", "MySQL", "Star Schema", "Analytical SQL", "Automated Testing"],
    repoUrl: "https://github.com/ShaunDataAnalytics/retail-supply-chain-pipeline",
    demoUrl: "/retail-supply-chain-pipeline/",
    category: "Data Analytics",
    projectGroup: "data",
    featured: true,
    quickHighlights: [
      "Local-First Multi-Engine Support: 1-Click Execution across SQLite, DuckDB, and MySQL",
      "Automated Two-Way Data Surgery & Integrity Verification (DF Rows vs SQL Distinct Keys)",
      "Production Kimball Star Schema with 4 Fact Tables & 3 Dimension Tables",
      "Strategic SQL Business Audits: Logistics Delay Bottlenecks & CLV Segmentation",
    ],
    metrics: [
      { label: "Data Integrity", value: "100% Passed" },
      { label: "Orders Analyzed", value: "100,000+" },
      { label: "Star Schema Tables", value: "7 Tables" },
      { label: "Audit Latency", value: "< 50ms" },
    ],
    problemStatement:
      "Olist connects tens of thousands of independent merchants with millions of customers across all 27 Brazilian states. Raw transactional dumps arrived across disparate flat files with unstandardized UTC timestamps, stripped leading zeros in postal codes, and non-positive price anomalies—blocking reliable SLA delay diagnostics and unit-margin tracking.",
    architectureFlow: [
      { step: "01", title: "Automated Data Surgery", tool: "Pandas / Regex", description: "Normalizes UTC timestamps, enforces 5-digit zip strings via zfill(5), and quarantines non-positive prices." },
      { step: "02", title: "Star Schema Modeling", tool: "SQLAlchemy 2.0 ORM", description: "Defines relational star schema with explicit PK/FK constraints across 3 dimensions and 4 facts." },
      { step: "03", title: "Multi-Engine Loading", tool: "DuckDB / SQLite / MySQL", description: "Enforces idempotent batch ingestion across local analytical engines or production MySQL." },
      { step: "04", title: "Two-Way Integrity Audit", tool: "Python / SQL Engine", description: "Programmatically reconciles DataFrame row/key counts against SQL COUNT(DISTINCT id) queries." },
      { step: "05", title: "Strategic SQL Intelligence", tool: "Analytical SQL / CTEs", description: "Executes 4-phase SQL audit diagnosing northern Brazil transit bottlenecks, category revenue, and VIP CLV." },
    ],
    tradeoffs: [
      {
        decision: "Strict VARCHAR(5) + zfill(5) for Postal Prefixes instead of Integer Inference",
        why: "Pandas default CSV parsing stripped leading zeros from São Paulo zip prefixes, corrupting regional joins.",
        result: "Zero geographic join loss across 100k+ customer records.",
      },
      {
        decision: "Automated Two-Way DF↔SQL Key Reconciliation Gate instead of Row-Count Checks Only",
        why: "Row counts alone miss silent primary-key duplication or truncation during batch loads.",
        result: "100% verified parity between source DataFrames and database distinct keys in CI.",
      },
    ],
    schemas: [
      {
        tableName: "fact_orders",
        tableType: "Fact Table",
        grain: "One row per customer order transaction",
        columns: [
          { name: "order_id", type: "VARCHAR(32)", keyType: "PK", description: "Unique order identifier" },
          { name: "customer_id", type: "VARCHAR(32)", keyType: "FK", description: "Foreign key referencing dim_customers" },
          { name: "order_status", type: "VARCHAR(16)", description: "Delivery status (delivered, shipped, canceled)" },
          { name: "order_purchase_timestamp", type: "DATETIME", description: "Normalized UTC order timestamp" },
          { name: "order_delivered_customer_date", type: "DATETIME", description: "Timestamp order reached customer" },
          { name: "order_estimated_delivery_date", type: "DATETIME", description: "SLA committed delivery date" },
        ],
      },
      {
        tableName: "fact_order_items",
        tableType: "Fact Table",
        grain: "One row per item within an order line",
        columns: [
          { name: "order_id", type: "VARCHAR(32)", keyType: "FK", description: "Parent order identifier" },
          { name: "order_item_id", type: "INT", keyType: "PK", description: "Sequential order line item number" },
          { name: "product_id", type: "VARCHAR(32)", keyType: "FK", description: "Foreign key referencing dim_products" },
          { name: "seller_id", type: "VARCHAR(32)", keyType: "FK", description: "Foreign key referencing dim_sellers" },
          { name: "price", type: "DECIMAL(10,2)", description: "Item selling price (strictly > 0)" },
          { name: "freight_value", type: "DECIMAL(10,2)", description: "Logistics freight shipping charge" },
        ],
      },
      {
        tableName: "fact_payments",
        tableType: "Fact Table",
        grain: "One row per payment installment or transaction",
        columns: [
          { name: "order_id", type: "VARCHAR(32)", keyType: "FK", description: "Parent order identifier" },
          { name: "payment_sequential", type: "INT", keyType: "PK", description: "Sequential installment number" },
          { name: "payment_type", type: "VARCHAR(16)", description: "Payment method (credit_card, boleto, voucher, debit)" },
          { name: "payment_installments", type: "INT", description: "Number of credit installments" },
          { name: "payment_value", type: "DECIMAL(10,2)", description: "Monetary amount paid" },
        ],
      },
      {
        tableName: "dim_customers",
        tableType: "Dimension Table",
        grain: "One row per unique customer session",
        columns: [
          { name: "customer_id", type: "VARCHAR(32)", keyType: "PK", description: "Unique customer session key" },
          { name: "customer_unique_id", type: "VARCHAR(32)", description: "Persistent customer identity across repeat orders" },
          { name: "customer_zip_code_prefix", type: "VARCHAR(5)", description: "Standardized 5-digit Brazilian postal code" },
          { name: "customer_city", type: "VARCHAR(64)", description: "Customer municipality name" },
          { name: "customer_state", type: "VARCHAR(2)", description: "Federative unit 2-letter state code" },
        ],
      },
    ],
    phases: [
      {
        phaseNumber: 1,
        phaseName: "Automated Data Surgery & Cleansing",
        objective: "Sanitize raw CSV transactional dumps, enforce leading zero integrity, and quarantine non-positive amounts.",
        tech: ["Pandas", "Regex", "ISO-8601 Timestamp Coercion"],
        deliverables: [
          "Preserved 5-digit Brazilian postal codes using zfill(5) normalization, eliminating geographic routing errors.",
          "Standardized heterogeneous timestamp strings into ISO-8601 UTC DATETIME values.",
          "Quarantined and filtered zero/negative pricing anomalies before database loading.",
        ],
      },
      {
        phaseNumber: 2,
        phaseName: "Relational Star Schema ETL & Two-Way Integrity Verification",
        objective: "Design Kimball-style relational star schema and automate DataFrame-to-SQL reconciliation.",
        tech: ["SQLAlchemy 2.0", "DuckDB", "SQLite", "Automated Audit Engine"],
        deliverables: [
          "Defined normalized Star Schema spanning 3 dimension tables and 4 transactional fact tables.",
          "Engineered automated audit comparing DataFrame len/nunique against SQL COUNT and COUNT(DISTINCT).",
          "Achieved 100% data integrity pass rate across all tables during CI pipeline verification.",
        ],
      },
      {
        phaseNumber: 3,
        phaseName: "Advanced SQL Business Audit Findings",
        objective: "Execute high-impact analytical queries answering executive logistics, margin, and CLV questions.",
        tech: ["Analytical SQL", "CTEs", "Correlated Subqueries", "Window Functions"],
        deliverables: [
          "Diagnosed critical transit bottlenecks in Northern Brazil (Amapá averaging +12.64 days delay vs SLA).",
          "Identified top 5 revenue-generating sellers per category via correlated subqueries and DENSE_RANK.",
          "Segmented CLV power users generating +$15,551+ spend above the $1,415 population benchmark.",
        ],
      },
    ],
    keyResults: [
      "100% verified relational data integrity between Python extraction layer and relational database.",
      "Diagnosed logistics transit bottlenecks in Northern Brazil (Amapá averaging +12.64 days delay beyond SLA).",
      "Identified VIP power users ($16,966 spend across 42 orders) generating +$15,551+ surplus revenue above benchmark.",
    ],
    codeSnippet: {
      language: "sql",
      title: "Northern Brazil Logistics Transit Bottleneck Audit",
      code: `SELECT
    c.customer_state,
    COUNT(o.order_id) AS delivered_orders,
    ROUND(AVG(JULIANDAY(o.order_delivered_customer_date) - JULIANDAY(o.order_estimated_delivery_date)), 2) AS avg_delay_days,
    ROUND(MAX(JULIANDAY(o.order_delivered_customer_date) - JULIANDAY(o.order_estimated_delivery_date)), 2) AS max_delay_days
FROM fact_orders o
INNER JOIN dim_customers c ON o.customer_id = c.customer_id
WHERE o.order_status = 'delivered'
  AND o.order_delivered_customer_date IS NOT NULL
GROUP BY c.customer_state
ORDER BY avg_delay_days DESC
LIMIT 5;`,
    },
  },

  {
    slug: "sentineldesk",
    title: "Incident Triage That Refuses to Hallucinate a Citation",
    subtitle: "SentinelDesk · GDG Cloud Boston 2nd Place · Hybrid DistilBERT + Redis Vector & Go PII Gateway",
    description:
      "2nd Place winner at the GDG Cloud Boston × Northeastern Hackathon. Combines calibrated hybrid classifiers (DistilBERT + k-NN), Redis Vector precedent retrieval, Go PII sanitization, and AST citation validation to eliminate LLM hallucinations across 28,600+ multilingual tickets.",
    thumbnail: "/images/sentineldesk-thumb.svg",
    badge: "🏆 2nd Place · GDG Cloud Boston",
    tech: ["Python", "Go Gateway", "Vertex AI", "Redis Vector DB", "React 19", "PyTorch", "Tailwind CSS v4", "Recharts"],
    repoUrl: "https://github.com/ShaunDataAnalytics/sentineldesk-showcase",
    demoUrl: "https://sentineldesk-showcase.vercel.app",
    category: "AI Systems",
    projectGroup: "ai",
    featured: true,
    quickHighlights: [
      "2nd Place Winner — GDG Cloud Boston × Northeastern AI Hackathon (Data & QA Engineering Lead)",
      "Calibrated Multilingual Classification: Type (0.894 Macro-F1), Priority (0.704 F1), and Queue routing",
      "Safety & Escalation Gates: <2ms Go PII tokenization, prompt-injection guardrails, and P1 outage burst detection",
      "Zero-Hallucination Citation Validator rejecting any draft quoting unretrieved precedent ticket IDs",
    ],
    metrics: [
      { label: "Type Macro-F1", value: "0.894", change: "Holdout 8,034 tkts" },
      { label: "P1 Burst Recall", value: "87.0%", change: "93.4% Tuned" },
      { label: "Offline Inference", value: "9.0 ms", change: "p50 Latency" },
      { label: "Citation Gate", value: "100%", change: "Zero Hallucination" },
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
        result: "100% verified citations; any ungrounded ID automatically falls back to extractive precedent snippets.",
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
        objective: "Index historical knowledge base and enforce strict zero-hallucination citation checks on generated drafts.",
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
      "Won 2nd Place at the GDG Cloud Boston × Northeastern Hackathon across production AI engineering tracks.",
      "Achieved 0.894 Macro-F1 across 4 incident types and 87.0% recall on high-priority P1 incidents.",
      "100% citation verification pass rate with zero ungrounded ticket IDs exposed to operators.",
    ],
    codeSnippet: {
      language: "python",
      title: "Precedent Grounding Citation & Validation Guardrail",
      code: `def validate_grounded_draft(draft: str, retrieved_precedents: list[Precedent]) -> ValidationResult:
    # Extract all cited ticket tokens, e.g. [TKT-10492]
    cited_ids = set(re.findall(r"\\[(TKT-\\d+)\\]", draft))
    valid_ids = {p.ticket_id for p in retrieved_precedents}

    # Zero-hallucination check: every citation must exist in retrieved evidence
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
    slug: "bilingual-neural-audiobook",
    title: "Audio-First Study Workbench With 60s Active Recall",
    subtitle: "Speechify Socratic Studio · Offline Edge-TTS Pipeline, <15ms Karaoke Sync & Feynman Oral Drills",
    description:
      "Audio-first active-recall workbench converting technical Markdown and EPUB texts into bilingual neural speech streams (Edge-TTS + ffmpeg) paired with sub-15ms karaoke sentence highlighting and 60-second Feynman oral drill recording.",
    thumbnail: "/images/speechify-thumb.svg",
    badge: "Offline-First Audio Lab",
    tech: ["Python", "Edge-TTS", "Web Audio API", "JavaScript", "ffmpeg", "Active Recall"],
    repoUrl: "https://github.com/ShaunDataAnalytics/ShaunDataAnalytics.github.io",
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
