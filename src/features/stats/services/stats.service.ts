import { SOURCE_LABELS } from "@/features/leads/constants";
import { LEAD_SOURCES, type Lead } from "@/features/leads/types";
import type { LeadsStats, SourceStat } from "../types";

export function computeLeadsStats(leads: Lead[]): LeadsStats {
  const total = leads.length;

  const budgeted = leads.filter(
    (lead): lead is Lead & { budget: number } =>
      typeof lead.budget === "number",
  );
  const budgetedCount = budgeted.length;
  const averageBudget =
    budgetedCount === 0
      ? null
      : budgeted.reduce((sum, lead) => sum + lead.budget, 0) / budgetedCount;

  const countBySource = new Map<string, number>();
  for (const lead of leads) {
    countBySource.set(lead.source, (countBySource.get(lead.source) ?? 0) + 1);
  }

  const bySource: SourceStat[] = LEAD_SOURCES.map((source) => {
    const count = countBySource.get(source) ?? 0;
    return {
      source,
      label: SOURCE_LABELS[source],
      count,
      percent: total === 0 ? 0 : (count / total) * 100,
    };
  }).sort((a, b) => {
    if (b.count !== a.count) return b.count - a.count;
    return a.label.localeCompare(b.label);
  });

  return { total, averageBudget, budgetedCount, bySource };
}
