"use client";

import { Stack, Text } from "@mantine/core";
import { FiCheckCircle, FiPieChart, FiTrendingUp } from "react-icons/fi";
import { useAiSummary } from "../queries/use-ai-summary";
import { AiSummaryHeader } from "./AiSummaryHeader";
import { AiSummaryLoading } from "./AiSummaryLoading";
import { AiSummaryError } from "./AiSummaryError";
import { RecommendationsList } from "./RecommendationsList";
import { SummarySection } from "./SummarySection";

export function AiSummaryView() {
  const state = useAiSummary();

  const showLoading = state.isLoading && !state.summary;
  const showError = state.isError && !state.summary;

  return (
    <Stack gap="lg">
      <AiSummaryHeader
        generatedAt={state.summary?.generatedAt ?? null}
        model={state.summary?.model ?? null}
        isLoading={state.isLoading}
        canRegenerate={state.isReadyToGenerate}
        onRegenerate={state.regenerate}
      />

      {showError ? (
        <AiSummaryError
          message={state.error?.message}
          onRetry={state.regenerate}
        />
      ) : showLoading ? (
        <AiSummaryLoading />
      ) : state.summary ? (
        <Stack gap="lg">
          <SummarySection
            title="Análisis general"
            icon={FiPieChart}
            color="blue"
          >
            <Text size="sm">{state.summary.summary.general}</Text>
          </SummarySection>

          <SummarySection
            title="Fuente principal"
            icon={FiTrendingUp}
            color="grape"
          >
            <Text size="sm">{state.summary.summary.mainSource}</Text>
          </SummarySection>

          <SummarySection
            title="Recomendaciones"
            icon={FiCheckCircle}
            color="teal"
          >
            <RecommendationsList
              items={state.summary.summary.recommendations}
            />
          </SummarySection>
        </Stack>
      ) : null}
    </Stack>
  );
}
