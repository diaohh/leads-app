"use client";

import { Badge, Divider, Group, Modal, Stack, Text } from "@mantine/core";
import { SOURCE_LABELS } from "../../constants";
import { formatDateTime, formatMoney, emptyFallback } from "@/lib/format";
import type { Lead } from "../../types";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  lead: Lead | null;
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Stack gap={2}>
      <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
        {label}
      </Text>
      <Text size="sm">{children}</Text>
    </Stack>
  );
}

export function LeadDetailModal({ isOpen, onClose, lead }: Props) {
  return (
    <Modal
      opened={isOpen}
      onClose={onClose}
      title="Detalle del lead"
      size="lg"
      centered
    >
      {lead && (
        <Stack gap="md">
          <Group justify="space-between" align="flex-start">
            <Stack gap={2}>
              <Text fw={600} size="lg">
                {lead.name}
              </Text>
              <Text c="dimmed" size="sm">
                {lead.email}
              </Text>
            </Stack>
            <Badge variant="light" color="blue">
              {SOURCE_LABELS[lead.source]}
            </Badge>
          </Group>
          <Divider />
          <Group grow align="flex-start">
            <Field label="Teléfono">{emptyFallback(lead.phone)}</Field>
            <Field label="Presupuesto">{formatMoney(lead.budget)}</Field>
          </Group>
          <Field label="Producto de interés">
            {emptyFallback(lead.productInterest)}
          </Field>
          <Field label="Fecha de creación">
            {formatDateTime(lead.createdAt)}
          </Field>
        </Stack>
      )}
    </Modal>
  );
}
