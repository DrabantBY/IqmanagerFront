export const getGeocodeURL = (adress: string) => {
  const formattedAdress = adress.replaceAll(' ', '+');
  return `${process.env.NEXT_PUBLIC_YANDEX_MAP_GEOCODE_BASE_URL}?apikey=${process.env.NEXT_PUBLIC_YANDEX_MAP_API_KEY}&geocode=${formattedAdress}&format=json`;
};
