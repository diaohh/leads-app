"use client";

import { Badge, Card, Group, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { SOURCE_COLORS } from "../constants";
import type { SourceStat } from "../types";

type Props = {
  bySource: SourceStat[];
};

export function SourceBreakdown({ bySource }: Props) {
  return (
    <Card withBorder radius="md" padding="lg">
      <Stack gap="md">
        <Title order={4}>Leads por fuente</Title>
        <SimpleGrid cols={{ base: 2, xs: 3, md: 5 }} spacing="md">
          {bySource.map((stat) => (
            <Card
              key={stat.source}
              withBorder
              radius="md"
              padding="md"
              bg="gray.0"
            >
              <Stack gap={6}>
                <Group justify="space-between" align="center" wrap="nowrap">
                  <Badge color={SOURCE_COLORS[stat.source]} variant="light">
                    {stat.label}
                  </Badge>
                  <Text size="xs" c="dimmed">
                    {stat.percent.toFixed(0)}%
                  </Text>
                </Group>
                <Title order={3}>{stat.count}</Title>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
      </Stack>
    </Card>
  );
}
