import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { toggleModalOn } from '../store/Modal/modalSlice';

export const useSelectUserLocation = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const data = localStorage.getItem('lsLocation');
    try {
      const loc = JSON.parse(data);
      if (!loc.country || !loc.region || !loc.city) {
        dispatch(toggleModalOn('LOCATION_SELECTION'));
      }
    } catch (error) {
      console.log(error);
    }
  }, [dispatch]);
};
