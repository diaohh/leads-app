import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { DEFAULT_PAGE_SIZE } from "../constants";
import type { LeadFilters, LeadSource, LeadsPagination } from "../types";

type FiltersStoreState = LeadFilters & LeadsPagination;

const INITIAL_STATE: FiltersStoreState = {
  search: "",
  sources: [],
  dateFrom: null,
  dateTo: null,
  page: 1,
  pageSize: DEFAULT_PAGE_SIZE,
};

type FiltersStore = FiltersStoreState & {
  setSearch: (search: string) => void;
  setSources: (sources: LeadSource[]) => void;
  setDateRange: (from: string | null, to: string | null) => void;
  setPage: (page: number) => void;
  reset: () => void;
};

export const useFiltersStore = create<FiltersStore>()(
  persist(
    (set) => ({
      ...INITIAL_STATE,
      setSearch: (search) => set({ search, page: 1 }),
      setSources: (sources) => set({ sources, page: 1 }),
      setDateRange: (dateFrom, dateTo) => set({ dateFrom, dateTo, page: 1 }),
      setPage: (page) => set({ page }),
      reset: () => set({ ...INITIAL_STATE }),
    }),
    {
      name: "leads-app:v1:filters",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        search: state.search,
        sources: state.sources,
        dateFrom: state.dateFrom,
        dateTo: state.dateTo,
      }),
    },
  ),
);
