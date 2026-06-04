import type L from 'leaflet';

export const DEFAULT_MAP_CENTER: [number, number] = [51.505, -0.09];

export function createLeafletIcon(Lib: typeof L) {
  return Lib.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl:
      'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });
}

export function clearLeafletContainer(container: HTMLDivElement) {
  const el = container as HTMLDivElement & { _leaflet_id?: number };
  if (el._leaflet_id !== undefined) delete el._leaflet_id;
  container.replaceChildren();
}

export function addOsmTileLayer(map: L.Map, Lib: typeof L) {
  return Lib.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);
}
