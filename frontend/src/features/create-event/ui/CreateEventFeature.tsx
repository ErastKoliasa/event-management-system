'use client';

import { useRouter } from 'next/navigation';
import { useCreateEvent } from '@/shared/hooks/use-events';
import { useErrorModal } from '@/shared/providers/error-modal-context';
import type { EventSchemaValues } from '@/shared/validation/event.schema';
import { dateInputToIso } from '@/shared/utils/format-date';
import { getErrorMessage } from '@/shared/utils/get-error-message';

export function useCreateEventHandler() {
  const router = useRouter();
  const mutation = useCreateEvent();
  const { showError } = useErrorModal();

  const handleCreate = async (data: EventSchemaValues) => {
    try {
      const event = await mutation.mutateAsync({
        ...data,
        date: dateInputToIso(data.date),
      });
      router.push(`/events/${event.id}`);
    } catch (err) {
      showError(getErrorMessage(err));
    }
  };

  return {
    handleCreate,
    isLoading: mutation.isPending,
  };
}
