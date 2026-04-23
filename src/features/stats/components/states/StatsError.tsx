"use client";

import { Alert, Button, Center, Stack } from "@mantine/core";
import { FiAlertTriangle, FiRefreshCw } from "react-icons/fi";

type Props = {
  message?: string;
  onRetry: () => void;
};

export function StatsError({ message, onRetry }: Props) {
  return (
    <Center py="xl">
      <Stack align="center" gap="sm" maw={420}>
        <Alert
          variant="light"
          color="red"
          icon={<FiAlertTriangle aria-hidden />}
          title="No pudimos cargar las estadísticas"
          w="100%"
        >
          {message ?? "Ocurrió un error inesperado al calcular las métricas."}
        </Alert>
        <Button
          leftSection={<FiRefreshCw aria-hidden />}
          variant="light"
          onClick={onRetry}
        >
          Reintentar
        </Button>
      </Stack>
    </Center>
  );
}
