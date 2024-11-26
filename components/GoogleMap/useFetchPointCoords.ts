import { useTranslation } from "next-i18next";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addNotification } from "../../store/Notifications/notificationsSlice";

export const useFetchPointCoords = (
  placeName: string,
  mode: "POINT" | "ROUTE",
  key: string,
  exactPointCoords?: {
    lat: number;
    lng: number;
  }
) => {
  const [originCoords, setOriginCoords] = useState<{
    lat: number;
    lng: number;
  }>(null);
  const { t } = useTranslation("common");
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchGeodata = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `https://maps.googleapis.com/maps/api/geocode/json?address=${placeName}&key=${key}`
        );
        const data: GeocoderData = (await res.json()) as GeocoderData;
        if (res.ok) {
          setError(false);
          const coords = data.results.map((res) => {
            return {
              lat: res.geometry.location.lat,
              lng: res.geometry.location.lng,
            };
          })[0];
          setOriginCoords(coords);
        } else {
          setError(true);
        }

        setLoading(true);
      } catch (error) {
        dispatch(
          addNotification({
            message: t("map-fail-load"),
            styles: "ERROR",
          })
        );
      }
    };
    if (mode !== "POINT" || !placeName) {
      return;
    }
    fetchGeodata().catch((e) => {
      console.log(e);
    });
  }, [dispatch, key, mode, placeName, t]);
  return [originCoords, isLoading, error] as const;
};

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
