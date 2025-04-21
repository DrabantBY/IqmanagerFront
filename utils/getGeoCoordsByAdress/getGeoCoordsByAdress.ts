import { getGeocodeURL } from '../getGeocodeURL';

export const getGeoCoordsByAdress = async (adress: string) => {
  try {
    const res = await fetch(getGeocodeURL(adress));
    const data = await res.json();
    if (res.ok) {
      const coords = data.response.GeoObjectCollection.featureMember.map(
        (res) => {
          return {
            lat: res.GeoObject.Point.pos.split(' ')[1],
            lng: res.GeoObject.Point.pos.split(' ')[0],
          };
        },
      )[0];
      console.log(coords);
      return coords;
    } else {
      throw new Error('Fail fetch coords');
    }
  } catch (error) {
    console.log(error);
  }
};
