"use client";

import { ActionIcon, Badge, Menu, Table } from "@mantine/core";
import { BsThreeDots } from "react-icons/bs";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { SOURCE_LABELS } from "../../constants";
import { formatDateTime, formatMoney, emptyFallback } from "@/lib/format";
import type { Lead } from "../../types";

type Props = {
  lead: Lead;
  onSelect: (lead: Lead) => void;
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
};

export function LeadsTableRow({ lead, onSelect, onEdit, onDelete }: Props) {
  return (
    <Table.Tr
      onClick={() => onSelect(lead)}
      style={{ cursor: "pointer" }}
    >
      <Table.Td>{lead.name}</Table.Td>
      <Table.Td>{lead.email}</Table.Td>
      <Table.Td>{emptyFallback(lead.phone)}</Table.Td>
      <Table.Td>
        <Badge variant="light" color="blue" radius="sm">
          {SOURCE_LABELS[lead.source]}
        </Badge>
      </Table.Td>
      <Table.Td>{emptyFallback(lead.productInterest)}</Table.Td>
      <Table.Td>{formatMoney(lead.budget)}</Table.Td>
      <Table.Td>{formatDateTime(lead.createdAt)}</Table.Td>
      <Table.Td
        onClick={(event) => event.stopPropagation()}
        style={{ width: 56 }}
      >
        <Menu position="bottom-end" shadow="md" withinPortal>
          <Menu.Target>
            <ActionIcon
              variant="subtle"
              color="gray"
              aria-label="Acciones del lead"
              onClick={(event) => event.stopPropagation()}
            >
              <BsThreeDots />
            </ActionIcon>
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Item
              leftSection={<FiEdit2 aria-hidden />}
              onClick={() => onEdit(lead)}
            >
              Editar
            </Menu.Item>
            <Menu.Item
              color="red"
              leftSection={<FiTrash2 aria-hidden />}
              onClick={() => onDelete(lead)}
            >
              Eliminar
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Table.Td>
    </Table.Tr>
  );
}
