import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notifications } from "@mantine/notifications";
import { leadsRepository } from "../services/leads.repository";

export function useDeleteLead() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: (id) => leadsRepository.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      notifications.show({
        color: "green",
        title: "Lead eliminado",
        message: "El lead se eliminó correctamente.",
      });
    },
    onError: (error) => {
      notifications.show({
        color: "red",
        title: "No se pudo eliminar el lead",
        message: error.message,
      });
    },
  });
}
