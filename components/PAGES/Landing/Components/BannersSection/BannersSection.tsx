'use client';

import clsx from 'clsx';
import { useEffect, useState, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { useGetBannersQuery } from '../../../../../store/api/imagesApi';
import ErrorContainer from '../../../../UI/Errors/ErrorContainer';
import { ArrowRight } from '../../../../UI/Icons';
import { LoaderMain } from '../../../../UI/Loaders/LoaderMain';
import { CLIENT_SERVER_BASE } from '../../../../../consts/url';
import { toggleModalOn } from '../../../../../store/Modal/modalSlice';
import { useDispatch } from 'react-redux';
import { useDeviceDetect } from '../../../../../hooks/useDeviceDetect';
import { useAvatarDrawerActions } from '../../../../Layout/AvatarDropdown/model/slice/avatarDrawerSlice';

export const BannersSection = () => {
  const { data: banners, isLoading, error } = useGetBannersQuery();
  const dispatch = useDispatch();
  const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();
  const [currentBanner, setCurrentBanner] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', () =>
      setCurrentBanner(emblaApi.selectedScrollSnap()),
    );
  }, [emblaApi]);

  const handleBannerLinkClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, linkAddress: string) => {
      if (linkAddress.includes('/request')) {
        e.preventDefault();
        if (isMobile) {
          setDrawerChildren('REQUEST');
          setIsDrawerOpen(true);
        } else {
          dispatch(toggleModalOn('REQUEST'));
        }
      }
    },
    [dispatch, isMobile, setDrawerChildren, setIsDrawerOpen],
  );

  if (isLoading) return <LoaderMain />;
  if (error)
    return <ErrorContainer title="Произошла ошибка при загрузке баннеров" />;

  return (
    <section>
      <div className="banners__container animate-fadein">
        {banners?.length > 0 ? (
          <div className="relative flex flex-col items-center">
            <div
              className="overflow-hidden w-full h-full md:rounded-iqL sm:rounded-iqM"
              ref={emblaRef}
            >
              <div className="flex">
                {banners.map((banner, index) => (
                  <div
                    key={`carousel-photo-${index}`}
                    className="min-w-0 flex-[0_0_100%] relative select-none sm:w-full lg:h-[50vh] md:h-[50vh] sm:h-[35vh] min-h-[229px] flex items-center justify-center md:rounded-iqL sm:rounded-iqM overflow-hidden"
                    style={{
                      backgroundImage: `url(${CLIENT_SERVER_BASE}/api/downloadImage?key=${banner.bannerBackgroundImage})`,
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: 'cover',
                    }}
                  >
                    <h2 className="bigTitle absolute sm:left-5 md:left-10 sm:top-5 md:top-5 whitespace-pre-wrap leading-none">
                      {banner.title}
                    </h2>
                    {banner.linkPresence && banner.linkAddress && (
                      <div className="absolute md:bottom-5 sm:bottom-9 sm:left-5 md:left-10 bg-opacity-70 bg-black text-white p-4 rounded">
                        <a
                          href={banner.linkAddress}
                          className="subtitle text-iqBg font-bold"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) =>
                            handleBannerLinkClick(e, banner.linkAddress)
                          }
                        >
                          {banner.linkInscription}
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Dots */}
            <div className="flex absolute sm:bottom-0 w-full h-10 items-center justify-center gap-x-2 max-w-[260px] sm:max-w-xs overflow-hidden">
              {banners.map((_, index) => (
                <button
                  key={`dot-${index}`}
                  onClick={() => emblaApi?.scrollTo(index)}
                  className={clsx(
                    'flex p-1 my-2 md:my-4 h-3 w-3 mx-3 rounded-full cursor-pointer transition-colors duration-300',
                    index === currentBanner
                      ? 'bg-iqDarkGradientColor'
                      : 'bg-slate-300',
                  )}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex md:gap-6 sm:gap-4 mt-20 animate-fadein">
            <div
              className={clsx(
                'lg:w-4/12 md:w-2/6 sm:w-2/4 xl:rounded-iqXL md:rounded-iqL sm:rounded-iqM flex items-center',
                'xl:py-[121px] lg:py-[102px] lg:px-6 md:py-[66px] md:px-[18px] sm:py-[45px] sm:px-2',
                "bg-[linear-gradient(180deg,_#A18BFF_0%,_#7A58FB_100%),_url('/assets/redesigned/banners/line_bg.png')] bg-[bottom_right] bg-[length:70%] bg-no-repeat",
              )}
            >
              <h2 className="xl:w-[162px] md:w-[135px] sm:w-[81px] text-white">
                Соберите праздник cами
              </h2>
            </div>
            <div
              className={clsx(
                'lg:w-8/12 md:w-4/6 sm:w-2/4 xl:rounded-iqXL md:rounded-iqL sm:rounded-iqM 2xl:px-6 2xl:py-[150px] xl:px-[130px] xl:py-[109px] lg:px-[115px] lg:py-[105px] md:px-[34px] md:py-[68px] sm:px-[7px] sm:py-[35px]',
                'items-center justify-center xl:gap-y-[35px] md:gap-y-[18px] sm:gap-y-3 gap-x-1 content-center flex text-center flex-wrap',
                "bg-[url('/assets/redesigned/banners/png.png')] bg-[50%] bg-cover bg-no-repeat shadow-[0px_4px_4px_rgba(0,0,0,0.25)]",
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
};
