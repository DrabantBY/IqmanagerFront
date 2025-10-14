import { useContext } from 'react';
import { ScreenSizeContext } from '@common/providers';

export const useScreenSize = () => {
  return useContext(ScreenSizeContext);
};
