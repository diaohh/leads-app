"use client";

import { Group, Pagination, Text } from "@mantine/core";

type Props = {
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
};

export function LeadsPagination({ page, pageSize, total, onChange }: Props) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(total, page * pageSize);

  return (
    <Group justify="space-between" align="center" wrap="wrap">
      <Text size="sm" c="dimmed">
        {total === 0
          ? "Sin registros"
          : `Mostrando ${start}–${end} de ${total}`}
      </Text>
      <Pagination
        value={page}
        onChange={onChange}
        total={totalPages}
        size="sm"
      />
    </Group>
  );
}
