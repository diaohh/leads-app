"use client";

import { useState } from "react";
import {
  Button,
  Group,
  MultiSelect,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";
import { FiSearch, FiX } from "react-icons/fi";
import { useDebouncedCallback } from "@/lib/hooks/use-debounced-callback";
import { SOURCE_OPTIONS } from "../../constants";
import { useFiltersStore } from "../../store/filters-store";
import { hasActiveLeadFilters } from "../../utils";
import type { LeadSource } from "../../types";

const SEARCH_DEBOUNCE_MS = 300;

export function LeadsFiltersToolbar() {
  const search = useFiltersStore((state) => state.search);
  const sources = useFiltersStore((state) => state.sources);
  const dateFrom = useFiltersStore((state) => state.dateFrom);
  const dateTo = useFiltersStore((state) => state.dateTo);
  const setSearch = useFiltersStore((state) => state.setSearch);
  const setSources = useFiltersStore((state) => state.setSources);
  const setDateRange = useFiltersStore((state) => state.setDateRange);
  const reset = useFiltersStore((state) => state.reset);

  const [searchValue, setSearchValue] = useState(search);
  const pushDebouncedSearch = useDebouncedCallback(
    (next: string) => setSearch(next),
    SEARCH_DEBOUNCE_MS,
  );

  const filtersActive = hasActiveLeadFilters({
    search,
    sources,
    dateFrom,
    dateTo,
  });

  const handleSearchChange = (next: string) => {
    setSearchValue(next);
    pushDebouncedSearch(next);
  };

  const handleClearFilters = () => {
    setSearchValue("");
    reset();
  };

  return (
    <Group justify="space-between" align="flex-end" gap="md" wrap="wrap">
      <Group align="flex-end" gap="md" wrap="wrap">
        <MultiSelect
          label="Fuente"
          placeholder={sources.length === 0 ? "Todas" : undefined}
          data={SOURCE_OPTIONS}
          value={sources}
          onChange={(values) => setSources(values as LeadSource[])}
          clearable
          w={240}
        />

        <Stack gap={4}>
          <Text size="sm" fw={500}>
            Fecha de creación
          </Text>
          <Group gap="xs" align="center" wrap="nowrap">
            <DatePickerInput
              aria-label="Fecha inicial"
              placeholder="Desde"
              value={dateFrom}
              onChange={(value) => setDateRange(value, dateTo)}
              maxDate={dateTo ?? undefined}
              valueFormat="DD/MM/YYYY"
              clearable
              w={150}
            />
            <Text c="dimmed">—</Text>
            <DatePickerInput
              aria-label="Fecha final"
              placeholder="Hasta"
              value={dateTo}
              onChange={(value) => setDateRange(dateFrom, value)}
              minDate={dateFrom ?? undefined}
              valueFormat="DD/MM/YYYY"
              clearable
              w={150}
            />
          </Group>
        </Stack>

        <Button
          variant="light"
          color="red"
          leftSection={<FiX aria-hidden />}
          onClick={handleClearFilters}
          disabled={!filtersActive && searchValue === ""}
        >
          Limpiar
        </Button>
      </Group>

      <TextInput
        label="Buscar"
        placeholder="Nombre o email"
        leftSection={<FiSearch aria-hidden />}
        value={searchValue}
        onChange={(event) => handleSearchChange(event.currentTarget.value)}
        w={260}
      />
    </Group>
  );
}
