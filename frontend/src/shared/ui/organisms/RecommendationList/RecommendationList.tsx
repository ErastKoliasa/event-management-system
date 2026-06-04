'use client';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import type { ScoredEvent } from '@/types/event';
import { EventCard } from '../../molecules/EventCard/EventCard';
import { Loader } from '../../atoms/Loader/Loader';
import { Typography } from '../../atoms/Typography/Typography';

interface RecommendationListProps {
  recommendations?: ScoredEvent[];
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
}

export function RecommendationList({
  recommendations,
  isLoading,
  isError,
  errorMessage,
}: RecommendationListProps) {
  if (isLoading) return <Loader />;
  if (isError) {
    return (
      <Alert severity="error">
        {errorMessage ?? 'Failed to load recommendations'}
      </Alert>
    );
  }
  if (!recommendations?.length) {
    return (
      <Typography color="text.secondary">
        No similar events found yet.
      </Typography>
    );
  }

  return (
    <Grid container spacing={2}>
      {recommendations.map(({ event, score }) => (
        <Grid key={event.id} size={{ xs: 12, sm: 6, md: 4 }} sx={{ display: 'flex' }}>
          <Box sx={{ width: '100%' }}>
            <EventCard event={event} />
            <Typography variant="caption" color="text.secondary">
              Match score: {score}
            </Typography>
          </Box>
        </Grid>
      ))}
    </Grid>
  );
}
