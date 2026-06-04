'use client';

import MuiChip, { ChipProps } from '@mui/material/Chip';

export function Chip(props: ChipProps) {
  return <MuiChip size="small" {...props} />;
}
