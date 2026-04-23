"use client";

import { List, ThemeIcon } from "@mantine/core";
import { FiCheck } from "react-icons/fi";

type Props = {
  items: string[];
};

export function RecommendationsList({ items }: Props) {
  return (
    <List
      spacing="xs"
      size="sm"
      center
      icon={
        <ThemeIcon color="teal" size={20} radius="xl" variant="light">
          <FiCheck size={12} aria-hidden />
        </ThemeIcon>
      }
    >
      {items.map((item, idx) => (
        <List.Item key={idx}>{item}</List.Item>
      ))}
    </List>
  );
}
