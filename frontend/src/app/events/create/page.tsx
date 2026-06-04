import Typography from '@mui/material/Typography';
import { EventFormWidget } from '@/widgets/EventFormWidget/EventFormWidget';

export default function CreateEventPage() {
  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        Create event
      </Typography>
      <EventFormWidget mode="create" />
    </>
  );
}
