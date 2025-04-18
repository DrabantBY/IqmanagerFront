// import { useEffect, useState } from 'react';

// // [START maps_react_map_marker_component]
// export const Marker: React.FC<google.maps.MarkerOptions> = (options) => {
//   const [marker, setMarker] = useState<google.maps.Marker>();

//   useEffect(() => {
//     if (!marker) {
//       setMarker(new google.maps.Marker());
//     }

//     // remove marker from map on unmount
//     return () => {
//       if (marker) {
//         marker.setMap(null);
//       }
//     };
//   }, [marker]);

//   useEffect(() => {
//     if (marker) {
//       marker.setOptions(options);
//     }
//   }, [marker, options]);

//   return null;
// };
// // [END maps_react_map_marker_component]
export {};
