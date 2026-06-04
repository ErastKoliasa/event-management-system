'use client';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import Link from 'next/link';
import type { Event } from '@/types/event';
import { EventCard } from '../../molecules/EventCard/EventCard';
import { Loader } from '../../atoms/Loader/Loader';
import { Button } from '../../atoms/Button/Button';
import { Typography } from '../../atoms/Typography/Typography';

interface EventListProps {
  events?: Event[];
  isLoading: boolean;
  isError: boolean;
  error?: Error | null;
  emptyMessage?: string;
  showCreateLink?: boolean;
}

export function EventList({
  events,
  isLoading,
  isError,
  error,
  emptyMessage = 'No events found. Create your first event!',
  showCreateLink = false,
}: EventListProps) {
  if (isLoading) return <Loader />;
  if (isError) {
    return <Alert severity="error">{error?.message ?? 'Failed to load events'}</Alert>;
  }
  if (!events?.length) {
    return (
      <Box textAlign="center" py={4}>
        <Typography variant="body1" color="text.secondary" gutterBottom>
          {emptyMessage}
        </Typography>
        {showCreateLink && (
          <Button component={Link} href="/events/create" variant="contained" sx={{ mt: 2 }}>
            Create event
          </Button>
        )}
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {events.map((event) => (
        <Grid key={event.id} size={{ xs: 12, sm: 6, md: 4 }} sx={{ display: 'flex' }}>
          <EventCard event={event} />
        </Grid>
      ))}
    </Grid>
  );
}
