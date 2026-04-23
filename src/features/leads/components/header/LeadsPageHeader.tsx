"use client";

import { Button, Group, Title } from "@mantine/core";
import { FiPlus } from "react-icons/fi";

type Props = {
  onCreate: () => void;
};

export function LeadsPageHeader({ onCreate }: Props) {
  return (
    <Group justify="space-between" align="center" wrap="wrap">
      <Title order={2}>Leads</Title>
      <Button leftSection={<FiPlus aria-hidden />} onClick={onCreate}>
        Crear
      </Button>
    </Group>
  );
}
