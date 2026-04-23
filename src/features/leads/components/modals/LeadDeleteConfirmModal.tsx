"use client";

import { Button, Group, Modal, Stack, Text } from "@mantine/core";
import { useDeleteLead } from "../../mutations/use-delete-lead";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  leadId: string | null;
  leadName: string | null;
};

export function LeadDeleteConfirmModal({
  isOpen,
  onClose,
  leadId,
  leadName,
}: Props) {
  const deleteLead = useDeleteLead();

  const handleConfirm = async () => {
    if (!leadId) return;
    await deleteLead.mutateAsync(leadId);
    onClose();
  };

  return (
    <Modal
      opened={isOpen}
      onClose={onClose}
      title="Eliminar lead"
      size="md"
      centered
      closeOnClickOutside={!deleteLead.isPending}
      closeOnEscape={!deleteLead.isPending}
    >
      <Stack gap="md">
        <Text size="sm">
          ¿Seguro que quieres eliminar a{" "}
          <Text span fw={600}>
            {leadName ?? "este lead"}
          </Text>
          ? Esta acción no se puede deshacer.
        </Text>
        <Group justify="flex-end" gap="sm">
          <Button
            variant="default"
            onClick={onClose}
            disabled={deleteLead.isPending}
          >
            Cancelar
          </Button>
          <Button
            color="red"
            onClick={handleConfirm}
            loading={deleteLead.isPending}
          >
            Eliminar
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
