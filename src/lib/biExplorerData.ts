export type BiSegment = "All" | "New" | "Renewed" | "Lapsed";
export type BiMetric = "Active Members" | "Renewal Rate %" | "Revenue";

export type BiSeriesPoint = {
  month: string;
  value: number;
};

export type BiCellData = {
  currentValue: string;
  deltaLabel: string;
  benchmarkValue: number;
  benchmarkDisplay: string;
  benchmarkGap: string;
  unit: "count" | "percent" | "usd";
  series: BiSeriesPoint[];
};

export const BI_SEGMENTS: BiSegment[] = ["All", "New", "Renewed", "Lapsed"];
export const BI_METRICS: BiMetric[] = ["Active Members", "Renewal Rate %", "Revenue"];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function buildSeries(values: number[]): BiSeriesPoint[] {
  return MONTHS.map((month, idx) => ({ month, value: values[idx] }));
}

export const BI_DATASET: Record<BiSegment, Record<BiMetric, BiCellData>> = {
  All: {
    "Active Members": {
      currentValue: "312",
      deltaLabel: "+18.2% vs Jan baseline",
      benchmarkValue: 280,
      benchmarkDisplay: "280 target",
      benchmarkGap: "+32 above target",
      unit: "count",
      series: buildSeries([264, 270, 276, 281, 288, 294, 290, 296, 301, 305, 309, 312]),
    },
    "Renewal Rate %": {
      currentValue: "68.4%",
      deltaLabel: "+6.4 pp after 30d rescue queue",
      benchmarkValue: 65,
      benchmarkDisplay: "65.0% target",
      benchmarkGap: "+3.4 pp above target",
      unit: "percent",
      series: buildSeries([62.0, 62.5, 63.1, 64.0, 64.8, 65.2, 65.5, 66.1, 66.9, 67.4, 68.0, 68.4]),
    },
    Revenue: {
      currentValue: "$24,800",
      deltaLabel: "+21.6% annualized dues",
      benchmarkValue: 22000,
      benchmarkDisplay: "$22.0k target",
      benchmarkGap: "+$2,800 above target",
      unit: "usd",
      series: buildSeries([20400, 20900, 21300, 21800, 22100, 22600, 22400, 23000, 23500, 23900, 24400, 24800]),
    },
  },
  New: {
    "Active Members": {
      currentValue: "108",
      deltaLabel: "+24.1% event-driven signups",
      benchmarkValue: 95,
      benchmarkDisplay: "95 target",
      benchmarkGap: "+13 above target",
      unit: "count",
      series: buildSeries([87, 89, 92, 95, 99, 102, 98, 100, 103, 104, 106, 108]),
    },
    "Renewal Rate %": {
      currentValue: "61.8%",
      deltaLabel: "+7.8 pp Year-1 cohort lift",
      benchmarkValue: 62,
      benchmarkDisplay: "62.0% target",
      benchmarkGap: "-0.2 pp near target",
      unit: "percent",
      series: buildSeries([54.0, 54.8, 55.5, 56.4, 57.2, 58.1, 58.6, 59.3, 60.1, 60.8, 61.3, 61.8]),
    },
    Revenue: {
      currentValue: "$8,640",
      deltaLabel: "+25.2% new-member dues",
      benchmarkValue: 7800,
      benchmarkDisplay: "$7.8k target",
      benchmarkGap: "+$840 above target",
      unit: "usd",
      series: buildSeries([6900, 7100, 7300, 7500, 7800, 8000, 7750, 7950, 8150, 8300, 8480, 8640]),
    },
  },
  Renewed: {
    "Active Members": {
      currentValue: "204",
      deltaLabel: "+15.3% retained base",
      benchmarkValue: 185,
      benchmarkDisplay: "185 target",
      benchmarkGap: "+19 above target",
      unit: "count",
      series: buildSeries([177, 181, 184, 186, 189, 192, 192, 196, 198, 201, 203, 204]),
    },
    "Renewal Rate %": {
      currentValue: "84.2%",
      deltaLabel: "+4.2 pp multi-year stability",
      benchmarkValue: 80,
      benchmarkDisplay: "80.0% target",
      benchmarkGap: "+4.2 pp above target",
      unit: "percent",
      series: buildSeries([80.0, 80.3, 80.8, 81.1, 81.5, 82.0, 82.2, 82.6, 83.0, 83.4, 83.8, 84.2]),
    },
    Revenue: {
      currentValue: "$16,160",
      deltaLabel: "+19.7% recurring cashflow",
      benchmarkValue: 14200,
      benchmarkDisplay: "$14.2k target",
      benchmarkGap: "+$1,960 above target",
      unit: "usd",
      series: buildSeries([13500, 13800, 14000, 14300, 14300, 14600, 14650, 15050, 15350, 15600, 15920, 16160]),
    },
  },
  Lapsed: {
    "Active Members": {
      currentValue: "44",
      deltaLabel: "-31.3% overdue queue drop",
      benchmarkValue: 50,
      benchmarkDisplay: "50 ceiling",
      benchmarkGap: "6 below ceiling",
      unit: "count",
      series: buildSeries([64, 62, 60, 58, 55, 53, 52, 50, 48, 47, 45, 44]),
    },
    "Renewal Rate %": {
      currentValue: "29.5%",
      deltaLabel: "+11.5 pp win-back recovery",
      benchmarkValue: 25,
      benchmarkDisplay: "25.0% target",
      benchmarkGap: "+4.5 pp above target",
      unit: "percent",
      series: buildSeries([18.0, 19.0, 20.2, 21.4, 22.8, 24.0, 24.6, 25.8, 26.9, 27.8, 28.6, 29.5]),
    },
    Revenue: {
      currentValue: "$3,520",
      deltaLabel: "-29.6% dues at risk",
      benchmarkValue: 4200,
      benchmarkDisplay: "$4.2k risk cap",
      benchmarkGap: "$680 below cap",
      unit: "usd",
      series: buildSeries([5000, 4850, 4700, 4550, 4350, 4200, 4120, 3980, 3840, 3720, 3610, 3520]),
    },
  },
};

