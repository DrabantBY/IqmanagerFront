import { useContext } from 'react';
import { LoadingStartContext } from '@common/providers';

export const useLoadingStart = () => {
  return useContext(LoadingStartContext);
};
