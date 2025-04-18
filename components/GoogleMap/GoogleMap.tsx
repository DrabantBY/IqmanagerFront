// // https://github.com/googlemaps/js-samples/blob/933c4b043d4fbabcedf916b9046037e652c06b9c/samples/react-map/src/index.tsx#L143-L149
// import { Wrapper, WrapperProps } from '@googlemaps/react-wrapper';
// import { Marker } from './Marker';
// import { Map } from './Map';
// import { useFetchPointCoords } from './useFetchPointCoords';
// import Directions from './Directions';
// import React, { memo } from 'react';

// const key = process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY;

// interface Props {
//   exactPointCoords?: {
//     lat: number;
//     lng: number;
//   };
//   origin?: string;
//   addresses?: string[];
//   mode: 'POINT' | 'ROUTE';
// }

// const GoogleMap = React.memo(function GoogleMap({
//   addresses,
//   origin,
//   mode,
//   exactPointCoords,
// }: Props) {
//   // const [originCoords, originLoading, originError] = useFetchPointCoords(
//   //   origin,
//   //   mode,
//   //   key,
//   //   exactPointCoords,
//   // );
// // @-ts-ignore
//   return (
//     <Wrapper apiKey={key}
//     >
//       <Map
//         mapTypeControl={false}
//         streetViewControl={false}
//         center={originCoords ? originCoords : exactPointCoords}
//         maxZoom={16}
//         zoom={mode === 'POINT' ? 14 : 12}
//         style={{ flexGrow: '1', height: '100%' }}
//       >
//         {mode === 'POINT' && (
//           <Marker position={origin ? originCoords : exactPointCoords} />
//         )}
//         {mode === 'ROUTE' && <Directions data={addresses} />}
//       </Map>
//     </Wrapper>
//   );
// });

// export default memo(GoogleMap);
export {};
