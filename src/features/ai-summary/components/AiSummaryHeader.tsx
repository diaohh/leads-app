"use client";

import { Button, Group, Stack, Text, Title } from "@mantine/core";
import { FiRefreshCw } from "react-icons/fi";
import { formatRelativeDate } from "@/lib/format";

type Props = {
  generatedAt: string | null;
  model: string | null;
  isLoading: boolean;
  canRegenerate: boolean;
  onRegenerate: () => void;
};

export function AiSummaryHeader({
  generatedAt,
  model,
  isLoading,
  canRegenerate,
  onRegenerate,
}: Props) {
  const subtitle = generatedAt
    ? `Generado ${formatRelativeDate(generatedAt)}${model ? ` · ${model}` : ""}`
    : "Genera un resumen ejecutivo del estado de los leads.";

  return (
    <Group justify="space-between" align="flex-start" wrap="wrap" gap="md">
      <Stack gap={4}>
        <Title order={2}>Resumen con IA</Title>
        <Text c="dimmed" size="sm">
          {subtitle}
        </Text>
      </Stack>
      <Button
        leftSection={<FiRefreshCw aria-hidden />}
        variant="light"
        onClick={onRegenerate}
        loading={isLoading}
        disabled={!canRegenerate}
      >
        Regenerar
      </Button>
    </Group>
  );
}
