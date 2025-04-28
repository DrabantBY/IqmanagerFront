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
    </>
  );
};

export default TabletPlusContents;
