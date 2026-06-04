'use client';

import dynamic from 'next/dynamic';
import { Loader } from '../../atoms/Loader/Loader';

export const LocationPreview = dynamic(
  () => import('./LocationPreview').then((m) => m.LocationPreview),
  { ssr: false, loading: () => <Loader /> },
);
