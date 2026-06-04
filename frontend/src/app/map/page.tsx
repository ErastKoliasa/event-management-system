'use client';

import dynamic from 'next/dynamic';
import Typography from '@mui/material/Typography';
import { Loader } from '@/shared/ui/atoms/Loader/Loader';

const EventsMapWidget = dynamic(
  () =>
    import('@/widgets/EventsMapWidget/EventsMapWidget').then(
      (m) => m.EventsMapWidget,
    ),
  { ssr: false, loading: () => <Loader /> },
);

export default function MapPage() {
  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Events map
      </Typography>
      <EventsMapWidget />
    </>
  );
}
