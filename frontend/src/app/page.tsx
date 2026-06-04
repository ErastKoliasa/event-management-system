import Typography from '@mui/material/Typography';
import { EventsTableWidget } from '@/widgets/EventsTableWidget/EventsTableWidget';

export default function HomePage() {
  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Events
      </Typography>
      <EventsTableWidget />
    </>
  );
}
