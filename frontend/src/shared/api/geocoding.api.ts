import { apiClient } from './axios';

export interface GeocodeResult {
  latitude: number;
  longitude: number;
  displayName: string;
  city?: string;
  country?: string;
}

export const geocodingApi = {
  reverse: (lat: number, lng: number) =>
    apiClient
      .get<GeocodeResult>('/geocoding/reverse', { params: { lat, lng } })
      .then((r) => r.data),

  forward: (city: string, country: string) =>
    apiClient
      .get<GeocodeResult>('/geocoding/forward', {
        params: { city, country },
      })
      .then((r) => r.data),
};
