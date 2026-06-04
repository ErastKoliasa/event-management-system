'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import type { Event } from '@/types/event';
import { Button } from '../../atoms/Button/Button';
import { MapInner } from './MapInner';

interface EventsMapProps {
  events: Event[];
}

export function EventsMap({ events }: EventsMapProps) {
  const mappable = events.filter(
    (e) => e.latitude !== 0 || e.longitude !== 0,
  );

  if (!mappable.length) {
    return (
      <Box textAlign="center" py={4}>
        <Typography variant="body1" color="text.secondary" gutterBottom>
          No events with coordinates yet. Add city and country when creating events.
        </Typography>
        <Button component={Link} href="/events/create" variant="contained" sx={{ mt: 2 }}>
          Create event
        </Button>
      </Box>
    );
  }

  return <MapInner events={mappable} />;
}
