import NavPannel from './Components/NavPannel';
import MobileHeader from './Components/MobileHeader';
import { useResizeObserver } from '@common/hooks';

export const HeaderMain = () => {
  const mobile = useResizeObserver();

  return mobile ? (
    <div className="header__container h-[165px]">
      <MobileHeader />
    </div>
  ) : (
    <div className="header__container h-[165px] flex md:items-center md:flex-row md:justify-between sm:flex-col sm:justify-between w-full mt-[31px]">
      <NavPannel />
    </div>
  );
};
