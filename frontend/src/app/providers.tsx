'use client';

import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { createQueryClient } from '@/shared/api/query-client';
import { ErrorModalProvider } from '@/shared/providers/error-modal-context';
import { ThemeModeProvider } from '@/shared/theme';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(createQueryClient);

  return (
    <AppRouterCacheProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeModeProvider>
          <ErrorModalProvider>{children}</ErrorModalProvider>
        </ThemeModeProvider>
      </QueryClientProvider>
    </AppRouterCacheProvider>
  );
}
