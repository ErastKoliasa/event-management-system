import {
  BadRequestException,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import * as https from 'node:https';
import { URL } from 'node:url';

export interface GeocodeResult {
  latitude: number;
  longitude: number;
  displayName: string;
  city?: string;
  country?: string;
}

@Injectable()
export class GeocodingService {
  private readonly baseUrl = 'https://nominatim.openstreetmap.org';
  private readonly userAgent =
    process.env.GEOCODING_USER_AGENT ?? 'EventManagementSystem/1.0';

  async forwardGeocode(city: string, country: string): Promise<GeocodeResult> {
    const trimmedCity = city?.trim();
    const trimmedCountry = country?.trim();

    if (!trimmedCity || !trimmedCountry) {
      throw new BadRequestException('City and country are required.');
    }

    if (trimmedCity.length < 2) {
      throw new BadRequestException('City name is too short.');
    }

    const query = [trimmedCity, trimmedCountry].join(', ');
    const url = new URL(`${this.baseUrl}/search`);
    url.searchParams.set('q', query);
    url.searchParams.set('format', 'json');
    url.searchParams.set('limit', '1');

    const data = await this.fetchJson<Array<Record<string, string>>>(url);
    if (!data.length) {
      throw new BadRequestException(
        `Could not find coordinates for "${query}". Try a different city or country.`,
      );
    }

    const hit = data[0];
    const latitude = parseFloat(hit.lat);
    const longitude = parseFloat(hit.lon);

    if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
      throw new BadRequestException(
        `Could not find coordinates for "${query}". Try a different city or country.`,
      );
    }

    return {
      latitude,
      longitude,
      displayName: hit.display_name,
      city: trimmedCity,
      country: trimmedCountry,
    };
  }

  async reverseGeocode(lat: number, lng: number): Promise<GeocodeResult> {
    if (Number.isNaN(lat) || Number.isNaN(lng)) {
      throw new BadRequestException('Valid latitude and longitude are required.');
    }

    const url = new URL(`${this.baseUrl}/reverse`);
    url.searchParams.set('lat', String(lat));
    url.searchParams.set('lon', String(lng));
    url.searchParams.set('format', 'json');

    const data = await this.fetchJson<{
      lat: string;
      lon: string;
      display_name: string;
      address?: Record<string, string>;
    }>(url);

    const address = data.address ?? {};
    const city =
      address.city ??
      address.town ??
      address.village ??
      address.municipality ??
      '';
    const country = address.country ?? '';

    return {
      latitude: parseFloat(data.lat),
      longitude: parseFloat(data.lon),
      displayName: data.display_name,
      city: city || undefined,
      country: country || undefined,
    };
  }

  /** Allows Nominatim on Windows dev machines with TLS inspection / cert issues. */
  private useInsecureTls(): boolean {
    if (process.env.GEOCODING_INSECURE_TLS === 'false') return false;
    if (process.env.GEOCODING_INSECURE_TLS === 'true') return true;
    return process.env.NODE_ENV !== 'production';
  }

  private fetchJson<T>(url: URL): Promise<T> {
    return new Promise((resolve, reject) => {
      const request = https.get(
        url,
        {
          headers: { 'User-Agent': this.userAgent },
          ...(this.useInsecureTls() && { rejectUnauthorized: false }),
        },
        (response) => {
          let body = '';

          response.on('data', (chunk) => {
            body += chunk;
          });

          response.on('end', () => {
            if (!response.statusCode || response.statusCode >= 400) {
              reject(
                new ServiceUnavailableException(
                  'Geocoding service is temporarily unavailable.',
                ),
              );
              return;
            }

            try {
              resolve(JSON.parse(body) as T);
            } catch {
              reject(
                new ServiceUnavailableException(
                  'Geocoding service is temporarily unavailable.',
                ),
              );
            }
          });
        },
      );

      request.on('error', () => {
        reject(
          new ServiceUnavailableException(
            'Geocoding service is temporarily unavailable.',
          ),
        );
      });
    });
  }
}
