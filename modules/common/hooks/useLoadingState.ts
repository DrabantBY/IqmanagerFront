import { useContext } from 'react';
import { LoadingStateContext } from '@common/providers';

export const useLoadingState = () => {
  return useContext(LoadingStateContext);
};
