import { useCallback, useState } from "react";
import type { Lead, LeadInput } from "../types";

type FormModalState =
  | { isOpen: false }
  | { isOpen: true; leadId?: string; initialValues?: LeadInput };

type DetailModalState = { isOpen: false } | { isOpen: true; lead: Lead };

type DeleteModalState =
  | { isOpen: false }
  | { isOpen: true; leadId: string; leadName: string };

export function useLeadsPageModals() {
  const [formModal, setFormModal] = useState<FormModalState>({ isOpen: false });
  const [detailModal, setDetailModal] = useState<DetailModalState>({ isOpen: false });
  const [deleteModal, setDeleteModal] = useState<DeleteModalState>({ isOpen: false });

  const openCreate = useCallback(() => {
    setFormModal({ isOpen: true });
  }, []);

  const openEdit = useCallback((lead: Lead) => {
    setFormModal({
      isOpen: true,
      leadId: lead.id,
      initialValues: {
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        source: lead.source,
        productInterest: lead.productInterest,
        budget: lead.budget,
      },
    });
  }, []);

  const openDetail = useCallback((lead: Lead) => {
    setDetailModal({ isOpen: true, lead });
  }, []);

  const openDelete = useCallback((lead: Lead) => {
    setDeleteModal({ isOpen: true, leadId: lead.id, leadName: lead.name });
  }, []);

  const closeFormModal = useCallback(() => setFormModal({ isOpen: false }), []);
  const closeDetailModal = useCallback(() => setDetailModal({ isOpen: false }), []);
  const closeDeleteModal = useCallback(() => setDeleteModal({ isOpen: false }), []);

  return {
    formModal,
    detailModal,
    deleteModal,
    openCreate,
    openEdit,
    openDetail,
    openDelete,
    closeFormModal,
    closeDetailModal,
    closeDeleteModal,
  };
}
