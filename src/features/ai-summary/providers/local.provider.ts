import { simulatedLatency } from "@/lib/delay";
import { formatMoney } from "@/lib/format";
import type { AiSummary, AiSummaryInput } from "../types";
import type { AiSummaryProvider } from "./types";

function buildGeneral(input: AiSummaryInput): string {
  if (input.total === 0) {
    return "Aún no tienes leads registrados. Cuando ingresen los primeros, este espacio mostrará un panorama ejecutivo del pipeline.";
  }
  const sources = input.bySource.filter((s) => s.count > 0).length;
  const budgetLine =
    input.averageBudget === null
      ? "Todavía no se ha cargado presupuesto en ningún lead."
      : `El presupuesto promedio es ${formatMoney(Math.round(input.averageBudget))} sobre ${input.budgetedCount} lead${input.budgetedCount === 1 ? "" : "s"} con dato.`;
  return `Actualmente tienes ${input.total} lead${input.total === 1 ? "" : "s"} distribuidos en ${sources} fuente${sources === 1 ? "" : "s"} activas. ${budgetLine}`;
}

function buildMainSource(input: AiSummaryInput): string {
  if (input.total === 0) {
    return "Sin datos suficientes para identificar una fuente principal.";
  }
  const top = input.bySource[0];
  if (!top || top.count === 0) {
    return "Ninguna fuente concentra leads todavía.";
  }
  return `La fuente principal es ${top.label}, con ${top.count} lead${top.count === 1 ? "" : "s"} (${top.percent.toFixed(1)}% del total). Representa tu canal más productivo hoy.`;
}

function buildRecommendations(input: AiSummaryInput): string[] {
  const recs: string[] = [];

  if (input.total === 0) {
    return [
      "Habilita formularios de captura en tus canales principales para empezar a medir.",
      "Define una primera hipótesis de fuente y destina presupuesto de prueba durante dos semanas.",
      "Documenta el flujo de calificación para cuando ingresen los primeros leads.",
    ];
  }

  const active = input.bySource.filter((s) => s.count > 0);
  const top = active[0];
  const second = active[1];

  if (top && top.percent >= 60) {
    recs.push(
      `Diversifica: ${top.label} concentra el ${top.percent.toFixed(0)}% del pipeline; una caída en ese canal afectaría todo el negocio.`,
    );
  } else if (second) {
    recs.push(
      `Refuerza ${second.label} (${second.percent.toFixed(0)}%) para consolidar una segunda fuente fuerte además de ${top?.label ?? "la principal"}.`,
    );
  }

  const unknown = input.total - input.budgetedCount;
  if (unknown > 0) {
    recs.push(
      `Completa el presupuesto de los ${unknown} lead${unknown === 1 ? "" : "s"} sin dato para mejorar la segmentación por ticket.`,
    );
  }

  if (input.averageBudget !== null && input.averageBudget > 0) {
    recs.push(
      `Prioriza seguimiento a los leads por encima de ${formatMoney(Math.round(input.averageBudget))} para maximizar conversión al ticket promedio.`,
    );
  }

  if (recs.length < 3) {
    recs.push(
      "Define un SLA de primer contacto (por ejemplo 24 h) y mídelo por fuente para detectar cuellos de botella.",
    );
  }

  return recs.slice(0, 3);
}

export const localProvider: AiSummaryProvider = {
  id: "local",
  model: "local-template",
  async generate(input: AiSummaryInput): Promise<AiSummary> {
    await simulatedLatency();
    return {
      general: buildGeneral(input),
      mainSource: buildMainSource(input),
      recommendations: buildRecommendations(input),
    };
  },
};
