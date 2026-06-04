'use client';

import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { Button } from '../../atoms/Button/Button';
import { Modal } from '../../atoms/Modal/Modal';
import { Typography } from '../../atoms/Typography/Typography';

interface DeleteDialogProps {
  open: boolean;
  title: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading?: boolean;
  entityLabel?: 'event' | 'category';
}

export function DeleteDialog({
  open,
  title,
  onConfirm,
  onCancel,
  loading,
  entityLabel = 'event',
}: DeleteDialogProps) {
  return (
    <Modal open={open} onClose={onCancel} aria-labelledby="delete-dialog-title">
      <DialogTitle id="delete-dialog-title">Delete {entityLabel}</DialogTitle>
      <DialogContent>
        <Typography>
          Are you sure you want to delete &quot;{title}&quot;? This action cannot be undone.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button color="error" variant="contained" onClick={onConfirm} disabled={loading}>
          Delete
        </Button>
      </DialogActions>
    </Modal>
  );
}
