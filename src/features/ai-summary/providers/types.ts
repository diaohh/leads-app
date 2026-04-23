import type { AiSummary, AiSummaryInput } from "../types";

export interface AiSummaryProvider {
  readonly id: "local" | "remote";
  readonly model: string;
  generate(input: AiSummaryInput): Promise<AiSummary>;
}
