import type { LeadSource } from "./types";
import { LEAD_SOURCES } from "./types";

export const DEFAULT_PAGE_SIZE = 10;

export const SOURCE_LABELS: Record<LeadSource, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  landing_page: "Landing page",
  referido: "Referido",
  otro: "Otro",
};

export const SOURCE_OPTIONS = LEAD_SOURCES.map((value) => ({
  value,
  label: SOURCE_LABELS[value],
}));

export const EMPTY_LEAD_INPUT = {
  name: "",
  email: "",
  phone: "",
  source: "" as LeadSource,
  productInterest: "",
  budget: undefined as number | undefined,
};
