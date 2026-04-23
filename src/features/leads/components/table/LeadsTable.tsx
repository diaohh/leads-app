"use client";

import { Center, Loader, ScrollArea, Table } from "@mantine/core";
import { LeadsTableRow } from "./LeadsTableRow";
import { LeadsEmptyState } from "./LeadsEmptyState";
import { LeadsErrorState } from "./LeadsErrorState";
import type { Lead, LeadsPage } from "../../types";

type Props = {
  data: LeadsPage | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  hasActiveFilters: boolean;
  onRefetch: () => void;
  onClearFilters: () => void;
  onSelectLead: (lead: Lead) => void;
  onEditLead: (lead: Lead) => void;
  onDeleteLead: (lead: Lead) => void;
};

export function LeadsTable({
  data,
  isLoading,
  isError,
  error,
  hasActiveFilters,
  onRefetch,
  onClearFilters,
  onSelectLead,
  onEditLead,
  onDeleteLead,
}: Props) {
  if (isError) {
    return <LeadsErrorState message={error?.message} onRetry={onRefetch} />;
  }

  if (isLoading && !data) {
    return (
      <Center py="xl">
        <Loader size="md" />
      </Center>
    );
  }

  const items = data?.items ?? [];

  if (items.length === 0) {
    return (
      <LeadsEmptyState
        variant={hasActiveFilters ? "no-results" : "no-data"}
        onClearFilters={hasActiveFilters ? onClearFilters : undefined}
      />
    );
  }

  return (
    <ScrollArea>
      <Table
        highlightOnHover
        verticalSpacing="sm"
        horizontalSpacing="md"
        miw={960}
        stickyHeader
      >
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Nombre</Table.Th>
            <Table.Th>Email</Table.Th>
            <Table.Th>Teléfono</Table.Th>
            <Table.Th>Fuente</Table.Th>
            <Table.Th>Producto de interés</Table.Th>
            <Table.Th>Presupuesto</Table.Th>
            <Table.Th>Fecha de creación</Table.Th>
            <Table.Th aria-label="Acciones" />
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {items.map((lead) => (
            <LeadsTableRow
              key={lead.id}
              lead={lead}
              onSelect={onSelectLead}
              onEdit={onEditLead}
              onDelete={onDeleteLead}
            />
          ))}
        </Table.Tbody>
      </Table>
    </ScrollArea>
  );
}
