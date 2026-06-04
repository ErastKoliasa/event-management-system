'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDeleteEvent } from '@/shared/hooks/use-events';
import { useErrorModal } from '@/shared/providers/error-modal-context';
import { DeleteDialog } from '@/shared/ui/molecules/DeleteDialog/DeleteDialog';
import { getErrorMessage } from '@/shared/utils/get-error-message';

export function useDeleteEventFeature(id: string, title: string) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const mutation = useDeleteEvent();
  const { showError } = useErrorModal();

  const confirmDelete = async () => {
    try {
      await mutation.mutateAsync(id);
      setOpen(false);
      router.push('/');
    } catch (err) {
      showError(getErrorMessage(err));
    }
  };

  return {
    openDeleteDialog: () => setOpen(true),
    deleteDialog: (
      <DeleteDialog
        open={open}
        title={title}
        onConfirm={confirmDelete}
        onCancel={() => setOpen(false)}
        loading={mutation.isPending}
      />
    ),
    isDeleting: mutation.isPending,
  };
}
