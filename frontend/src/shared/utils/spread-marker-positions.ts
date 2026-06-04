/** Small offset so markers at the same city coordinates remain visible separately. */
export function spreadMarkerPosition(
  lat: number,
  lng: number,
  index: number,
  count: number,
): [number, number] {
  if (count <= 1) return [lat, lng];

  const radius = Math.max(0.012, 0.008 + count * 0.004);
  const angle = (2 * Math.PI * index) / count;
  return [lat + radius * Math.cos(angle), lng + radius * Math.sin(angle)];
}

export function eventLocationKey(city: string, country: string): string {
  return `${city.trim().toLowerCase()}|${country.trim().toLowerCase()}`;
}
