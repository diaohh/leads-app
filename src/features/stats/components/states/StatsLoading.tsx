"use client";

import { Center, Loader } from "@mantine/core";

export function StatsLoading() {
  return (
    <Center py="xl">
      <Loader size="md" />
    </Center>
  );
}
