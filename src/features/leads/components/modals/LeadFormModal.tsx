"use client";

import { Button, Group, Modal } from "@mantine/core";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver } from "react-hook-form";
import { EMPTY_LEAD_INPUT } from "../../constants";
import { leadInputSchema } from "../../schemas";
import { useCreateLead } from "../../mutations/use-create-lead";
import { useUpdateLead } from "../../mutations/use-update-lead";
import type { LeadInput } from "../../types";
import { LeadFormFields } from "./LeadFormFields";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  leadId?: string;
  initialValues?: LeadInput;
};

function sanitize(values: LeadInput): LeadInput {
  const clean = (value: string | undefined) => {
    const trimmed = value?.trim();
    return trimmed ? trimmed : undefined;
  };
  return {
    ...values,
    phone: clean(values.phone),
    productInterest: clean(values.productInterest),
  };
}

export function LeadFormModal({ isOpen, onClose, leadId, initialValues }: Props) {
  const isEdit = Boolean(leadId);
  const title = isEdit ? "Editar lead" : "Crear lead";

  const createLead = useCreateLead();
  const updateLead = useUpdateLead();
  const isSubmitting = createLead.isPending || updateLead.isPending;

  const form = useForm<LeadInput>({
    resolver: zodResolver(leadInputSchema) as unknown as Resolver<LeadInput>,
    defaultValues: (initialValues ?? EMPTY_LEAD_INPUT) as LeadInput,
    mode: "onBlur",
  });

  const handleSubmit = form.handleSubmit(async (values) => {
    const payload = sanitize(values);
    if (leadId) {
      await updateLead.mutateAsync({ id: leadId, input: payload });
    } else {
      await createLead.mutateAsync(payload);
    }
    onClose();
  });

  return (
    <Modal
      opened={isOpen}
      onClose={onClose}
      title={title}
      size="lg"
      centered
      closeOnClickOutside={!isSubmitting}
      closeOnEscape={!isSubmitting}
    >
      <form onSubmit={handleSubmit} noValidate>
        <LeadFormFields control={form.control} />
        <Group justify="flex-end" gap="sm" mt="lg">
          <Button variant="default" onClick={onClose} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {isEdit ? "Guardar cambios" : "Crear lead"}
          </Button>
        </Group>
      </form>
    </Modal>
  );
}
