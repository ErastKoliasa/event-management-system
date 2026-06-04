'use client';

import Box from '@mui/material/Box';
import { useEffect, useMemo, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Event } from '@/types/event';
import {
  addOsmTileLayer,
  clearLeafletContainer,
  createLeafletIcon,
  DEFAULT_MAP_CENTER,
} from '@/shared/lib/leaflet';
import { formatEventDate } from '@/shared/utils/format-date';
import {
  eventLocationKey,
  spreadMarkerPosition,
} from '@/shared/utils/spread-marker-positions';

function buildPopupHtml(event: Event): string {
  const date = formatEventDate(event.date);
  return `
    <div>
      <strong>${escapeHtml(event.title)}</strong><br />
      ${escapeHtml(date)}<br />
      ${escapeHtml(event.location)}<br />
      <a href="/events/${event.id}">View details</a>
    </div>
  `;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildMarkerPositions(events: Event[]): Map<string, [number, number]> {
  const groups = new Map<string, Event[]>();

  for (const event of events) {
    const key = eventLocationKey(event.city, event.country);
    const group = groups.get(key) ?? [];
    group.push(event);
    groups.set(key, group);
  }

  const positions = new Map<string, [number, number]>();

  for (const group of groups.values()) {
    const centerLat =
      group.reduce((sum, event) => sum + event.latitude, 0) / group.length;
    const centerLng =
      group.reduce((sum, event) => sum + event.longitude, 0) / group.length;

    group.forEach((event, index) => {
      positions.set(
        event.id,
        spreadMarkerPosition(centerLat, centerLng, index, group.length),
      );
    });
  }

  return positions;
}

interface MapInnerProps {
  events: Event[];
}

export function MapInner({ events }: MapInnerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const iconRef = useRef<L.Icon | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const markerPositions = useMemo(() => buildMarkerPositions(events), [events]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    clearLeafletContainer(container);
    iconRef.current = createLeafletIcon(L);

    const map = L.map(container, {
      center: DEFAULT_MAP_CENTER,
      zoom: 5,
      scrollWheelZoom: true,
    });

    addOsmTileLayer(map, L);
    mapRef.current = map;

    return () => {
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
      clearLeafletContainer(container);
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const icon = iconRef.current;
    if (!map || !icon) return;

    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    const boundsPoints: [number, number][] = [];

    events.forEach((event) => {
      const position =
        markerPositions.get(event.id) ?? [event.latitude, event.longitude];
      const marker = L.marker(position, { icon })
        .addTo(map)
        .bindPopup(buildPopupHtml(event));
      markersRef.current.push(marker);
      boundsPoints.push(position);
    });

    if (boundsPoints.length > 0) {
      const bounds = L.latLngBounds(boundsPoints);
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
    }
  }, [events, markerPositions]);

  return (
    <Box
      ref={containerRef}
      sx={{
        height: 500,
        width: '100%',
        borderRadius: 1,
        overflow: 'hidden',
        bgcolor: 'action.hover',
      }}
      aria-label="Events map"
    />
  );
}
