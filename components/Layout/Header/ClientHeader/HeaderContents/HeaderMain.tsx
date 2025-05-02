'use client';

import { useDeviceDetect } from 'hooks/useDeviceDetect';
import NavPannel from './Components/NavPannel';
import MobileHeader from './Components/MobileHeader';


export const HeaderMain = () => {
  const isMobile = useDeviceDetect();


  return (
    <>
      {isMobile ? (
        <div className='header__container h-[165px]'>
          <MobileHeader />
        </div>
      ) : (
        <div className="header__container h-[165px] flex md:items-center md:flex-row md:justify-between sm:flex-col sm:justify-between w-full mt-[31px]">
          <NavPannel />
        </div>
      )}
    </>
  );
};
