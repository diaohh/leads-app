"use client";

import {
  Card,
  Group,
  Progress,
  Stack,
  Text,
  Title,
  Tooltip,
} from "@mantine/core";
import { SOURCE_COLORS } from "../constants";
import type { SourceStat } from "../types";

type Props = {
  bySource: SourceStat[];
  total: number;
};

export function SourceSegmentedBar({ bySource, total }: Props) {
  const visible = bySource.filter((stat) => stat.count > 0);

  return (
    <Card withBorder radius="md" padding="lg">
      <Stack gap="md">
        <Title order={4}>Distribución por fuente</Title>

        {total === 0 ? (
          <Text c="dimmed" size="sm">
            Aún no hay leads para graficar.
          </Text>
        ) : (
          <>
            <Progress.Root size="xl" radius="md">
              {visible.map((stat) => (
                <Tooltip
                  key={stat.source}
                  label={`${stat.label}: ${stat.count} (${stat.percent.toFixed(1)}%)`}
                  withArrow
                >
                  <Progress.Section
                    value={stat.percent}
                    color={SOURCE_COLORS[stat.source]}
                  />
                </Tooltip>
              ))}
            </Progress.Root>

            <Group gap="md" wrap="wrap">
              {bySource.map((stat) => (
                <Group key={stat.source} gap={8} wrap="nowrap">
                  <span
                    aria-hidden
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 2,
                      background: `var(--mantine-color-${SOURCE_COLORS[stat.source]}-6)`,
                      display: "inline-block",
                    }}
                  />
                  <Text size="sm">
                    {stat.label}{" "}
                    <Text span c="dimmed" size="sm">
                      ({stat.count} · {stat.percent.toFixed(1)}%)
                    </Text>
                  </Text>
                </Group>
              ))}
            </Group>
          </>
        )}
      </Stack>
    </Card>
  );
}
