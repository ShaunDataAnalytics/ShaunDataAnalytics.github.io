import type { EvidenceLabel } from "@/data";

const LABEL_STYLES: Record<EvidenceLabel, string> = {
  "LIVE DEMO":
    "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300",
  "CASE STUDY":
    "border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300",
  "EVAL-SCORED":
    "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300",
  "NO PUBLIC REPO":
    "border-zinc-300 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800/90 dark:text-zinc-300",
};

const DARK_SURFACE_STYLES: Record<EvidenceLabel, string> = {
  "LIVE DEMO": "border-emerald-400/35 bg-emerald-400/15 text-emerald-300",
  "CASE STUDY": "border-cyan-400/35 bg-cyan-400/15 text-cyan-300",
  "EVAL-SCORED": "border-amber-400/35 bg-amber-400/15 text-amber-300",
  "NO PUBLIC REPO": "border-zinc-700 bg-zinc-800/90 text-zinc-300",
};

type EvidenceBadgeProps = {
  label: EvidenceLabel;
  compact?: boolean;
  darkSurface?: boolean;
};

export default function EvidenceBadge({
  label,
  compact = false,
  darkSurface = false,
}: EvidenceBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border font-mono font-bold uppercase tracking-wider ${
        compact ? "px-1.5 py-0.5 text-[9.5px]" : "px-2 py-0.5 text-[10px]"
      } ${darkSurface ? DARK_SURFACE_STYLES[label] : LABEL_STYLES[label]}`}
    >
      {label}
    </span>
  );
}
