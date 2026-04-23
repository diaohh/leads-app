"use client";

import { Card, Skeleton, Stack } from "@mantine/core";

export function AiSummaryLoading() {
  return (
    <Stack gap="lg">
      {[0, 1, 2].map((i) => (
        <Card key={i} withBorder radius="md" padding="lg">
          <Stack gap="sm">
            <Skeleton height={22} width="40%" />
            <Skeleton height={14} />
            <Skeleton height={14} width="90%" />
            <Skeleton height={14} width="70%" />
          </Stack>
        </Card>
      ))}
    </Stack>
  );
}
