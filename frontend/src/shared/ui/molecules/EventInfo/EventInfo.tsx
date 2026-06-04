'use client';

import Stack from '@mui/material/Stack';
import type { Event } from '@/types/event';
import { formatEventDate } from '@/shared/utils/format-date';
import { Chip } from '../../atoms/Chip/Chip';
import { Typography } from '../../atoms/Typography/Typography';

interface EventInfoProps {
  event: Event;
}

export function EventInfo({ event }: EventInfoProps) {
  return (
    <Stack spacing={2}>
      <Typography variant="h4" component="h1">
        {event.title}
      </Typography>
      <Chip label={event.category?.name ?? '—'} color="primary" />
      <Typography variant="subtitle1" color="text.secondary">
        {formatEventDate(event.date)}
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        {event.location}
      </Typography>
      <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
        {event.description}
      </Typography>
    </Stack>
  );
}
