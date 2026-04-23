export const LEAD_SOURCES = [
  "instagram",
  "facebook",
  "landing_page",
  "referido",
  "otro",
] as const;

export type LeadSource = (typeof LEAD_SOURCES)[number];

export type Lead = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  source: LeadSource;
  productInterest?: string;
  budget?: number;
  createdAt: string;
};

export type LeadInput = Omit<Lead, "id" | "createdAt">;

export type LeadFilters = {
  search: string;
  sources: LeadSource[];
  dateFrom: string | null;
  dateTo: string | null;
};

export type LeadsPagination = {
  page: number;
  pageSize: number;
};

export type LeadsPage = {
  items: Lead[];
  total: number;
  page: number;
  pageSize: number;
};
