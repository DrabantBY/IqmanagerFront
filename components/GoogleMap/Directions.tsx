// import { useTranslation } from 'next-i18next';
// import { FC, memo, useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { addNotification } from '../../store/Notifications/notificationsSlice';
// import { setSelectedEventAddress } from '../../store/SelectedEvent/selectedEventSlice';
// import { AppState } from '../../store/store';

// type DirectionsType = google.maps.DirectionsRendererOptions & {
//   data: string[];
// };

// const Directions: FC<DirectionsType> = (options) => {
//   const { t } = useTranslation('common');
//   const [directionsService, _] = useState(
//     () => new google.maps.DirectionsService(),
//   );
//   const [directionsRenderer, __] = useState(
//     () => new google.maps.DirectionsRenderer(),
//   );
//   const dispatch = useDispatch();
//   const selectedRoute = useSelector(
//     (state: AppState) => state.selectedEvent.address,
//   );
//   useEffect(() => {
//     if (options.data.length <= 0) {
//       return;
//     }
//     if (directionsService && directionsRenderer) {
//       directionsService
//         .route({
//           travelMode: google.maps.TravelMode.DRIVING,
//           origin: options.data[0],
//           destination: options.data[options.data.length - 1],
//           waypoints:
//             options.data.length > 2
//               ? options.data.map((i) => {
//                   return {
//                     location: i,
//                   };
//                 })
//               : null,
//         })
//         .then((res) => {
//           directionsRenderer.setDirections(res);
//         })
//         .catch((e) => {
//           dispatch(
//             addNotification({
//               styles: 'ERROR',
//               message: t('map-fail-add-waypoint'),
//             }),
//           );
//           if (selectedRoute.length < 1) {
//             return;
//           }
//           const newRoute = [...selectedRoute];
//           newRoute.pop();
//           dispatch(setSelectedEventAddress(newRoute));
//         });
//     }
//   });

//   useEffect(() => {
//     if (directionsRenderer) {
//       directionsRenderer.setOptions({ ...options });
//     }
//   }, [directionsRenderer, options]);

//   return null;
// };

// export default memo(Directions);
export {};
