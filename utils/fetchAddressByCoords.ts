export async function fetchAddressByCoords(latitude: number, longitude: number) {
  const coordsStr = `${longitude},${latitude}`;
  const url = `${process.env.NEXT_PUBLIC_YANDEX_MAP_GEOCODE_BASE_URL}?apikey=${process.env.NEXT_PUBLIC_YANDEX_MAP_API_KEY}&format=json&geocode=${coordsStr}`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Failed to fetch geodata');
  }

  const data = await res.json();
  const featureMember = data?.response?.GeoObjectCollection?.featureMember?.[0];
  if (!featureMember) return null;

  const addressDetails =
    featureMember.GeoObject?.metaDataProperty?.GeocoderMetaData?.AddressDetails;

  const country = addressDetails?.Country?.CountryName || '';
  const region = addressDetails?.Country?.AdministrativeArea?.AdministrativeAreaName || '';
  const city =
    addressDetails?.Country?.AdministrativeArea?.SubAdministrativeArea?.Locality?.LocalityName ||
    addressDetails?.Country?.AdministrativeArea?.Locality?.LocalityName ||
    '';

  return { city, region, country };
}