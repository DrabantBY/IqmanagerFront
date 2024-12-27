import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleModalOn } from '../store/Modal/modalSlice';
import { AppState } from '../store/store';

export const useSelectUserLocation = () => {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  useEffect(() => {
    if(isLoggedIn){
      const data = localStorage.getItem('lsLocation');
      try {
        const loc = JSON.parse(data);
        if (!loc.country || !loc.region || !loc.city) {
          dispatch(toggleModalOn('LOCATION_SELECTION'));
        }
      } catch (error) {
        console.log(error);
      }
    }
  }, [dispatch, isLoggedIn]);
};
