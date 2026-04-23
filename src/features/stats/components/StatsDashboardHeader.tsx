"use client";

import { Stack, Text, Title } from "@mantine/core";

export function StatsDashboardHeader() {
  return (
    <Stack gap={4}>
      <Title order={2}>Dashboard</Title>
      <Text c="dimmed" size="sm">
        Vista agregada sobre todos los leads registrados.
      </Text>
    </Stack>
  );
}
