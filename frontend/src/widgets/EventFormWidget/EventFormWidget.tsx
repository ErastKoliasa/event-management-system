'use client';

import Alert from '@mui/material/Alert';
import { useCreateEventHandler } from '@/features/create-event/ui/CreateEventFeature';
import { useEditEventHandler } from '@/features/edit-event/ui/EditEventFeature';
import { useCategories } from '@/shared/hooks/use-categories';
import { useEvent } from '@/shared/hooks/use-events';
import { EventForm } from '@/shared/ui/organisms/EventForm/EventForm';
import { Loader } from '@/shared/ui/atoms/Loader/Loader';

interface EventFormWidgetProps {
  mode: 'create' | 'edit';
  eventId?: string;
}

export function EventFormWidget({ mode, eventId }: EventFormWidgetProps) {
  const create = useCreateEventHandler();
  const edit = useEditEventHandler(eventId ?? '');
  const {
    data: categories,
    isLoading: categoriesLoading,
    isError: categoriesError,
    error: categoriesErrorDetail,
  } = useCategories();
  const {
    data: event,
    isLoading: eventLoading,
    isError: eventError,
    error: eventErrorDetail,
  } = useEvent(eventId ?? '', { enabled: mode === 'edit' && !!eventId });

  if (categoriesLoading || (mode === 'edit' && eventLoading)) {
    return <Loader />;
  }

  if (mode === 'edit' && eventError) {
    return (
      <Alert severity="error">
        {eventErrorDetail?.message ?? 'Failed to load event'}
      </Alert>
    );
  }

  if (mode === 'edit' && !event) {
    return <Alert severity="warning">Event not found.</Alert>;
  }

  return (
    <EventForm
      categories={categories ?? []}
      categoriesError={
        categoriesError ? categoriesErrorDetail?.message ?? 'Failed to load categories' : null
      }
      defaultValues={mode === 'edit' ? event : undefined}
      onSubmit={mode === 'create' ? create.handleCreate : edit.handleUpdate}
      submitLabel={mode === 'create' ? 'Create event' : 'Save changes'}
      isLoading={mode === 'create' ? create.isLoading : edit.isLoading}
    />
  );
}
