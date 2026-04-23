import { useQuery } from "@tanstack/react-query";
import { leadsRepository } from "@/features/leads/services/leads.repository";
import { computeLeadsStats } from "../services/stats.service";
import type { LeadsStats } from "../types";

export const LEADS_STATS_QUERY_KEY = ["leads", "stats"] as const;

export function useLeadsStatsQuery() {
  return useQuery<LeadsStats>({
    queryKey: LEADS_STATS_QUERY_KEY,
    queryFn: async () => computeLeadsStats(await leadsRepository.listAll()),
  });
}
