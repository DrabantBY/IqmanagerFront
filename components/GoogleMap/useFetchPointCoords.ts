import { useTranslation } from 'next-i18next';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addNotification } from '../../store/Notifications/notificationsSlice';
import { getGeocodeURL } from '../../utils/getGeocodeURL';
import { useAppDispatch } from '../../store/store';

// GEOCODER TYPES
export interface AddressComponent {
  long_name: string;
  short_name: string;
  types: string[];
}

export interface Location {
  lat: number;
  lng: number;
}

export interface Northeast {
  lat: number;
  lng: number;
}

export interface Southwest {
  lat: number;
  lng: number;
}

export interface Viewport {
  northeast: Northeast;
  southwest: Southwest;
}

export interface Geometry {
  location: Location;
  location_type: string;
  viewport: Viewport;
}

export interface PlusCode {
  compound_code: string;
  global_code: string;
}

export interface Result {
  address_components: AddressComponent[];
  formatted_address: string;
  geometry: Geometry;
  place_id: string;
  plus_code: PlusCode;
  types: string[];
}

export interface GeocoderData {
  results: Result[];
  status: string;
}

export const useFetchPointCoords = (
  placeName: string,
  mode: 'POINT' | 'ROUTE',
) => {
  const [originCoords, setOriginCoords] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const { t } = useTranslation('common');
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const dispatch = useAppDispatch();
  useEffect(() => {
    const fetchGeodata = async () => {
      try {
        setLoading(true);
        const res = await fetch(getGeocodeURL(placeName));
        const data = await res.json();

        if (res.ok) {
          setError(false);
          const coords = data.response.GeoObjectCollection.featureMember.map(
            (res) => {
              return {
                lat: res.GeoObject.Point.pos.split(' ')[1],
                lng: res.GeoObject.Point.pos.split(' ')[0],
              };
            },
          )[0];
          setOriginCoords(coords);
        } else {
          setError(true);
        }

        setLoading(true);
      } catch (error) {
        dispatch(
          addNotification({
            message: t('map-fail-load'),
            styles: 'ERROR',
          }),
        );
      }
    };
    if (mode !== 'POINT' || !placeName) {
      return;
    }
    fetchGeodata().catch((e) => {
      console.log(e);
    });
  }, [dispatch, mode, placeName, t]);
  return [originCoords, isLoading, error] as const;
};
