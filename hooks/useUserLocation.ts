import { useState, useEffect } from 'react';
import { DEFAULT_USER_ADDRESS } from '../consts/ymaps';

export interface LocationType {
  country: string;
  region: string;
  city: string;
}

const EMPTY_LOCATION: LocationType = {
  country: '',
  region: '',
  city: '',
};

export const useUserLocation = () => {
  const [location, setLocation] = useState<LocationType>(EMPTY_LOCATION);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const ls = localStorage.getItem('lsLocation');
      if (ls) {
        const parsed = JSON.parse(ls);
        if (parsed.country && parsed.region && parsed.city) {
          setLocation(parsed);
          return;
        }
      }
      setLocation(DEFAULT_USER_ADDRESS);

    } catch (e) {
      console.error('Error reading user location from localStorage', e);
      setLocation(DEFAULT_USER_ADDRESS);
    }
  }, []);

  return location;
};
