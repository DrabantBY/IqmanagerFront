import { memo } from 'react';

import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

import styles from './styles.module.scss';

import {
  LOAD_CONFIG,
  MAP_TYPE,
  MAP_ZOOM,
  MAP_CENTER,
} from '@googlemaps/consts';

type GoogleMapsProps = {
  loaderConfig?: {
    googleMapsApiKey: string;
    language: string;
    region: string;
  };
  center?: {
    lat: number;
    lng: number;
  };
  zoom?: number;
  mapTypeId?: string;
};

export const GoogleMaps = memo(
  ({
    loaderConfig = LOAD_CONFIG,
    center = MAP_CENTER,
    zoom = MAP_ZOOM,
    mapTypeId = MAP_TYPE,
  }: GoogleMapsProps) => {
    const { isLoaded } = useJsApiLoader(loaderConfig);

    if (!isLoaded) {
      return null;
    }

    return (
      <GoogleMap
        mapContainerClassName={styles.googleMap}
        mapTypeId={mapTypeId}
        center={center}
        zoom={zoom}
      >
        <Marker position={center} title="Мы тут" />
      </GoogleMap>
    );
  },
);
