'use client';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import { Button } from '@/shared/ui/atoms/Button/Button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Box py={4}>
      <Alert severity="error" sx={{ mb: 2 }}>
        {error.message || 'Something went wrong'}
      </Alert>
      <Button variant="contained" onClick={reset}>
        Try again
      </Button>
    </Box>
  );
}
