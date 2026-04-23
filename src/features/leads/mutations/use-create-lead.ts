import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notifications } from "@mantine/notifications";
import { leadsRepository } from "../services/leads.repository";
import type { Lead, LeadInput } from "../types";

export function useCreateLead() {
  const queryClient = useQueryClient();
  return useMutation<Lead, Error, LeadInput>({
    mutationFn: (input) => leadsRepository.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      notifications.show({
        color: "green",
        title: "Lead creado",
        message: "El lead se registró correctamente.",
      });
    },
    onError: (error) => {
      notifications.show({
        color: "red",
        title: "No se pudo crear el lead",
        message: error.message,
      });
    },
  });
}
