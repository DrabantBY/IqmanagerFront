import clsx from "clsx";
import { useState } from "react";
import SwipeableViews from "react-swipeable-views";
import {autoPlay} from 'react-swipeable-views-utils';
import { useGetBannersQuery } from "../../../../../store/api/imagesApi";
import ErrorContainer from "../../../../UI/Errors/ErrorContainer";
import { ArrowRight } from "../../../../UI/Icons";
import { LoaderMain } from "../../../../UI/Loaders/LoaderMain";
import st from './BannersSection.module.scss';
import { CLIENT_SERVER_BASE } from "../../../../../consts/url";
import { toggleModalOn } from "../../../../../store/Modal/modalSlice";
import { useDispatch } from "react-redux";
import { useDeviceDetect } from "../../../../../hooks/useDeviceDetect";
import { useAvatarDrawerActions } from "../../../../Layout/AvatarDropdown/model/slice/avatarDrawerSlice";

export const BannersSection = () => {
  const { data: banners, isLoading, error } = useGetBannersQuery();
  const [currentBanner, setCurrentBanner] = useState(0);
  const [animationName, setAnimationName] = useState<'slideFromRight' | 'slideFromLeft'>('slideFromRight');
  const dispatch = useDispatch();
  const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const AutoPlaySwipeableViews = autoPlay(SwipeableViews);


  if (isLoading) {
    return <LoaderMain/>;
  }

  if (error) {
    return <ErrorContainer title="Произошла ошибка при загрузке баннеров"/>
  }

  const handleChangeIndex = (index: number, indexLatest: number) => {
    if (index < indexLatest) {
      setAnimationName("slideFromLeft");
    } else {
      setAnimationName("slideFromRight");
    }
    setCurrentBanner(index);
  };

  const handleBannerLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, linkAddress: string) => {
    if (linkAddress.includes('/request')) {
      e.preventDefault();
      if (isMobile) {
        setDrawerChildren('REQUEST');
        setIsDrawerOpen(true);
      } else {
        dispatch(toggleModalOn('REQUEST'));
      }
    }
  };

  return (
    <section>
      <div className="banners__container animate-fadein">
        {banners && banners.length > 0 && (
          <div className="relative flex flex-col items-center">
            <AutoPlaySwipeableViews
              axis="x"
              index={currentBanner}
              onChangeIndex={handleChangeIndex}
              animateTransitions={true}
              className={"w-full h-full md:rounded-iqL sm:rounded-iqM"}
              enableMouseEvents
              hysteresis={0.4}
              interval={5000}
              // springConfig={{
              //   duration: '0.5s',
              //   easeFunction: 'ease-out',
              //   delay: '0s',
              // }}
              slideStyle={{
                animationName: animationName,
                animationDuration: '0.6s',
                animationTimingFunction: 'ease-out',
              }}
            >
              {banners.map((banner, index) => (
              <div
                key={`carousel-photo-${index}`}
                className="relative select-none md:rounded-iqL sm:rounded-iqM overflow-hidden sm:w-full lg:h-[50vh] md:h-[50vh] sm:h-[35vh] min-h-[229px] flex items-center justify-center"
                style={{
                  backgroundImage: `url(${CLIENT_SERVER_BASE}/api/downloadImage?key=${banner.bannerBackgroundImage})`,
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: 'cover',
                }}
              >
                <h2
                  className="bigTitle sm:left-5 md:left-10 sm:top-5 md:top-5 absolute"
                  style={{ 
                    whiteSpace: 'pre-wrap',
                    lineHeight: '1', 
                }}
                >
                  {banner.title}
                </h2>
                {banner.linkPresence && banner.linkAddress && (
                  <div className="absolute md:bottom-5 sm:bottom-9 sm:left-5 md:left-10 bg-opacity-70 bg-black text-white p-4 rounded">
                    <a
                      href={banner.linkAddress}
                      className="subtitle text-iqBg font-bold"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleBannerLinkClick(e, banner.linkAddress)}
                    >
                      {banner.linkInscription}
                    </a>
                  </div>
                )}
              </div>
              ))}
            </AutoPlaySwipeableViews>

            {/* DOTS UNDER THE MAIN PHOTO */}
            {banners.length > 1 && (
              <div className="flex absolute sm:bottom-0 w-full h-10 items-center justify-center gap-x-2 max-w-[260px] sm:max-w-xs overflow-hidden">
                {banners.map((i, index) => (
                  <div
                  onClick={() => handleChangeIndex(index, index - 1)}
                    key={`carousel-indicator-btn-${index}`}
                    className={clsx(
                      {
                        'bg-iqDarkGradientColor': index === currentBanner,
                        'bg-slate-300': index !== currentBanner,
                      },
                      'flex p-1 my-2 md:my-4  h-3 w-3 mx-3 rounded-full cursor-pointer transition-colors duration-300',
                    )}
                  ></div>
                ))}
              </div>
            )}
          </div>
        )}
        {banners.length === 0 && (
        <div className="flex md:gap-6 sm:gap-4 mt-20 animate-fadein">
          <div
            className={clsx(
              st.bgImageDoubleGradient,
              'title lg:w-4/12 md:w-2/6 sm:w-2/4 bg-iqGradient xl:rounded-iqXL md:rounded-iqL sm:rounded-iqM flex items-center xl:py-[121px] lg:py-[102px] lg:px-6 md:py-[66px] md:px-[18px] sm:py-[45px] sm:px-2',
            )}
          >
            <h2 className="xl:w-[162px] md:w-[135px] sm:w-[81px] text-white">
              Соберите праздник cами
            </h2>
          </div>
          <div
            className={clsx(
              st.bgImageGradient,
              'lg:w-8/12 md:w-4/6 sm:w-2/4 xl:rounded-iqXL md:rounded-iqL sm:rounded-iqM 2xl:px-6 2xl:py-[150px] xl:px-[130px] xl:py-[109px] lg:px-[115px] lg:py-[105px] md:px-[34px] md:py-[68px] sm:px-[7px] sm:py-[35px] items-center justify-center xl:gap-y-[35px] md:gap-y-[18px] sm:gap-y-3 gap-x-1 content-center flex text-center flex-wrap',
            )}
          >
            <h2 className="title text-white xl:text-4xl md:text-[30px] sm:text-lg">
              Выберите услугу
            </h2>
            <ArrowRight
              width={40}
              height={40}
              className="shrink-0 xl:w-[40px] xl:h-[40px] md:w-[30px] md:h-[30px] sm:w-[20px] sm:h-[20px]"
            />
            <h2 className="title text-white xl:text-4xl md:text-[30px] sm:text-lg">
              Закажите
            </h2>
            <ArrowRight
              width={40}
              height={40}
              className="shrink-0 xl:w-[40px] xl:h-[40px] md:w-[30px] md:h-[30px] sm:w-[20px] sm:h-[20px]"
            />
            <h2 className="title text-white xl:text-4xl md:text-[30px] sm:text-lg">
              Оплатите картой
            </h2>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}