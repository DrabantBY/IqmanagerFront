import { useTranslation } from 'next-i18next';
import Image from 'next/image';
import React from 'react';
import fallbackBase64Img from '../../../utils/fallbackBase64Img';
import SearchBar from '../../UI/SearchBar/SearchBar';
import ContactUsBtn from './Components/ContactUsBtn';

const MobileContents = () => {
  const { t } = useTranslation('landing');
  return (
    <>
      <div className="md:hidden block">
        <h2 className="mt-8 text-2xl text-center font-medium leading-7">
          {t('heading-mobile')}
        </h2>
        <div className="animate-fadein mx-auto shrink-0 block h-96 w-96 mb-8 relative ">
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

        <div className="mt-4 mb-8">
          <SearchBar />
        </div>
        <div className="block mt-0 mb-8 w-full">
          <div className="w-fit mx-auto">
            <ContactUsBtn />
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileContents;
