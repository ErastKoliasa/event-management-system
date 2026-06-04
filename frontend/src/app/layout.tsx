import type { Metadata } from 'next';
import './globals.css';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { Header } from '@/shared/ui/organisms/Header/Header';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'Event Management System',
  description: 'Create, view, update and delete events',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Providers>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Header />
          <Box id="main-content" component="main" py={4} tabIndex={-1}>
            <Container maxWidth="lg">{children}</Container>
          </Box>
        </Providers>
      </body>
    </html>
  );
}
