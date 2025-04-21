import { CLIENT_SERVER_BASE } from '../consts/url';
import { DEFAULT_USER_ADDRESS } from '../consts/ymaps';

export async function fetchAddressByCoords(
  latitude: number,
  longitude: number,
) {
  const coordsStr = `${longitude},${latitude}`;
  const url = `${process.env.NEXT_PUBLIC_YANDEX_MAP_GEOCODE_BASE_URL}?apikey=${process.env.NEXT_PUBLIC_YANDEX_MAP_API_KEY}&format=json&geocode=${coordsStr}`;

  try {
    const res = await fetchWithTimeout(url, 5000);

    if (!res.ok) {
      const errorText = await res.text();
      console.error('Error response from Yandex API:', errorText);
      throw new Error(`Failed to fetch geodata: ${res.status}`);
    }

    const data = await res.json();
    const featureMember =
      data?.response?.GeoObjectCollection?.featureMember?.[0];
    if (!featureMember) {
      console.warn('No featureMember found in Yandex API response');
      return null;
    }

    const addressDetails =
      featureMember.GeoObject?.metaDataProperty?.GeocoderMetaData
        ?.AddressDetails;

    const country = addressDetails?.Country?.CountryName ?? '';
    const region =
      addressDetails?.Country?.AdministrativeArea?.AdministrativeAreaName ?? '';
    const city =
      addressDetails?.Country?.AdministrativeArea?.SubAdministrativeArea
        ?.Locality?.LocalityName ??
      addressDetails?.Country?.AdministrativeArea?.Locality?.LocalityName ??
      '';

    if (!city) {
      console.warn('City not found in Yandex API response');
      return null;
    }

    const location = await fetchFromDatabase(normalizeCityName(city));
    if (
      !location ||
      !location?.country ||
      !location?.region ||
      !location?.city
    ) {
      console.warn('Location not found in database for city:', city);
      return null;
    }

    return location;
  } catch (error) {
    console.error('Error fetching geodata:', error.message);
    return null;
  }
}

async function fetchWithTimeout(
  url: string,
  timeout = 5000,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    return response;
  } catch (error) {
    clearTimeout(timer);
    if (error.name === 'AbortError') {
      throw new Error(
        'Request timeout: Unable to fetch geodata within the specified time',
      );
    }
    throw error;
  }
}

async function fetchFromDatabase(city: string) {
  try {
    const res = await fetch(
      `${CLIENT_SERVER_BASE}/api/geolocation?c=${encodeURIComponent(city)}`,
      {
        credentials: 'include',
      },
    );
    if (res.ok) {
      const result = await res.json();
      return result;
    } else {
      console.error(`Error fetching location from database: ${res.status}`);
      return null;
    }
  } catch (error) {
    console.error('Error fetching location from database:', error);
    return null;
  }
}

function normalizeCityName(city: string): string {
  if (!city) return '';
  return city
    .replace(/^(город|посёлок|деревня)\s+/i, '')
    .replace(/\s*\(.*?\)/g, '')
    .trim();
}
