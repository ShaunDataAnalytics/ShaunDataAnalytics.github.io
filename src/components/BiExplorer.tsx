"use client";

import { useState } from "react";
import { CheckCircle2, Code2, Database, FlaskConical, ShieldCheck } from "lucide-react";
import {
  BI_DATASET,
  BI_DBT_TESTS,
  BI_METRICS,
  BI_SEGMENTS,
  getExplorerSql,
  getKimballSpec,
  type BiMetric,
  type BiSegment,
} from "@/lib/biExplorerData";

type InspectorTab = "sql" | "kimball" | "tests";

function formatAxisValue(value: number, unit: "count" | "percent" | "usd"): string {
  if (unit === "percent") return `${value.toFixed(0)}%`;
  if (unit === "usd") return `$${(value / 1000).toFixed(1)}k`;
  return `${Math.round(value)}`;
}

function formatPointValue(value: number, unit: "count" | "percent" | "usd"): string {
  if (unit === "percent") return `${value.toFixed(1)}%`;
  if (unit === "usd") return `$${value.toLocaleString("en-US")}`;
  return value.toLocaleString("en-US");
}

export default function BiExplorer() {
  const [segment, setSegment] = useState<BiSegment>("All");
  const [metric, setMetric] = useState<BiMetric>("Active Members");
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>("sql");
  const [activeMonthIdx, setActiveMonthIdx] = useState<number>(11);

  const cell = BI_DATASET[segment][metric];
  const sqlText = getExplorerSql(segment, metric);
  const kimballSpec = getKimballSpec(metric);

  // Compute SVG chart geometry
  const width = 560;
  const height = 210;
  const padLeft = 52;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const values = cell.series.map((p) => p.value);
  const rawMin = Math.min(...values, cell.benchmarkValue);
  const rawMax = Math.max(...values, cell.benchmarkValue);
  const spread = Math.max(rawMax - rawMin, 1);
  const minVal = Math.max(0, rawMin - spread * 0.18);
  const maxVal = rawMax + spread * 0.18;

  const xFor = (idx: number) =>
    padLeft + (idx / Math.max(cell.series.length - 1, 1)) * plotW;
  const yFor = (val: number) =>
    padTop + ((maxVal - val) / Math.max(maxVal - minVal, 1)) * plotH;

  const polylinePoints = cell.series
    .map((pt, idx) => `${xFor(idx).toFixed(1)},${yFor(pt.value).toFixed(1)}`)
    .join(" ");

  const areaPoints = `${xFor(0).toFixed(1)},${(padTop + plotH).toFixed(1)} ${polylinePoints} ${xFor(
    cell.series.length - 1
  ).toFixed(1)},${(padTop + plotH).toFixed(1)}`;

  const benchmarkY = yFor(cell.benchmarkValue);
  const activePoint = cell.series[activeMonthIdx] ?? cell.series[cell.series.length - 1];

  return (
    <section
      id="bi-explorer"
      className="py-14 scroll-mt-24 border-t border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-bold text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-400">
              <FlaskConical size={13} />
              Interactive Model Explorer
            </span>
            <span className="inline-flex items-center rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              SYNTHETIC SAMPLE DATA
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
            Inspect the numbers
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            Same model shape as the NAAAP Boston warehouse, sample numbers only. Never real member
            data. Toggle a segment or metric to watch the KPIs, trend line, and dbt SQL update
            together.
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-zinc-200/90 bg-white/90 p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/75 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Segment
          </span>
          {BI_SEGMENTS.map((seg) => {
            const pressed = segment === seg;
            return (
              <button
                key={seg}
                type="button"
                aria-pressed={pressed}
                onClick={() => setSegment(seg)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                  pressed
                    ? "bg-cyan-600 text-white shadow-xs dark:bg-cyan-500"
                    : "border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-cyan-500/40 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                }`}
              >
                {seg}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Metric
          </span>
          {BI_METRICS.map((m) => {
            const pressed = metric === m;
            return (
              <button
                key={m}
                type="button"
                aria-pressed={pressed}
                onClick={() => setMetric(m)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  pressed
                    ? "bg-indigo-600 text-white shadow-xs dark:bg-indigo-500"
                    : "border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-indigo-500/40 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                }`}
              >
                {m}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Left KPIs + Chart, Right Definition Inspector */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: KPI Tiles + 12-Month Trend SVG */}
        <div className="min-w-0 space-y-4 lg:col-span-7">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200/90 bg-white/95 p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/75">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-zinc-400">
                {segment} · {metric}
              </p>
              <p className="mt-1 text-2xl font-black text-cyan-600 dark:text-cyan-400">
                {cell.currentValue}
              </p>
              <p className="mt-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Dec synthetic snapshot
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200/90 bg-white/95 p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/75">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-zinc-400">
                12-Month Trend
              </p>
              <p className="mt-1 text-base font-extrabold text-zinc-900 dark:text-zinc-100">
                {cell.deltaLabel}
              </p>
              <p className="mt-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Precomputed static JSON
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200/90 bg-white/95 p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/75">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-zinc-400">
                vs. Benchmark ({cell.benchmarkDisplay})
              </p>
              <p className="mt-1 text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                {cell.benchmarkGap}
              </p>
              <p className="mt-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Dashed line on chart
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200/90 bg-white/95 p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/75 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100">
                  12-Month Synthetic Trend: {segment} ({metric})
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Selected point: <strong className="text-cyan-600 dark:text-cyan-400">{activePoint.month}</strong> ={" "}
                  <strong className="text-zinc-900 dark:text-zinc-100">
                    {formatPointValue(activePoint.value, cell.unit)}
                  </strong>
                </p>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-cyan-500" />
                  Actual (synthetic)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-3.5 border-t-2 border-dashed border-amber-500" />
                  {cell.benchmarkDisplay}
                </span>
              </div>
            </div>

            <div className="w-full overflow-hidden">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                role="img"
                aria-label={`12-month synthetic trend chart for ${segment} ${metric}`}
                className="h-auto w-full"
              >
                <defs>
                  <linearGradient id="biAreaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* Horizontal Gridlines & Y labels */}
                {[0, 0.5, 1].map((ratio) => {
                  const val = maxVal - ratio * (maxVal - minVal);
                  const y = padTop + ratio * plotH;
                  return (
                    <g key={ratio}>
                      <line
                        x1={padLeft}
                        y1={y}
                        x2={width - padRight}
                        y2={y}
                        stroke="currentColor"
                        className="text-zinc-200 dark:text-zinc-800"
                        strokeWidth="1"
                      />
                      <text
                        x={padLeft - 8}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-zinc-400 font-mono text-[10px]"
                      >
                        {formatAxisValue(val, cell.unit)}
                      </text>
                    </g>
                  );
                })}

                {/* Benchmark Dashed Line */}
                <line
                  x1={padLeft}
                  y1={benchmarkY}
                  x2={width - padRight}
                  y2={benchmarkY}
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                />

                {/* Area + Line */}
                <polygon points={areaPoints} fill="url(#biAreaFill)" />
                <polyline
                  fill="none"
                  stroke="#0891b2"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  points={polylinePoints}
                />

                {/* Data Points & X labels */}
                {cell.series.map((pt, idx) => {
                  const cx = xFor(idx);
                  const cy = yFor(pt.value);
                  const isActive = idx === activeMonthIdx;
                  return (
                    <g key={pt.month}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isActive ? 5.5 : 3.5}
                        className={`cursor-pointer ${
                          isActive
                            ? "fill-cyan-500 stroke-white dark:stroke-zinc-950"
                            : "fill-cyan-600/80 hover:fill-cyan-400"
                        }`}
                        strokeWidth={isActive ? 2 : 0}
                        tabIndex={0}
                        role="button"
                        aria-label={`${pt.month}: ${formatPointValue(pt.value, cell.unit)}`}
                        onMouseEnter={() => setActiveMonthIdx(idx)}
                        onFocus={() => setActiveMonthIdx(idx)}
                        onClick={() => setActiveMonthIdx(idx)}
                      />
                      {idx % 2 === 0 || idx === cell.series.length - 1 ? (
                        <text
                          x={cx}
                          y={height - 8}
                          textAnchor="middle"
                          className="fill-zinc-400 font-mono text-[10px]"
                        >
                          {pt.month}
                        </text>
                      ) : null}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* Right: Definition Inspector */}
        <div className="min-w-0 lg:col-span-5">
          <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-left shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/90 px-4 py-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-300">
                Definition Inspector
              </span>
              <div className="flex items-center gap-1" role="tablist" aria-label="Definition Inspector tabs">
                {[
                  { id: "sql" as const, label: "dbt SQL", icon: Code2 },
                  { id: "kimball" as const, label: "Kimball model", icon: Database },
                  { id: "tests" as const, label: "Tests", icon: ShieldCheck },
                ].map(({ id, label, icon: Icon }) => {
                  const selected = inspectorTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setInspectorTab(id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors motion-reduce:transition-none ${
                        selected
                          ? "bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/40"
                          : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                      }`}
                    >
                      <Icon size={12} />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 p-4">
              {inspectorTab === "sql" && (
                <div>
                  <p className="mb-2 font-mono text-[10.5px] uppercase tracking-wider text-zinc-400">
                    Compiled query for {segment} / {metric}
                  </p>
                  <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-zinc-800 bg-zinc-900/70 p-3.5 font-mono text-[11.5px] leading-relaxed text-cyan-200">
                    <code>{sqlText}</code>
                  </pre>
                </div>
              )}

              {inspectorTab === "kimball" && (
                <div className="space-y-3 text-xs text-zinc-300">
                  <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      Active Fact Table
                    </p>
                    <p className="mt-1 font-mono text-sm font-bold text-cyan-300">
                      {kimballSpec.factTable}
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-400">{kimballSpec.factType}</p>
                  </div>

                  <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      Grain &amp; Keys
                    </p>
                    <p className="mt-1 leading-relaxed text-zinc-200">{kimballSpec.grain}</p>
                    <p className="mt-1.5 font-mono text-[11px] text-amber-300">
                      {kimballSpec.primaryKey}
                    </p>
                  </div>

                  <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      SCD Type 2 Join Guard
                    </p>
                    <p className="mt-1 leading-relaxed text-zinc-300">{kimballSpec.scdNote}</p>
                  </div>
                </div>
              )}

              {inspectorTab === "tests" && (
                <div className="space-y-2.5">
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-400">
                    dbt Schema &amp; Contract Assertions
                  </p>
                  {BI_DBT_TESTS.map((t) => (
                    <div
                      key={t.test}
                      className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-cyan-300">
                          {t.test}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                          <CheckCircle2 size={11} />
                          {t.status}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-zinc-200">{t.target}</p>
                      <p className="mt-0.5 text-[11px] text-zinc-400">{t.detail}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-zinc-800 bg-zinc-900/60 px-4 py-2.5 font-mono text-[10.5px] text-zinc-400">
              Offline static dataset · zero backend · modeled on NAAAP BigQuery + dbt warehouse
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
