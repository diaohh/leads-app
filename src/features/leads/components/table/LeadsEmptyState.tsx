"use client";

import { Button, Center, Stack, Text, Title } from "@mantine/core";
import { FiInbox, FiFilter } from "react-icons/fi";

type Props = {
  variant: "no-data" | "no-results";
  onClearFilters?: () => void;
};

export function LeadsEmptyState({ variant, onClearFilters }: Props) {
  const isNoResults = variant === "no-results";
  const Icon = isNoResults ? FiFilter : FiInbox;
  return (
    <Center py="xl">
      <Stack align="center" gap="sm" maw={360} ta="center">
        <Icon size={36} aria-hidden />
        <Title order={4}>
          {isNoResults ? "Sin resultados" : "Aún no hay leads"}
        </Title>
        <Text c="dimmed" size="sm">
          {isNoResults
            ? "Ningún lead coincide con los filtros aplicados. Intenta ajustarlos o limpiarlos."
            : "Crea tu primer lead para empezar a gestionar tu pipeline."}
        </Text>
        {isNoResults && onClearFilters && (
          <Button variant="light" onClick={onClearFilters}>
            Limpiar filtros
          </Button>
        )}
      </Stack>
    </Center>
  );
}
