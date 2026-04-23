import { DEFAULT_GEMINI_MODEL } from "../constants";
import type { AiSummary, AiSummaryInput } from "../types";
import type { AiSummaryProvider } from "./types";

type RemoteResponse = {
  summary?: AiSummary;
  model?: string;
  error?: string;
  details?: unknown;
};

export const remoteProvider: AiSummaryProvider = {
  id: "remote",
  model: DEFAULT_GEMINI_MODEL,
  async generate(input: AiSummaryInput): Promise<AiSummary> {
    const response = await fetch("/api/summary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    const payload = (await response.json().catch(() => null)) as
      | RemoteResponse
      | null;

    if (!response.ok || !payload?.summary) {
      const message =
        payload?.error ??
        `La generación remota falló (HTTP ${response.status}).`;
      throw new Error(message);
    }

    return payload.summary;
  },
};
