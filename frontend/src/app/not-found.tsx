import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import { Button } from '@/shared/ui/atoms/Button/Button';

export default function NotFound() {
  return (
    <Box textAlign="center" py={6}>
      <Typography variant="h4" component="h1" gutterBottom>
        Page not found
      </Typography>
      <Typography color="text.secondary" gutterBottom>
        The page you are looking for does not exist.
      </Typography>
      <Button component={Link} href="/" variant="contained" sx={{ mt: 2 }}>
        Back to events
      </Button>
    </Box>
  );
}
