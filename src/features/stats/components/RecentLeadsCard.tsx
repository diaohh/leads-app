"use client";

import {
  Avatar,
  Badge,
  Card,
  Center,
  Group,
  ScrollArea,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { FiInbox } from "react-icons/fi";
import { SOURCE_LABELS } from "@/features/leads/constants";
import type { Lead } from "@/features/leads/types";
import { formatMoney, formatRelativeDate } from "@/lib/format";
import { SOURCE_COLORS } from "../constants";

type Props = {
  leads: Lead[];
};

function getInitial(name: string): string {
  const trimmed = name.trim();
  return trimmed ? trimmed[0].toUpperCase() : "?";
}

export function RecentLeadsCard({ leads }: Props) {
  const count = leads.length;

  return (
    <Card withBorder radius="md" padding="lg">
      <Stack gap="md">
        <Stack gap={4}>
          <Title order={4}>Últimos 7 días</Title>
          <Text c="dimmed" size="sm">
            {count === 0
              ? "Sin actividad en la última semana."
              : `${count} lead${count === 1 ? "" : "s"} en los últimos 7 días.`}
          </Text>
        </Stack>

        {count === 0 ? (
          <Center py="lg">
            <Stack align="center" gap="xs" maw={320} ta="center">
              <FiInbox size={28} aria-hidden />
              <Text c="dimmed" size="sm">
                Cuando ingresen nuevos leads, aparecerán aquí.
              </Text>
            </Stack>
          </Center>
        ) : (
          <ScrollArea h={360} offsetScrollbars>
            <Stack gap="xs">
              {leads.map((lead) => (
                <Group
                  key={lead.id}
                  justify="space-between"
                  align="center"
                  wrap="nowrap"
                  gap="md"
                  px="xs"
                  py="xs"
                  style={{
                    borderRadius: "var(--mantine-radius-sm)",
                  }}
                >
                  <Group align="center" gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
                    <Avatar
                      radius="xl"
                      size="md"
                      color={SOURCE_COLORS[lead.source]}
                    >
                      {getInitial(lead.name)}
                    </Avatar>
                    <Stack gap={2} style={{ minWidth: 0 }}>
                      <Text fw={500} truncate>
                        {lead.name}
                      </Text>
                      <Group gap="xs" wrap="nowrap">
                        <Badge
                          color={SOURCE_COLORS[lead.source]}
                          variant="light"
                          size="sm"
                        >
                          {SOURCE_LABELS[lead.source]}
                        </Badge>
                        <Text size="xs" c="dimmed">
                          {formatRelativeDate(lead.createdAt)}
                        </Text>
                      </Group>
                    </Stack>
                  </Group>

                  <Text fw={500} c="dimmed" size="sm">
                    {formatMoney(lead.budget)}
                  </Text>
                </Group>
              ))}
            </Stack>
          </ScrollArea>
        )}
      </Stack>
    </Card>
  );
}
