import type { Lead, LeadSource } from "@/features/leads/types";

export type SourceStat = {
  source: LeadSource;
  label: string;
  count: number;
  percent: number;
};

export type LeadsStats = {
  total: number;
  averageBudget: number | null;
  budgetedCount: number;
  bySource: SourceStat[];
  recent7d: Lead[];
};
