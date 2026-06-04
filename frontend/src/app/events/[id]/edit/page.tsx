'use client';

import Typography from '@mui/material/Typography';
import { useParams } from 'next/navigation';
import { EventFormWidget } from '@/widgets/EventFormWidget/EventFormWidget';

export default function EditEventPage() {
  const params = useParams();
  const id = params.id as string;

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Edit event
      </Typography>
      <EventFormWidget mode="edit" eventId={id} />
    </>
  );
}
