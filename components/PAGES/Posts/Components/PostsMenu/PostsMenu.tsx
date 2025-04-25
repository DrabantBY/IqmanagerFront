// TRANSLATION DONE

import clsx from 'clsx';
// import { useTranslation } from 'next-i18next';
import React, { useEffect, useState } from 'react';
import { useWindowSize } from '../../../../../hooks/useWindowSize';
import { SortingOptions } from '../../../../../pages/posts/[pid]/[page]';
import ControlButtons from './ControlButtons';
import DatePicker from './DatePicker';
import PriceRangeSection from './PriceRangeSection';
import RatingSection from './RatingSection';

export interface UserLocationType {
  country: string;
  region: string;
  city: string;
}

interface Props {
  pageOptions: {
    sorting?: SortingOptions | 'none';
    currentPage: number;
    postsPerPage: number;
    searchValue?: string;
    minPrice: number;
    maxPrice: number;
    minStars: number;
    country?: string;
    region?: string;
    city?: string;
    date?: string;
  };
  // pageData?: PostsPageDataType;
  setShowMobileMenu: React.Dispatch<React.SetStateAction<boolean>>;
  menuMode: 'MOBILE' | 'DESKTOP';
  linkForSubmit: string;
  linkForReset: string;
}

const PostsMenu = ({
  setShowMobileMenu,
  // menuMode,
  linkForSubmit,
  pageOptions,
  linkForReset,
}: Props) => {
  const { width } = useWindowSize();
  // const { t } = useTranslation('postspage');
  const [minPrice, setMinPrice] = useState(() => {
    return pageOptions.minPrice ? pageOptions.minPrice : 0;
  });
  const [maxPrice, setMaxPrice] = useState(() => {
    return pageOptions.maxPrice ? pageOptions.maxPrice : 0;
  });
  const [minStars, setMinStars] = useState(() => {
    return pageOptions.minStars;
  });
  const [date, setDate] = useState<string | null>(null);

  useEffect(() => {
    if (width !== undefined && width >= 768) {
      setShowMobileMenu(false);
    }
  }, [width, setShowMobileMenu]);
  

  return (
    <div className="flex flex-col gap-y-2">
      <div
        className={clsx(
          'grid gap-2 lg:grid-cols-[auto_auto_auto] sm:grid-cols-1 md:grid-cols-1 items-center',
        )}
      >
        {/* PRICE */}
        <PriceRangeSection
          maxPrice={maxPrice}
          minPrice={minPrice}
          setMaxPrice={setMaxPrice}
          setMinPrice={setMinPrice}
        />
        {/* RATING */}
        <RatingSection minStars={minStars} setMinStars={setMinStars} />
        {/* DATE */}
        <DatePicker date={date} setDate={setDate} />
      </div>
      {/* BUTTONS */}
      <ControlButtons
        maxPrice={maxPrice}
        minPrice={minPrice}
        setMaxPrice={setMaxPrice}
        setMinPrice={setMinPrice}
        setMinStars={setMinStars}
        minStars={minStars}
        date={date}
        setDate={setDate}
        setShowMobileMenu={setShowMobileMenu}
        linkForSubmit={linkForSubmit}
        linkForReset={linkForReset}
      />
    </div>
  );
};

export default PostsMenu;
