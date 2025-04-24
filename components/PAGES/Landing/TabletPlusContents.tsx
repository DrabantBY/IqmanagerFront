// import { useTranslation } from 'next-i18next';
// import Image from 'next/image';
// import { useRouter } from 'next/router';
import React from 'react';
// import fallbackBase64Img from '../../../utils/fallbackBase64Img';
// import SearchBar from '../../UI/SearchBar/SearchBar';
// import ContactUsBtn from './Components/ContactUsBtn';
import { BannersSection } from './Components/BannersSection/BannersSection';
import { HeroSection } from './Components/HeroSection/HeroSection';
import { VideoSection } from './Components/VideoSection/VideoSection';
import { ParnersSection } from './Components/PartnersSection/PartnersSection';
import { SocialsSection } from './Components/SocialsSection/SocialsSection';
import { HowItWorksSection } from './Components/HowItWorksSection/HowItWorksSection';
import { TemplatesSection } from './Components/TemplatesSection/TemplatesSection';
import { PopularCategoriesSection } from './Components/PopularCategoriesSection/PopularCategoriesSection ';
import { PopularStarsSection } from './Components/PopularStarsSection/PopularStarsSection';

const TabletPlusContents = () => {
  // const router = useRouter();
  // const [userLocale, setUserLocale] = useState(() => {
  //   return router.locale;
  // });
  // useEffect(() => {
  //   setUserLocale(router.locale);
  // }, [router.locale]);
  // const { t } = useTranslation('landing');
  return (
    <>
      <BannersSection />
      <TemplatesSection />
      <PopularCategoriesSection />
      <PopularStarsSection />
      {/* <HeroSection />
      <VideoSection /> */}
      <HowItWorksSection />
      <ParnersSection />
      {/* <SocialsSection /> */}
      {/* TABLET SIZE + */}

      {/* <div className="hidden md:flex w-full h-full justify-between items-start mt-12 space-x-12">
        <div className="w-full  h-full flex flex-col space-y-12  justify-between">

          {userLocale === 'ru' ? (
            <h1 className="flex mt-10 items-center md:items-start flex-col text-3xl leading-7 md:text-6xl lg:text-7xl font-bold">
              <span>Мы&nbsp;</span>
              <span>экономим&nbsp;</span>
              <span>
                ваши&nbsp;
                <span className="relative">деньги</span>
              </span>
            </h1>
          ) : (
            <h1 className="flex mt-10 items-center md:items-start flex-col text-3xl leading-7 md:text-6xl lg:text-7xl font-bold">
              <span>IQManager&nbsp;</span>
              <span>{t('we-save-money')}</span>
            </h1>
          )}
          <div className="w-full relative">
            <ContactUsBtn />
            <LandingCurvyLine />
          </div>
        </div>
        <div className="hidden animate-fadein shrink-0 md:block h-96 w-96 relative ">
          <Image
            priority={true}
            objectFit="contain"
            alt={`landingimage cards`}
            src={'/assets/landing/cards.png'}
            layout="fill"
            placeholder="blur"
            blurDataURL={fallbackBase64Img}
          />
          <div className="absolute h-4 w-24 bg-slate-300 rounded-full blur-md bottom-0 left-1/2 -translate-x-1/2" />
        </div>
      </div>
      <div className="hidden md:block md:mt-24 lg:mt-36 mb-8">
        <SearchBar />
      </div> */}
    </>
  );
};

export default TabletPlusContents;

// const LandingCurvyLine = () => {
//   return (
//     <svg
//       className="absolute pointer-events-none hidden lg:block top-0 lg:left-64"
//       width="405"
//       height="180"
//       viewBox="0 0 1257 561"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//     >
//       <path
//         d="M1 28.9998C103.833 7.66651 321.879 -21.9546 413.5 35C432 46.5002 459.291 71.1112 468.089 106.935M468.089 106.935C494.234 213.396 459.108 378.173 346.5 346C213.839 290.56 299 141.5 468.089 106.935ZM468.089 106.935C521.5 98.5 624.829 101.611 678.5 150C805.5 264.5 775.5 640.875 601 543.5C426.5 446.125 681 182.5 868 281.5C1055 380.5 1128.5 381.5 1248 270L1255 263M1239.5 266.5L1246.5 265L1255 263M1255 263L1253.75 272L1253 277.5"
//         stroke="black"
//         strokeWidth="4"
//       />
//     </svg>
//   );
// };