export function getExplorerSql(segment: BiSegment, metric: BiMetric): string {
  const statusFilter =
    segment === "All"
      ? "  WHERE s.member_status IN ('NEW', 'RENEWED')"
      : `  WHERE s.member_status = '${segment.toUpperCase()}'`;

  if (metric === "Active Members") {
    return `-- Synthetic mart modeled on NAAAP Kimball dual-fact shape
SELECT
  d.month_start,
  COUNT(DISTINCT s.contact_sk) AS active_members
FROM {{ ref('fct_subscriptions') }} AS s
JOIN {{ ref('dim_date') }} AS d
  ON s.effective_start_date_key = d.date_key
JOIN {{ ref('dim_contacts') }} AS c
  ON s.contact_sk = c.contact_sk AND c.is_current = TRUE
${statusFilter}
GROUP BY 1
ORDER BY 1;`;
  }

  if (metric === "Renewal Rate %") {
    return `-- Cohort renewal rate with right-censoring guard
SELECT
  d.month_start,
  ROUND(
    100.0 * COUNT(DISTINCT CASE WHEN s.renewed_flag THEN s.contact_sk END)
    / NULLIF(COUNT(DISTINCT s.contact_sk), 0),
    1
  ) AS renewal_rate_pct
FROM {{ ref('fct_subscriptions') }} AS s
JOIN {{ ref('dim_date') }} AS d
  ON s.cycle_end_date_key = d.date_key
${statusFilter}
  AND s.cycle_end_date <= CURRENT_DATE()
GROUP BY 1
ORDER BY 1;`;
  }

  return `-- Additive billing-cycle revenue from transaction ledger
SELECT
  d.month_start,
  SUM(t.net_paid_amount) AS collected_dues_usd
FROM {{ ref('fct_transaction') }} AS t
JOIN {{ ref('fct_subscriptions') }} AS s
  ON t.subscription_sk = s.subscription_sk
JOIN {{ ref('dim_date') }} AS d
  ON t.cycle_date_key = d.date_key
${statusFilter}
GROUP BY 1
ORDER BY 1;`;
}

export function getKimballSpec(metric: BiMetric) {
  if (metric === "Revenue") {
    return {
      factTable: "fct_transaction",
      factType: "Transactional Ledger Fact",
      grain: "1 row per billing cycle payment event (cycle_event_sk)",
      primaryKey: "cycle_event_sk (PK) -> subscription_sk, cycle_date_key (FK)",
      scdNote:
        "Joins dim_contacts on effective_from <= cycle_date < effective_to (SCD Type 2) so historical dues keep the member tier active at payment time.",
    };
  }
  return {
    factTable: "fct_subscriptions",
    factType: "Accumulating Snapshot Fact",
    grain: "1 row per subscription ID representing latest lifecycle state",
    primaryKey: "subscription_sk (PK) -> contact_sk, plan_sk, effective_start_date_key (FK)",
    scdNote:
      "Separates active headcount from multi-year renewal rows to prevent double-counting. Joins dim_contacts (SCD Type 2) with is_current = TRUE.",
  };
}

export const BI_DBT_TESTS = [
  {
    test: "unique",
    target: "fct_subscriptions.subscription_sk",
    detail: "Blocks duplicate subscription grain before executive rollup",
    status: "PASS",
  },
  {
    test: "not_null",
    target: "fct_subscriptions.effective_start_date_key",
    detail: "Verifies deterministic SilkStart fallback populated every row",
    status: "PASS",
  },
  {
    test: "relationships",
    target: "fct_transaction.subscription_sk -> fct_subscriptions",
    detail: "Guarantees every billing cycle links to a valid parent subscription",
    status: "PASS",
  },
  {
    test: "accepted_values",
    target: "dim_plans.standardized_plan_name",
    detail: "Enforces canonical tiers: General, Student, Volunteer, Sponsor",
    status: "PASS",
  },
];
