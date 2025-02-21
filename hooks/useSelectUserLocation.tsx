import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DEFAULT_USER_ADDRESS } from '../consts/ymaps';
import { fetchAddressByCoords } from '../utils/fetchAddressByCoords';
import { setUserRegion } from '../store/Geolocation/geolocationSlice';
import { AppState } from '../store/store';

export const useSelectUserLocation = () => {
  const dispatch = useDispatch();
  const country = useSelector((state: AppState) => state.header.data?.country);
  const region = useSelector((state: AppState) => state.header.data?.region);
  const city = useSelector((state: AppState) => state.header.data?.city);

  const fallbackToDefaultLocation = useCallback(() => {
    if (typeof window === 'undefined') return;

    let defaultAddress;
    if(country && region && city){
      defaultAddress = {country, region, city} 
    } else {
      defaultAddress = DEFAULT_USER_ADDRESS;
    }

    localStorage.setItem('lsLocation', JSON.stringify(defaultAddress));
    dispatch(setUserRegion({ location: defaultAddress }));
  }, [dispatch]);

  const handleLocationFetch = useCallback(
    async () => {
      if (typeof window === 'undefined') return;

      if (!navigator.geolocation) {
        fallbackToDefaultLocation();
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
          dispatch(setUserRegion({ location: addressData }));
        } else {
          fallbackToDefaultLocation();
        }
      } catch (error) {
        console.error('Geolocation or fetch error:', error);
        fallbackToDefaultLocation();
      }
    },
    [dispatch, fallbackToDefaultLocation]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const lsLocation = localStorage?.getItem('lsLocation');

    if (lsLocation) {
      try {
        const loc = JSON.parse(lsLocation);
        if (!loc.country || !loc.region || !loc.city) {
          handleLocationFetch();
        } else {
          dispatch(setUserRegion({ location: loc }));
        }
      } catch (error) {
        console.error('Error parsing location from localStorage:', error);
        fallbackToDefaultLocation();
      }
    } else {
      handleLocationFetch();
    }
  }, [dispatch, handleLocationFetch, fallbackToDefaultLocation]);
};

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
