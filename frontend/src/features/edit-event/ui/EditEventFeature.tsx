'use client';

import { useRouter } from 'next/navigation';
import { useUpdateEvent } from '@/shared/hooks/use-events';
import { useErrorModal } from '@/shared/providers/error-modal-context';
import type { EventSchemaValues } from '@/shared/validation/event.schema';
import { dateInputToIso } from '@/shared/utils/format-date';
import { getErrorMessage } from '@/shared/utils/get-error-message';

export function useEditEventHandler(id: string) {
  const router = useRouter();
  const mutation = useUpdateEvent();
  const { showError } = useErrorModal();

  const handleUpdate = async (data: EventSchemaValues) => {
    try {
      await mutation.mutateAsync({
        id,
        data: { ...data, date: dateInputToIso(data.date) },
      });
      router.push(`/events/${id}`);
    } catch (err) {
      showError(getErrorMessage(err));
    }
  };

  return {
    handleUpdate,
    isLoading: mutation.isPending,
  };
}
