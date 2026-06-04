'use client';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useThemeMode } from '@/shared/theme';
import { Button } from '../../atoms/Button/Button';
import { Typography } from '../../atoms/Typography/Typography';

const navLinks = [
  { href: '/', label: 'Events' },
  { href: '/categories', label: 'Categories' },
  { href: '/map', label: 'Map' },
  { href: '/events/create', label: 'Create event', variant: 'outlined' as const },
];

function ThemeToggleButton({ onClick }: { onClick?: () => void }) {
  const { mode, toggleMode } = useThemeMode();
  const label = mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode';

  return (
    <IconButton color="inherit" onClick={() => { toggleMode(); onClick?.(); }} aria-label={label}>
      {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
    </IconButton>
  );
}

export function Header() {
  const theme = useTheme();
  const pathname = usePathname();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const closeDrawer = () => setDrawerOpen(false);

  const drawer = (
    <Box sx={{ width: 260 }} role="presentation">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Menu
        </Typography>
        <ThemeToggleButton onClick={closeDrawer} />
      </Toolbar>
      <Divider />
      <List>
        {navLinks.map((link) => (
          <ListItem key={link.href} disablePadding>
            <ListItemButton
              component={Link}
              href={link.href}
              selected={pathname === link.href}
              onClick={closeDrawer}
            >
              <ListItemText primary={link.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="static" elevation={0}>
        <Toolbar sx={{ gap: 1 }}>
          {isMobile && (
            <IconButton
              color="inherit"
              edge="start"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="main-navigation-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          )}

          <Link href="/" style={{ textDecoration: 'none', color: 'inherit', flexGrow: 1 }}>
            <Typography variant="h6" sx={{ color: 'inherit' }}>
              Event Management
            </Typography>
          </Link>

          {!isMobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
              {navLinks.map((link) =>
                link.variant === 'outlined' ? (
                  <Button
                    key={link.href}
                    variant="outlined"
                    color="inherit"
                    component={Link}
                    href={link.href}
                  >
                    {link.label}
                  </Button>
                ) : (
                  <Button key={link.href} color="inherit" component={Link} href={link.href}>
                    {link.label}
                  </Button>
                ),
              )}
              <ThemeToggleButton />
            </Box>
          )}

          {isMobile && <ThemeToggleButton />}
        </Toolbar>
      </AppBar>

      <Drawer
        id="main-navigation-drawer"
        anchor="left"
        open={drawerOpen}
        onClose={closeDrawer}
      >
        {drawer}
      </Drawer>
    </>
  );
}
