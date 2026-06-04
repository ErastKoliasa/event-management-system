'use client';

import Dialog, { DialogProps } from '@mui/material/Dialog';

export type ModalProps = DialogProps;

export function Modal(props: ModalProps) {
  return <Dialog {...props} />;
}
