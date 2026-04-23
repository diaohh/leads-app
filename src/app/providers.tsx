"use client";

import { useState, type ReactNode } from "react";
import { MantineProvider } from "@mantine/core";
import { DatesProvider } from "@mantine/dates";
import { Notifications } from "@mantine/notifications";
import { QueryClientProvider } from "@tanstack/react-query";
import { createQueryClient } from "@/lib/query-client";
import { mantineTheme } from "@/lib/mantine-theme";
import { AppShellLayout } from "@/components/layout/AppShellLayout";

type Props = {
  children: ReactNode;
};

export function Providers({ children }: Props) {
  const [queryClient] = useState(() => createQueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <MantineProvider theme={mantineTheme} defaultColorScheme="light">
        <DatesProvider settings={{ locale: "es" }}>
          <Notifications position="top-right" />
          <AppShellLayout>{children}</AppShellLayout>
        </DatesProvider>
      </MantineProvider>
    </QueryClientProvider>
  );
}
