"use client";

import { SimpleGrid, Stack } from "@mantine/core";
import { useLeadsStatsQuery } from "../queries/use-leads-stats-query";
import { StatsDashboardHeader } from "./StatsDashboardHeader";
import { TotalLeadsCard } from "./cards/TotalLeadsCard";
import { AverageBudgetCard } from "./cards/AverageBudgetCard";
import { SourceBreakdown } from "./SourceBreakdown";
import { SourceSegmentedBar } from "./SourceSegmentedBar";
import { RecentLeadsCard } from "./RecentLeadsCard";
import { StatsLoading } from "./states/StatsLoading";
import { StatsError } from "./states/StatsError";

export function StatsDashboard() {
  const query = useLeadsStatsQuery();

  return (
    <Stack gap="lg">
      <StatsDashboardHeader />

      {query.isError ? (
        <StatsError
          message={(query.error as Error | null)?.message}
          onRetry={() => query.refetch()}
        />
      ) : query.isLoading || !query.data ? (
        <StatsLoading />
      ) : (
        <Stack gap="lg">
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg">
            <TotalLeadsCard total={query.data.total} />
            <AverageBudgetCard
              averageBudget={query.data.averageBudget}
              budgetedCount={query.data.budgetedCount}
            />
          </SimpleGrid>

          <SourceBreakdown bySource={query.data.bySource} />

          <SourceSegmentedBar
            bySource={query.data.bySource}
            total={query.data.total}
          />

          <RecentLeadsCard leads={query.data.recent7d} />
        </Stack>
      )}
    </Stack>
  );
}
