'use client';

import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import Stack from '@mui/material/Stack';
import { Button } from '../../atoms/Button/Button';
import { Modal } from '../../atoms/Modal/Modal';
import { Typography } from '../../atoms/Typography/Typography';

interface ErrorModalProps {
  open: boolean;
  message: string;
  onClose: () => void;
}

export function ErrorModal({ open, message, onClose }: ErrorModalProps) {
  return (
    <Modal open={open} onClose={onClose} aria-labelledby="error-modal-title">
      <DialogTitle id="error-modal-title">
        <Stack direction="row" spacing={1} alignItems="center">
          <ErrorOutlineIcon color="error" />
          <span>Something went wrong</span>
        </Stack>
      </DialogTitle>
      <DialogContent>
        <Typography>{message}</Typography>
      </DialogContent>
      <DialogActions>
        <Button variant="contained" onClick={onClose}>
          OK
        </Button>
      </DialogActions>
    </Modal>
  );
}
