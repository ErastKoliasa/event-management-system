'use client';

import { useEvents } from '@/shared/hooks/use-events';
import { EventsMap } from '@/shared/ui/organisms/EventsMap/EventsMap';
import { Loader } from '@/shared/ui/atoms/Loader/Loader';
import { EVENTS_MAP_FETCH_LIMIT } from '@/types/event';
import Alert from '@mui/material/Alert';

export function EventsMapWidget() {
  const { data, isLoading, isError, error } = useEvents({
    page: 1,
    limit: EVENTS_MAP_FETCH_LIMIT,
  });

  if (isLoading) return <Loader />;
  if (isError) {
    return (
      <Alert severity="error">
        {error?.message ?? 'Failed to load events for map'}
      </Alert>
    );
  }

  return <EventsMap events={data?.items ?? []} />;
}
