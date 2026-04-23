"use client";

import { Card, Group, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { FiUsers } from "react-icons/fi";

type Props = {
  total: number;
};

export function TotalLeadsCard({ total }: Props) {
  return (
    <Card withBorder radius="md" padding="lg" h="100%">
      <Group align="center" gap="md" wrap="nowrap">
        <ThemeIcon size={48} radius="md" variant="light" color="blue">
          <FiUsers size={24} aria-hidden />
        </ThemeIcon>
        <Stack gap={2}>
          <Text c="dimmed" size="sm">
            Total de leads
          </Text>
          <Title order={2}>{total}</Title>
        </Stack>
      </Group>
    </Card>
  );
}
