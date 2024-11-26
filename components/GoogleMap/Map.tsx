// import { createCustomEqual } from 'fast-equals';
// import {
//   Children,
//   cloneElement,
//   isValidElement,
//   useEffect,
//   useRef,
//   useState,
// } from 'react';

// interface MapProps extends google.maps.MapOptions {
//   style: { [key: string]: string };
//   onClick?: (e: google.maps.MapMouseEvent) => void;
//   onIdle?: (map: google.maps.Map) => void;
// }

// export const Map: React.FC<MapProps> = ({
//   onClick,
//   onIdle,
//   children,
//   style,
//   ...options
// }) => {
//   // [START maps_react_map_component_add_map_hooks]
//   const ref = useRef<HTMLDivElement>(null);
//   const [map, setMap] = useState<google.maps.Map>();
//   // FIX CODE

//   useEffect(() => {
//     // if (ref.current && !map) {
//     //   setMap(new window.google.maps.Map(ref.current, {}));
//     // }
//     if (ref.current && !map) {
//       setMap(new window.google.maps.Map(ref.current, {}));
//     }
//   }, [ref, map]);
//   // [END maps_react_map_component_add_map_hooks]

//   // [START maps_react_map_component_options_hook]
//   // because React does not do deep comparisons, a custom hook is used
//   // see discussion in https://github.com/googlemaps/js-samples/issues/946
//   useDeepCompareEffectForMaps(() => {
//     if (map) {
//       map.setOptions(options);
//     }
//   }, [map, options]);
//   // [END maps_react_map_component_options_hook]

//   // [START maps_react_map_component_event_hooks]
//   useEffect(() => {
//     if (map) {
//       ['click', 'idle'].forEach((eventName) =>
//         google.maps.event.clearListeners(map, eventName),
//       );

//       if (onClick) {
//         map.addListener('click', onClick);
//       }

//       if (onIdle) {
//         map.addListener('idle', () => onIdle(map));
//       }
//     }
//   }, [map, onClick, onIdle]);
//   // [END maps_react_map_component_event_hooks]

//   // [START maps_react_map_component_return]
//   return (
//     <>
//       <div className="min-h-[400px]" ref={ref} style={style} />
//       {Children.map(children, (child) => {
//         if (isValidElement(child)) {
//           // set the map prop on the child component
//           return cloneElement(child, { map });
//         }
//       })}
//     </>
//   );
//   // [END maps_react_map_component_return]
// };

// function useDeepCompareMemoize(value: any) {
//   const ref = useRef();

//   if (!deepCompareEqualsForMaps(value, ref.current)) {
//     ref.current = value;
//   }

//   return ref.current;
// }

// function useDeepCompareEffectForMaps(
//   callback: React.EffectCallback,
//   dependencies: any[],
// ) {
//   useEffect(callback, [...dependencies.map(useDeepCompareMemoize), callback]);
// }

// const isLatLngLiteral = (obj: any): obj is google.maps.LatLngLiteral =>
//   obj != null &&
//   typeof obj === 'object' &&
//   Number.isFinite(obj.lat) &&
//   Number.isFinite(obj.lng);

// const deepCompareEqualsForMaps = createCustomEqual(
//   (deepEqual) => (a: any, b: any) => {
//     if (
//       isLatLngLiteral(a) ||
//       a instanceof google.maps.LatLng ||
//       isLatLngLiteral(b) ||
//       b instanceof google.maps.LatLng
//     ) {
//       return new google.maps.LatLng(a).equals(new google.maps.LatLng(b));
//     }
//     // TODO extend to other types
//     // use fast-equals for other objects
//     return deepEqual(a, b);
//   },
// );
export {};
