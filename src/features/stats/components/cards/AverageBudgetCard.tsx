"use client";

import { Card, Group, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { FiDollarSign } from "react-icons/fi";
import { formatMoney } from "@/lib/format";

type Props = {
  averageBudget: number | null;
  budgetedCount: number;
};

export function AverageBudgetCard({ averageBudget, budgetedCount }: Props) {
  const value =
    averageBudget === null ? "—" : formatMoney(Math.round(averageBudget));
  const helper =
    budgetedCount === 0
      ? "Sin leads con presupuesto cargado"
      : `Sobre ${budgetedCount} lead${budgetedCount === 1 ? "" : "s"} con presupuesto`;

  return (
    <Card withBorder radius="md" padding="lg" h="100%">
      <Group align="center" gap="md" wrap="nowrap">
        <ThemeIcon size={48} radius="md" variant="light" color="teal">
          <FiDollarSign size={24} aria-hidden />
        </ThemeIcon>
        <Stack gap={2}>
          <Text c="dimmed" size="sm">
            Presupuesto promedio
          </Text>
          <Title order={2}>{value}</Title>
          <Text c="dimmed" size="xs">
            {helper}
          </Text>
        </Stack>
      </Group>
    </Card>
  );
}
