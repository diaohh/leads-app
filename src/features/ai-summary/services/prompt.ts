import { z } from "zod";
import type { AiSummaryInput } from "../types";

export const aiSummaryInputSchema = z.object({
  total: z.number().int().min(0),
  averageBudget: z.number().nullable(),
  budgetedCount: z.number().int().min(0),
  bySource: z.array(
    z.object({
      label: z.string(),
      count: z.number().int().min(0),
      percent: z.number().min(0).max(100),
    }),
  ),
});

export const aiSummarySchema = z.object({
  general: z.string().min(1),
  mainSource: z.string().min(1),
  recommendations: z.array(z.string().min(1)).min(1).max(5),
});

export const aiSummaryResponseSchema = {
  type: "object",
  required: ["general", "mainSource", "recommendations"],
  properties: {
    general: { type: "string" },
    mainSource: { type: "string" },
    recommendations: {
      type: "array",
      items: { type: "string" },
      minItems: 2,
      maxItems: 5,
    },
  },
} as const;

export function buildPrompt(input: AiSummaryInput): string {
  const budgetLine =
    input.averageBudget === null
      ? "- Presupuesto promedio: sin datos"
      : `- Presupuesto promedio: $${Math.round(input.averageBudget).toLocaleString("en-US")} (sobre ${input.budgetedCount} leads con presupuesto)`;

  const sourcesLine = input.bySource
    .map((s) => `  · ${s.label}: ${s.count} (${s.percent.toFixed(1)}%)`)
    .join("\n");

  return [
    "Eres un analista de marketing. Recibes estadísticas agregadas de leads y debes",
    "generar un resumen ejecutivo en español, breve y accionable.",
    "",
    "Devuelve un JSON con tres secciones:",
    "- general: 2-3 oraciones sobre el estado global del pipeline.",
    "- mainSource: 1-2 oraciones sobre la fuente dominante y qué implica.",
    "- recommendations: arreglo de 3 recomendaciones accionables, cada una una sola oración.",
    "",
    "Datos:",
    `- Total de leads: ${input.total}`,
    budgetLine,
    "- Distribución por fuente:",
    sourcesLine,
    "",
    "Responde únicamente con JSON válido que cumpla el schema indicado.",
  ].join("\n");
}
