import dayjs from "dayjs";
import type {
  Lead,
  LeadFilters,
  LeadsPage,
  LeadsPagination,
} from "./types";

export function sortByCreatedAtDesc(leads: Lead[]): Lead[] {
  return [...leads].sort((a, b) =>
    a.createdAt < b.createdAt ? 1 : a.createdAt > b.createdAt ? -1 : 0,
  );
}

function matchesSearch(lead: Lead, search: string): boolean {
  if (!search) return true;
  const needle = search.trim().toLowerCase();
  if (!needle) return true;
  return (
    lead.name.toLowerCase().includes(needle) ||
    lead.email.toLowerCase().includes(needle)
  );
}

function matchesSources(lead: Lead, sources: LeadFilters["sources"]): boolean {
  if (sources.length === 0) return true;
  return sources.includes(lead.source);
}

function matchesDateRange(
  lead: Lead,
  dateFrom: string | null,
  dateTo: string | null,
): boolean {
  const created = dayjs(lead.createdAt);
  if (dateFrom) {
    const from = dayjs(dateFrom).startOf("day");
    if (created.isBefore(from)) return false;
  }
  if (dateTo) {
    const to = dayjs(dateTo).endOf("day");
    if (created.isAfter(to)) return false;
  }
  return true;
}

export function applyLeadFilters(
  leads: Lead[],
  filters: LeadFilters,
  pagination: LeadsPagination,
): LeadsPage {
  const filtered = leads.filter(
    (lead) =>
      matchesSources(lead, filters.sources) &&
      matchesDateRange(lead, filters.dateFrom, filters.dateTo) &&
      matchesSearch(lead, filters.search),
  );
  const sorted = sortByCreatedAtDesc(filtered);
  const total = sorted.length;
  const start = (pagination.page - 1) * pagination.pageSize;
  const items = sorted.slice(start, start + pagination.pageSize);
  return {
    items,
    total,
    page: pagination.page,
    pageSize: pagination.pageSize,
  };
}

export function hasActiveLeadFilters(filters: LeadFilters): boolean {
  return (
    filters.search.trim() !== "" ||
    filters.sources.length > 0 ||
    filters.dateFrom !== null ||
    filters.dateTo !== null
  );
}
