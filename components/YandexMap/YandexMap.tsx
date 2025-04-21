import { Map, Placemark } from '@pbe/react-yandex-maps';
import { useTranslation } from 'next-i18next';
import { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setRouteDistance } from '../../store/Geolocation/geolocationSlice';
import { addNotification } from '../../store/Notifications/notificationsSlice';
import { setSelectedEventAddress } from '../../store/SelectedEvent/selectedEventSlice';
import { AppState } from '../../store/store';
import { useFetchPointCoords } from '../GoogleMap/useFetchPointCoords';
import { Routes } from './Routes';

interface YandexMapProps {
  defaultCoords: { latitude: number; longitude: number; timestamp: number };
  origin?: string;
  addresses?: string[];
  mode: 'POINT' | 'ROUTE';
  className?: string;
}

export const YandexMap = ({
  addresses,
  defaultCoords,
  origin,
  mode,
}: YandexMapProps) => {
  const [ymaps, setYmaps] = useState(null);
  const { t } = useTranslation('common');

  const map = useRef(null);

  const dispatch = useDispatch();
  const selectedRoute = useSelector(
    (state: AppState) => state.selectedEvent.address,
  );

  const [originCoords] = useFetchPointCoords(origin, mode);

  const mapState = {
    center: [defaultCoords?.latitude, defaultCoords?.longitude],
    zoom: mode === 'POINT' ? 10 : 8,
  };

  const addRoute = (ymaps, addresses: string[]) => {
    if (ymaps) {
      const multiRoute = new ymaps.multiRouter.MultiRoute(
        {
          referencePoints: [...addresses],
          params: {
            routingMode: 'auto',
            results: 3,
          },
        },
        {
          boundsAutoApply: true,
          mapStateAutoApply: true,
          routeStrokeColor: '#7A58FB',
        },
      );

      try {
        map.current.geoObjects.removeAll();
        map.current.geoObjects.add(multiRoute);
        multiRoute.model.events.add('requestsuccess', () => {
          const distance = multiRoute
            .getActiveRoute()
            .properties.get('distance');
          const distance_km = distance.value / 1000;
          dispatch(setRouteDistance(distance_km));
        });
      } catch (e) {
        dispatch(
          addNotification({
            styles: 'ERROR',
            message: t('map-fail-add-waypoint'),
          }),
        );
        if (selectedRoute.length < 1) {
          return;
        }
        const newRoute = [...selectedRoute];
        newRoute.pop();
        dispatch(setSelectedEventAddress(newRoute));
      }
    }
  };

  return (
    <>
      <Map
        state={mapState}
        modules={[
          'multiRouter.MultiRoute',
          'geoObject.addon.balloon',
          'geoObject.addon.hint',
        ]}
        onLoad={(ymaps) => setYmaps(ymaps)}
        instanceRef={map}
        width="100%"
        height="400px"
      >
        {mode === 'POINT' && (
          <Placemark
            geometry={[originCoords?.lat, originCoords?.lng]}
            properties={{
              hintContent: 'адрес',
              balloonContent: `${origin}`,
            }}
            options={{
              preset: 'islands#blueIcon',
              iconColor: '#7A58FB',
              balloonAutoPan: true,
            }}
            mapStateAutoApply
          />
        )}
        {mode === 'ROUTE' && (
          <Routes
            ymaps={ymaps}
            mode={mode}
            addresses={addresses}
            addRoute={addRoute}
          />
        )}
      </Map>
    </>
  );
};
