import type {
  Lead,
  LeadFilters,
  LeadInput,
  LeadsPage,
  LeadsPagination,
} from "../types";
import { mockLeadsRepository } from "./leads.repository.mock";

export interface LeadsRepository {
  list(filters: LeadFilters, pagination: LeadsPagination): Promise<LeadsPage>;
  listAll(): Promise<Lead[]>;
  getById(id: string): Promise<Lead | null>;
  create(input: LeadInput): Promise<Lead>;
  update(id: string, input: LeadInput): Promise<Lead>;
  remove(id: string): Promise<void>;
}

export const leadsRepository: LeadsRepository = mockLeadsRepository;
