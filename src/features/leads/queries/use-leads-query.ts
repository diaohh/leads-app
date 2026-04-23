import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { leadsRepository } from "../services/leads.repository";
import { useFiltersStore } from "../store/filters-store";
import type { LeadFilters, LeadsPage, LeadsPagination } from "../types";

export const LEADS_QUERY_KEY = ["leads", "list"] as const;

export function useLeadsQuery() {
  const search = useFiltersStore((state) => state.search);
  const sources = useFiltersStore((state) => state.sources);
  const dateFrom = useFiltersStore((state) => state.dateFrom);
  const dateTo = useFiltersStore((state) => state.dateTo);
  const page = useFiltersStore((state) => state.page);
  const pageSize = useFiltersStore((state) => state.pageSize);

  const filters: LeadFilters = { search, sources, dateFrom, dateTo };
  const pagination: LeadsPagination = { page, pageSize };

  return useQuery<LeadsPage>({
    queryKey: [...LEADS_QUERY_KEY, filters, pagination],
    queryFn: () => leadsRepository.list(filters, pagination),
    placeholderData: keepPreviousData,
  });
}
