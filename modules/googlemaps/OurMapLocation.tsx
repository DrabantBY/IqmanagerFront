import type { RenderingType } from '@vis.gl/react-google-maps';

import { memo } from 'react';

import { AdvancedMarker, APIProvider, Map } from '@vis.gl/react-google-maps';

import LogoIcon from 'public/assets/svg/logo.svg';

import {
  MAP_ZOOM,
  MAP_CENTER,
  MAP_ID,
  MAP_API_KEY,
  MAP_TYPE_ID,
  MAP_RENDERING_TYPE,
} from '@googlemaps/consts';

import styles from './styles.module.scss';

type GoogleMapsProps = {
  apiKey?: string;
  mapId?: string;
  zoom?: number;
  mapTypeId?: string;
  renderingType?: RenderingType;
  center?: {
    lat: number;
    lng: number;
  };
};

export const OurMapLocation = memo(
  ({
    apiKey = MAP_API_KEY,
    center = MAP_CENTER,
    zoom = MAP_ZOOM,
    mapId = MAP_ID,
    mapTypeId = MAP_TYPE_ID,
    renderingType = MAP_RENDERING_TYPE,
  }: GoogleMapsProps) => {
    return (
      <APIProvider apiKey={apiKey} language="ru" region="RU">
        <Map
          className={styles.googleMap}
          defaultCenter={center}
          defaultZoom={zoom}
          mapId={mapId}
          mapTypeId={mapTypeId}
          renderingType={renderingType}
          disableDefaultUI
        >
          <AdvancedMarker title="Мы тут" position={center}>
            <LogoIcon width={56} height={48} />
          </AdvancedMarker>
        </Map>
      </APIProvider>
    );
  },
);
