import { useEffect, useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import { DEFAULT_USER_ADDRESS } from '../consts/ymaps';
import { toggleModalOn, toggleModalOff } from '../store/Modal/modalSlice';
import { fetchAddressByCoords } from '../utils/fetchAddressByCoords';
import { setUserRegion } from '../store/Geolocation/geolocationSlice';

export const useSelectUserLocation = () => {
  const dispatch = useDispatch();
  const [hasModalBeenShown, setHasModalBeenShown] = useState(false);

  const fallbackToDefaultLocation = useCallback(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('lsLocation', JSON.stringify(DEFAULT_USER_ADDRESS));
    dispatch(setUserRegion({ location: DEFAULT_USER_ADDRESS }));
  }, [dispatch]);

  const handleDefaultAddress = useCallback(
    (isLocationChecked: boolean) => {
      if (isLocationChecked && !hasModalBeenShown) {
        fallbackToDefaultLocation();
      } else {
        if (!hasModalBeenShown) {
          setHasModalBeenShown(true);
          localStorage.setItem('isLocationChecked', 'true');
          dispatch(toggleModalOn('LOCATION_SELECTION'));
        }
      }
    },
    [dispatch, fallbackToDefaultLocation, hasModalBeenShown]
  );

  const handleLocationFetch = useCallback(
    async (isLocationChecked: boolean) => {
      if (typeof window === 'undefined') return;

      if (!navigator.geolocation) {
        handleDefaultAddress(isLocationChecked);
        return;
      }

      try {
        const position = await new Promise<GeolocationPosition>((resolve, reject) =>
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: false,
            timeout: 5000,
          })
        );

        const { latitude, longitude } = position.coords;
        const addressData = await fetchAddressByCoords(latitude, longitude);

        if (addressData) {
          localStorage.setItem('lsLocation', JSON.stringify(addressData));
          localStorage.setItem('isLocationChecked', 'true');
          dispatch(setUserRegion({ location: addressData }));
        } else {
          handleDefaultAddress(isLocationChecked);
        }
      } catch (error) {
        console.error('Geolocation or fetch error:', error);
        handleDefaultAddress(isLocationChecked);
      }
    },
    [dispatch, handleDefaultAddress]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const lsLocation = localStorage?.getItem('lsLocation');
    const locationChecked = localStorage?.getItem('isLocationChecked') === 'true';

    if (lsLocation) {
      try {
        const loc = JSON.parse(lsLocation);
        if (!loc.country || !loc.region || !loc.city) {
          handleLocationFetch(locationChecked);
        } else {
          dispatch(setUserRegion({ location: loc }));
        }
      } catch (error) {
        console.error('Error parsing location from localStorage:', error);
        fallbackToDefaultLocation();
      }
    } else {
      handleLocationFetch(locationChecked);
    }
  }, [dispatch, handleLocationFetch, fallbackToDefaultLocation]);
};




// import { useEffect, useCallback } from 'react';
// import { useDispatch } from 'react-redux';
// import { DEFAULT_USER_ADDRESS } from '../consts/ymaps';
// import { toggleModalOn } from '../store/Modal/modalSlice';
// import { fetchAddressByCoords } from '../utils/fetchAddressByCoords';
// import { askLocation, setUserRegion } from '../store/Geolocation/geolocationSlice';

// export const useSelectUserLocation = () => {
//   const dispatch = useDispatch();

//   const handleDefaultAddress = useCallback((isLocationChecked: boolean) => {
//     if (isLocationChecked) {
//       fallbackToDefaultLocation();
//     } else {
//       localStorage.setItem('isLocationChecked', 'true');
//       dispatch(toggleModalOn('LOCATION_SELECTION'));
//     }
//   }, [dispatch]);

//   const handleLocationFetch = useCallback(async (isLocationChecked: boolean) => {
//     if (typeof window === 'undefined') return;

//     if (!navigator.geolocation) {
//       handleDefaultAddress(isLocationChecked);
//       return;
//     }

//     try {
//       const position = await new Promise<GeolocationPosition>((resolve, reject) =>
//         navigator.geolocation.getCurrentPosition(resolve, reject, {
//           enableHighAccuracy: false,
//           timeout: 5000,
//         })
//       );

//       const { latitude, longitude } = position.coords;
//       const addressData = await fetchAddressByCoords(latitude, longitude);

//       if (addressData) {
//         localStorage.setItem('lsLocation', JSON.stringify(addressData));
//         localStorage.setItem('isLocationChecked', 'true');
//         dispatch(setUserRegion({ location: addressData }));
//       } else {
//         handleDefaultAddress(isLocationChecked);
//       }
//     } catch (error) {
//       console.error('Geolocation or fetch error:', error);
//       handleDefaultAddress(isLocationChecked);
//     }
//   }, [dispatch, handleDefaultAddress]);

//   const fallbackToDefaultLocation = useCallback(() => {
//     if (typeof window === 'undefined') return;
//     localStorage.setItem('lsLocation', JSON.stringify(DEFAULT_USER_ADDRESS));
//     dispatch(setUserRegion({ location: DEFAULT_USER_ADDRESS }));
//   }, [dispatch]);

//   useEffect(() => {
//     if (typeof window === 'undefined') return;

//     const lsLocation = localStorage?.getItem('lsLocation');
//     const LocationChecked = localStorage?.getItem('isLocationChecked');
//     const isLocationChecked = LocationChecked === 'true';

//     if (lsLocation) {
//       try {
//         const loc = JSON.parse(lsLocation);
//         if (!loc.country || !loc.region || !loc.city) {
//           handleLocationFetch(isLocationChecked);
//         }
//       } catch (error) {
//         console.error('Error parsing location from localStorage:', error);
//         fallbackToDefaultLocation();
//       }
//     } else {
//       handleLocationFetch(isLocationChecked);
//     }
//   }, [dispatch, handleLocationFetch, fallbackToDefaultLocation]);
// };



// import { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { toggleModalOn } from '../store/Modal/modalSlice';
// import { AppState } from '../store/store';

// export const useSelectUserLocation = () => {
//   const dispatch = useDispatch();
//   const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
//   useEffect(() => {
//     if(isLoggedIn){
//       const data = localStorage.getItem('lsLocation');
//       try {
//         const loc = JSON.parse(data);
//         if (!loc.country || !loc.region || !loc.city) {
//           dispatch(toggleModalOn('LOCATION_SELECTION'));
//         }
//       } catch (error) {
//         console.log(error);
//       }
//     }
//   }, [dispatch, isLoggedIn]);
// };
