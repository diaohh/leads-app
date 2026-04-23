import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notifications } from "@mantine/notifications";
import { leadsRepository } from "../services/leads.repository";
import type { Lead, LeadInput } from "../types";

type UpdateLeadArgs = {
  id: string;
  input: LeadInput;
};

export function useUpdateLead() {
  const queryClient = useQueryClient();
  return useMutation<Lead, Error, UpdateLeadArgs>({
    mutationFn: ({ id, input }) => leadsRepository.update(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      notifications.show({
        color: "green",
        title: "Lead actualizado",
        message: "Los cambios se guardaron correctamente.",
      });
    },
    onError: (error) => {
      notifications.show({
        color: "red",
        title: "No se pudo actualizar el lead",
        message: error.message,
      });
    },
  });
}
