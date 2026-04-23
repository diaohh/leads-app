import type { AiSummary, AiSummaryInput } from "../types";

type SummaryResponse = {
  summary?: AiSummary;
  model?: string;
  error?: string;
};

export type GeneratedSummary = {
  summary: AiSummary;
  model: string;
};

export async function generateSummary(
  input: AiSummaryInput,
): Promise<GeneratedSummary> {
  const response = await fetch("/api/summary", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  const payload = (await response.json().catch(() => null)) as
    | SummaryResponse
    | null;

  if (!response.ok || !payload?.summary || !payload.model) {
    const message =
      payload?.error ?? `La generación del resumen falló (HTTP ${response.status}).`;
    throw new Error(message);
  }

  return { summary: payload.summary, model: payload.model };
}
