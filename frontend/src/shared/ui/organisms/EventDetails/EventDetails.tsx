'use client';

import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import type { Event } from '@/types/event';
import { EventInfo } from '../../molecules/EventInfo/EventInfo';
import { Loader } from '../../atoms/Loader/Loader';

interface EventDetailsProps {
  event?: Event;
  isLoading: boolean;
  isError: boolean;
  error?: Error | null;
  actions?: React.ReactNode;
}

export function EventDetails({
  event,
  isLoading,
  isError,
  error,
  actions,
}: EventDetailsProps) {
  if (isLoading) return <Loader />;
  if (isError) {
    return <Alert severity="error">{error?.message ?? 'Failed to load event'}</Alert>;
  }
  if (!event) return <Alert severity="warning">Event not found</Alert>;

  return (
    <Stack spacing={3}>
      <EventInfo event={event} />
      {actions}
    </Stack>
  );
}
