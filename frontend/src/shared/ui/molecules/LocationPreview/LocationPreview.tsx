'use client';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useRef, useState } from 'react';
import { geocodingApi } from '@/shared/api/geocoding.api';
import {
  addOsmTileLayer,
  clearLeafletContainer,
  createLeafletIcon,
  DEFAULT_MAP_CENTER,
} from '@/shared/lib/leaflet';

interface LocationPreviewProps {
  city: string;
  country: string;
}

export function LocationPreview({ city, country }: LocationPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const iconRef = useRef<L.Icon | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    clearLeafletContainer(container);
    iconRef.current = createLeafletIcon(L);

    const map = L.map(container, {
      center: DEFAULT_MAP_CENTER,
      zoom: 4,
      scrollWheelZoom: true,
    });

    addOsmTileLayer(map, L);
    mapRef.current = map;

    return () => {
      markerRef.current?.remove();
      markerRef.current = null;
      map.remove();
      mapRef.current = null;
      clearLeafletContainer(container);
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const icon = iconRef.current;
    if (!map || !icon) return;

    const trimmedCity = city.trim();
    const trimmedCountry = country.trim();

    if (!trimmedCity || !trimmedCountry || trimmedCity.length < 3) {
      markerRef.current?.remove();
      markerRef.current = null;
      setError(null);
      setLoading(false);
      map.setView(DEFAULT_MAP_CENTER, 4);
      return;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await geocodingApi.forward(trimmedCity, trimmedCountry);
        if (cancelled) return;

        markerRef.current?.remove();
        markerRef.current = L.marker([result.latitude, result.longitude], {
          icon,
        }).addTo(map);
        map.setView([result.latitude, result.longitude], 10);
      } catch {
        if (!cancelled) {
          markerRef.current?.remove();
          markerRef.current = null;
          setError('Could not find this city and country on the map.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 600);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [city, country]);

  return (
    <Box>
      <Typography variant="subtitle2" gutterBottom>
        Location preview
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        The map updates from the city and country above. Coordinates are saved when you
        submit the form.
      </Typography>
      {error && (
        <Alert severity="warning" sx={{ mb: 1 }}>
          {error}
        </Alert>
      )}
      {loading && (
        <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
          Looking up location…
        </Typography>
      )}
      <Box
        ref={containerRef}
        role="img"
        aria-label="Map preview of event location"
        sx={{
          height: 280,
          width: '100%',
          borderRadius: 1,
          overflow: 'hidden',
          bgcolor: 'action.hover',
        }}
      />
    </Box>
  );
}
