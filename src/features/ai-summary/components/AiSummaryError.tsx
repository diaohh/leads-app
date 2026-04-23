"use client";

import { Alert, Button, Center, Stack } from "@mantine/core";
import { FiAlertTriangle, FiRefreshCw } from "react-icons/fi";

type Props = {
  message?: string;
  onRetry: () => void;
};

export function AiSummaryError({ message, onRetry }: Props) {
  return (
    <Center py="xl">
      <Stack align="center" gap="sm" maw={480} w="100%">
        <Alert
          variant="light"
          color="red"
          icon={<FiAlertTriangle aria-hidden />}
          title="No pudimos generar el resumen"
          w="100%"
        >
          {message ??
            "Ocurrió un error inesperado al contactar al proveedor de IA."}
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
