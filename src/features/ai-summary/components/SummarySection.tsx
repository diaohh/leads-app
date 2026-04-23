"use client";

import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { Card, Group, Stack, ThemeIcon, Title } from "@mantine/core";

type Props = {
  title: string;
  icon: IconType;
  color: string;
  children: ReactNode;
};

export function SummarySection({ title, icon: Icon, color, children }: Props) {
  return (
    <Card withBorder radius="md" padding="lg">
      <Stack gap="sm">
        <Group gap="sm" align="center">
          <ThemeIcon size={36} radius="md" variant="light" color={color}>
            <Icon size={18} aria-hidden />
          </ThemeIcon>
          <Title order={4}>{title}</Title>
        </Group>
        {children}
      </Stack>
    </Card>
  );
}
