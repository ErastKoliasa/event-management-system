'use client';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Link from 'next/link';
import type { Event } from '@/types/event';
import { formatEventDate } from '@/shared/utils/format-date';
import { Button } from '../../atoms/Button/Button';
import { Chip } from '../../atoms/Chip/Chip';
import { Typography } from '../../atoms/Typography/Typography';

const titleClampSx = {
  width: '100%',
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  wordBreak: 'break-word',
  minHeight: '3.2em',
} as const;

const descriptionClampSx = {
  display: '-webkit-box',
  WebkitLineClamp: 3,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  flexGrow: 1,
} as const;

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <Card
      sx={{
        width: '100%',
        minWidth: 0,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <CardContent
        sx={{
          width: '100%',
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          pb: 1,
          '&:last-child': { pb: 1 },
        }}
      >
        <Typography
          variant="h6"
          component="h2"
          title={event.title}
          sx={titleClampSx}
        >
          {event.title}
        </Typography>
        <Box sx={{ alignSelf: 'flex-start' }}>
          <Chip label={event.category?.name ?? '—'} color="primary" variant="outlined" />
        </Box>
        <Stack spacing={0.5} sx={{ flexGrow: 1, width: '100%', minWidth: 0 }}>
          <Typography variant="body2" color="text.secondary" noWrap title={formatEventDate(event.date)}>
            {formatEventDate(event.date)}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap title={event.location}>
            {event.location}
          </Typography>
          <Typography variant="body2" sx={descriptionClampSx} title={event.description}>
            {event.description}
          </Typography>
        </Stack>
      </CardContent>
      <CardActions sx={{ mt: 'auto', pt: 0 }}>
        <Button component={Link} href={`/events/${event.id}`} size="small">
          View details
        </Button>
      </CardActions>
    </Card>
  );
}
