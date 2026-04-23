export type AiSummary = {
  general: string;
  mainSource: string;
  recommendations: string[];
};

export type AiSummaryInputSource = {
  label: string;
  count: number;
  percent: number;
};

export type AiSummaryInput = {
  total: number;
  averageBudget: number | null;
  budgetedCount: number;
  bySource: AiSummaryInputSource[];
};

export type CachedAiSummary = {
  summary: AiSummary;
  generatedAt: string;
  model: string;
};
