'use client';

import Stack from '@mui/material/Stack';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useDeleteEventFeature } from '@/features/delete-event/ui/DeleteEventFeature';
import { useEvent } from '@/shared/hooks/use-events';
import { Button } from '@/shared/ui/atoms/Button/Button';
import { Typography } from '@/shared/ui/atoms/Typography/Typography';
import { EventDetails } from '@/shared/ui/organisms/EventDetails/EventDetails';
import { RecommendationsWidget } from '@/widgets/RecommendationsWidget/RecommendationsWidget';

export function EventDetailsWidget() {
  const params = useParams();
  const id = params.id as string;
  const { data: event, isLoading, isError, error } = useEvent(id);
  const deleteFeature = useDeleteEventFeature(id, event?.title ?? '');

  const actions = event ? (
    <Stack direction="row" spacing={2} flexWrap="wrap">
      <Button component={Link} href={`/events/${id}/edit`} variant="contained">
        Edit
      </Button>
      <Button color="error" variant="outlined" onClick={deleteFeature.openDeleteDialog}>
        Delete
      </Button>
      {deleteFeature.deleteDialog}
    </Stack>
  ) : null;

  return (
    <Stack spacing={4}>
      <EventDetails
        event={event}
        isLoading={isLoading}
        isError={isError}
        error={error}
        actions={actions}
      />
      {event && (
        <Stack spacing={2}>
          <Typography variant="h5">Similar events</Typography>
          <RecommendationsWidget eventId={id} />
        </Stack>
      )}
    </Stack>
  );
}
