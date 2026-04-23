"use client";

import { Card, Divider, Stack } from "@mantine/core";
import { useLeadsPageModals } from "../hooks/use-leads-page-modals";
import { useLeadsQuery } from "../queries/use-leads-query";
import { useFiltersStore } from "../store/filters-store";
import { hasActiveLeadFilters } from "../utils";
import { LeadsPageHeader } from "./header/LeadsPageHeader";
import { LeadsFiltersToolbar } from "./filters/LeadsFiltersToolbar";
import { LeadsTable } from "./table/LeadsTable";
import { LeadsPagination } from "./table/LeadsPagination";
import { LeadFormModal } from "./modals/LeadFormModal";
import { LeadDetailModal } from "./modals/LeadDetailModal";
import { LeadDeleteConfirmModal } from "./modals/LeadDeleteConfirmModal";

export function LeadsPage() {
  const query = useLeadsQuery();

  const search = useFiltersStore((state) => state.search);
  const sources = useFiltersStore((state) => state.sources);
  const dateFrom = useFiltersStore((state) => state.dateFrom);
  const dateTo = useFiltersStore((state) => state.dateTo);
  const setPage = useFiltersStore((state) => state.setPage);
  const resetFilters = useFiltersStore((state) => state.reset);

  const filtersActive = hasActiveLeadFilters({
    search,
    sources,
    dateFrom,
    dateTo,
  });

  const modals = useLeadsPageModals();
  const formModal = modals.formModal;
  const detailModal = modals.detailModal;
  const deleteModal = modals.deleteModal;

  return (
    <Stack gap="lg">
      <LeadsPageHeader onCreate={modals.openCreate} />

      <Card withBorder radius="md" padding="lg">
        <Stack gap="md">
          <LeadsFiltersToolbar />
          <Divider />
          <LeadsTable
            data={query.data}
            isLoading={query.isLoading}
            isError={query.isError}
            error={query.error as Error | null}
            hasActiveFilters={filtersActive}
            onRefetch={() => query.refetch()}
            onClearFilters={resetFilters}
            onSelectLead={modals.openDetail}
            onEditLead={modals.openEdit}
            onDeleteLead={modals.openDelete}
          />
          {query.data && query.data.total > 0 && (
            <LeadsPagination
              page={query.data.page}
              pageSize={query.data.pageSize}
              total={query.data.total}
              onChange={setPage}
            />
          )}
        </Stack>
      </Card>

      <LeadFormModal
        key={formModal.isOpen && formModal.leadId ? formModal.leadId : "create"}
        isOpen={formModal.isOpen}
        onClose={modals.closeFormModal}
        leadId={formModal.isOpen ? formModal.leadId : undefined}
        initialValues={formModal.isOpen ? formModal.initialValues : undefined}
      />

      <LeadDetailModal
        isOpen={detailModal.isOpen}
        onClose={modals.closeDetailModal}
        lead={detailModal.isOpen ? detailModal.lead : null}
      />

      <LeadDeleteConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={modals.closeDeleteModal}
        leadId={deleteModal.isOpen ? deleteModal.leadId : null}
        leadName={deleteModal.isOpen ? deleteModal.leadName : null}
      />
    </Stack>
  );
}
