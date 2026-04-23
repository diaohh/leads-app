import dayjs from "dayjs";
import { SOURCE_LABELS } from "@/features/leads/constants";
import { LEAD_SOURCES, type Lead } from "@/features/leads/types";
import type { LeadsStats, SourceStat } from "../types";

const RECENT_WINDOW_DAYS = 7;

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

  const cutoff = dayjs().subtract(RECENT_WINDOW_DAYS, "day");
  const recent7d = leads
    .filter((lead) => dayjs(lead.createdAt).isAfter(cutoff))
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));

  return { total, averageBudget, budgetedCount, bySource, recent7d };
}
