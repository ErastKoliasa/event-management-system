import type { PaletteOptions } from '@mui/material/styles';

const brand = {
  primary: {
    main: '#1565c0',
    light: '#5e92f3',
    dark: '#003c8f',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#7b1fa2',
    light: '#ae52d4',
    dark: '#4a0072',
    contrastText: '#ffffff',
  },
  error: {
    main: '#d32f2f',
  },
};

export const lightPalette: PaletteOptions = {
  mode: 'light',
  ...brand,
  background: {
    default: '#f5f7fa',
    paper: '#ffffff',
  },
};

export const darkPalette: PaletteOptions = {
  mode: 'dark',
  ...brand,
  background: {
    default: '#121212',
    paper: '#1e1e1e',
  },
};
