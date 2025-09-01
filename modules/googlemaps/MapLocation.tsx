import type { ReactNode } from 'react';

import { memo } from 'react';
import { AdvancedMarker, Map } from '@vis.gl/react-google-maps';

import { apiKeyProvider } from './apiKeyProvider';

type MapLocationProps = {
  children?: ReactNode;
  defaultZoom: number;
  defaultCenter: {
    lat: number;
    lng: number;
  };
  markerPosition: {
    lat: number;
    lng: number;
  };
  className?: string;
  mapId?: string;
};

const GoogleMapLocation = memo(
  ({ children, markerPosition, ...other }: MapLocationProps) => {
    return (
      <Map
        disableDefaultUI
        renderingType="VECTOR"
        mapTypeId="hybrid"
        {...other}
      >
        <AdvancedMarker position={markerPosition}>{children}</AdvancedMarker>
      </Map>
    );
  },
);

export const MapLocation = apiKeyProvider(GoogleMapLocation);
