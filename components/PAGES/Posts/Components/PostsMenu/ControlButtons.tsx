// import BadgeCheckIcon from "@heroicons/react/24/outline/BadgeCheckIcon";
// import { useTranslation } from 'next-i18next';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';
import { useDispatch } from 'react-redux';
import { DEFAULT_USER_ADDRESS } from '../../../../../consts/ymaps';
import { geolocationSlice } from '../../../../../store/Geolocation/geolocationSlice';
import { LocationType } from '../../../Categories/CategoryCard';
// import Button from '../../../../UI/Buttons/Button';

interface Props {
  minPrice: number;
  maxPrice: number;
  minStars: number;
  setShowMobileMenu: React.Dispatch<React.SetStateAction<boolean>>;
  setMinPrice: React.Dispatch<React.SetStateAction<number>>;
  setMaxPrice: React.Dispatch<React.SetStateAction<number>>;
  setMinStars: React.Dispatch<React.SetStateAction<number>>;
  linkForSubmit: string;
  linkForReset: string;
  date: string | null;
  setDate: React.Dispatch<React.SetStateAction<string | null>>;
}
const ControlButtons = ({
  maxPrice,
  minPrice,
  minStars,
  setShowMobileMenu,
  setMaxPrice,
  setMinPrice,
  setMinStars,
  linkForSubmit,
  linkForReset,
  date,
  setDate,
}: Props) => {
  // const { t } = useTranslation('postspage');
  const router = useRouter();
  const dispatch = useDispatch();

  const getLink = (() => {
    const url = `${linkForSubmit}${
      minPrice || minPrice === 0 ? `&minPrice=${minPrice}` : ''
    }${maxPrice ? `&maxPrice=${maxPrice}` : ''}${
      minStars ? `&minRating=${minStars}` : ''
    }${date ? `&date=${date}` : ''}`;
    return url;
  })();

  const handleApplyBtnClick = () => {
    setShowMobileMenu(false);
  };
  const handleResetBtnClick = () => {
    setShowMobileMenu(false);
    setMinPrice(0);
    setMaxPrice(0);
    setMinStars(0);
    setDate(null);
    // router.replace(linkForReset, linkForReset);
    const data = localStorage.getItem('lsLocation');
    if (data) {
      const locationLS = JSON.parse(data);
      if (locationLS.country) {
        dispatch(
          geolocationSlice.actions.setUserRegion({ location: locationLS }),
        );
      }
    } else {
      localStorage.setItem('lsLocation', JSON.stringify(DEFAULT_USER_ADDRESS));
      dispatch(
        geolocationSlice.actions.setUserRegion({
          location: DEFAULT_USER_ADDRESS,
        }),
      );
    }
    // const location = {
    //   country: 'Россия',
    //   region: 'Москва и Московская обл.',
    //   city: 'Москва',
    // };
    // localStorage.setItem('lsLocation', JSON.stringify(location));
    // dispatch(geolocationSlice.actions.setUserRegion({ location }));
    router.push(linkForReset);
  };

  return (
    <div className="flex gap-x-4 items-center justify-start pl-2">
      <Link
        href={getLink}
        passHref
        onClick={handleApplyBtnClick}
        className="text-iqPurple text-sm cursor-pointer"
      >
        Применить
        {/* <Button
          style="GHOST"
          title={t('apply-btn')}
          type="button"
          onClick={handleApplyBtnClick}
          overwriteBtnStyle="pointer-events-auto text-sm"
        /> */}
      </Link>
      <span
        className="text-iqPurple text-sm cursor-pointer"
        onClick={handleResetBtnClick}
      >
        Сбросить
      </span>
      {/* <Button
        title={t('reset-btn')}
        type="button"
        style="GHOST"
        onClick={handleResetBtnClick}
      /> */}
    </div>
  );
};

export default ControlButtons;
