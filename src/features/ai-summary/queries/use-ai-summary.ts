"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { useMutation } from "@tanstack/react-query";
import { useLeadsStatsQuery } from "@/features/stats/queries/use-leads-stats-query";
import type { LeadsStats } from "@/features/stats/types";
import {
  generateSummary,
  type GeneratedSummary,
} from "../services/generate-summary";
import {
  clearCachedSummary,
  getCachedSummary,
  setCachedSummary,
  subscribeToCachedSummary,
} from "../services/storage";
import type { AiSummaryInput, CachedAiSummary } from "../types";

function toInput(stats: LeadsStats): AiSummaryInput {
  return {
    total: stats.total,
    averageBudget: stats.averageBudget,
    budgetedCount: stats.budgetedCount,
    bySource: stats.bySource.map((s) => ({
      label: s.label,
      count: s.count,
      percent: s.percent,
    })),
  };
}

const serverSnapshot = (): CachedAiSummary | null => null;

function useCachedSummary(): CachedAiSummary | null {
  return useSyncExternalStore(
    subscribeToCachedSummary,
    getCachedSummary,
    serverSnapshot,
  );
}

export type UseAiSummaryResult = {
  summary: CachedAiSummary | null;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  isReadyToGenerate: boolean;
  regenerate: () => void;
  clear: () => void;
};

export function useAiSummary(): UseAiSummaryResult {
  const statsQuery = useLeadsStatsQuery();
  const cached = useCachedSummary();
  const autoGenTriggered = useRef(false);

  const {
    mutate,
    isPending,
    isError: isMutationError,
    error: mutationError,
  } = useMutation<GeneratedSummary, Error, AiSummaryInput>({
    mutationFn: generateSummary,
    onSuccess: ({ summary, model }) => {
      setCachedSummary({
        summary,
        model,
        generatedAt: new Date().toISOString(),
      });
    },
  });

  const statsData = statsQuery.data;

  const regenerate = useCallback(() => {
    if (!statsData) return;
    mutate(toInput(statsData));
  }, [mutate, statsData]);

  useEffect(() => {
    if (cached !== null) return;
    if (!statsData) return;
    if (autoGenTriggered.current) return;
    if (isPending) return;
    autoGenTriggered.current = true;
    mutate(toInput(statsData));
  }, [cached, statsData, isPending, mutate]);

  const clear = useCallback(() => {
    clearCachedSummary();
    autoGenTriggered.current = false;
  }, []);

  return {
    summary: cached,
    isLoading: isPending || statsQuery.isLoading,
    isError: isMutationError || statsQuery.isError,
    error:
      (mutationError as Error | null) ??
      (statsQuery.error as Error | null) ??
      null,
    isReadyToGenerate: Boolean(statsData) && !isPending,
    regenerate,
    clear,
  };
}
