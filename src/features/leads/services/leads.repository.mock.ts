import seedLeads from "@/mocks/leads.json";
import { simulatedLatency } from "@/lib/delay";
import type {
  Lead,
  LeadFilters,
  LeadInput,
  LeadsPage,
  LeadsPagination,
} from "../types";
import { leadInputSchema } from "../schemas";
import { applyLeadFilters } from "../utils";

const STORAGE_KEY = "leads-app:v1:leads";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function loadFromStorage(): Lead[] | null {
  if (!isBrowser()) return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Lead[];
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function saveToStorage(leads: Lead[]): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
}

let memoryStore: Lead[] | null = null;

function readAll(): Lead[] {
  if (memoryStore) return memoryStore;
  const fromStorage = loadFromStorage();
  if (fromStorage) {
    memoryStore = fromStorage;
    return memoryStore;
  }
  memoryStore = [...(seedLeads as Lead[])];
  saveToStorage(memoryStore);
  return memoryStore;
}

function writeAll(leads: Lead[]): void {
  memoryStore = leads;
  saveToStorage(leads);
}

function normalizeInput(input: LeadInput): LeadInput {
  const parsed = leadInputSchema.parse(input);
  return parsed as LeadInput;
}

export const mockLeadsRepository = {
  async list(
    filters: LeadFilters,
    pagination: LeadsPagination,
  ): Promise<LeadsPage> {
    await simulatedLatency();
    return applyLeadFilters(readAll(), filters, pagination);
  },

  async listAll(): Promise<Lead[]> {
    await simulatedLatency();
    return [...readAll()];
  },

  async getById(id: string): Promise<Lead | null> {
    await simulatedLatency();
    return readAll().find((lead) => lead.id === id) ?? null;
  },

  async create(input: LeadInput): Promise<Lead> {
    await simulatedLatency();
    const clean = normalizeInput(input);
    const lead: Lead = {
      ...clean,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    writeAll([lead, ...readAll()]);
    return lead;
  },

  async update(id: string, input: LeadInput): Promise<Lead> {
    await simulatedLatency();
    const clean = normalizeInput(input);
    const current = readAll();
    const index = current.findIndex((lead) => lead.id === id);
    if (index === -1) throw new Error(`Lead no encontrado: ${id}`);
    const updated: Lead = {
      ...current[index],
      ...clean,
    };
    const next = [...current];
    next[index] = updated;
    writeAll(next);
    return updated;
  },

  async remove(id: string): Promise<void> {
    await simulatedLatency();
    const current = readAll();
    const next = current.filter((lead) => lead.id !== id);
    if (next.length === current.length) {
      throw new Error(`Lead no encontrado: ${id}`);
    }
    writeAll(next);
  },
};
