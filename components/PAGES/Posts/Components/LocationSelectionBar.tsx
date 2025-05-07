import { PencilAltIcon } from '@heroicons/react/outline';
// import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { PostsPageOptionsType } from '../../../../pages/posts/[pid]/[page]';
import { geolocationSlice } from '../../../../store/Geolocation/geolocationSlice';
import { toggleModalOn } from '../../../../store/Modal/modalSlice';
import { AppState } from '../../../../store/store';
import { formatLocation } from '../../../../utils/formatLocation';
import { LocationType } from '../../../Layout/Header/ClientHeader/Header';

const LocationSelectionBar = ({
  linkForSorting,
  pageOptions,
}: {
  linkForSorting: string;
  pageOptions: PostsPageOptionsType;
}) => {
  // const { t } = useTranslation('postspage');
  const dispatch = useDispatch();

  // fetch location and language data from LocalStorate
  useEffect(() => {
    const checkLSLocation = () => {
      const data = localStorage.getItem('lsLocation');
      let location: LocationType;
      if (data) {
        location = JSON.parse(data);
        if (location.country) {
          dispatch(geolocationSlice.actions.setUserRegion({ location }));
        }
      } else {
        dispatch(toggleModalOn('LOCATION_SELECTION'));
      }
    };

    checkLSLocation();
  }, [dispatch]);

  const userLocation = useSelector(
    (state: AppState) => state.geolocationSlice.userLocation,
  );
  const router = useRouter();
  const [currentPageLocation, setCurrentPageLocation] = useState(() => {
    if (!pageOptions) {
      return null;
    }
    return {
      country: pageOptions.country,
      region: pageOptions.region,
      city: pageOptions.city,
    };
  });

  useEffect(() => {
    if (!currentPageLocation) {
      return;
    }
    if (
      userLocation.city === null ||
      userLocation.country === null ||
      userLocation.region === null
    ) {
      return;
    }
    if (
      userLocation.country === currentPageLocation.country &&
      userLocation.region === currentPageLocation.region &&
      userLocation.city === currentPageLocation.city
    ) {
      return;
    } else {
      setCurrentPageLocation(userLocation);
      router.push(
        `${linkForSorting}${
          pageOptions.sorting
            ? `&order=${encodeURIComponent(pageOptions.sorting)}`
            : ''
        }${userLocation.country ? `&country=${encodeURIComponent(userLocation.country)}` : ''}${
          userLocation.region
            ? `&region=${encodeURIComponent(userLocation.region)}`
            : ''
        }${userLocation.city ? `&city=${encodeURIComponent(userLocation.city)}` : ''}`,
      );
    }
  }, [
    currentPageLocation,
    linkForSorting,
    router,
    userLocation,
    pageOptions.sorting,
  ]);

  const location = useMemo(() => {
    return formatLocation(
      userLocation.country,
      userLocation.region,
      userLocation.city,
    );
  }, [userLocation]);

  return (
    <>
      {location && pageOptions && (
        <div
          onClick={() => {
            dispatch(toggleModalOn('LOCATION_SELECTION'));
          }}
          className="group cursor-pointer rounded-iqM gap-x-1 w-full px-6 py-2 flex items-center min-h-[60px] bg-white text-iqPurple"
        >
          <div className="xl:text-lg md:text-base sm:text-[13px] font-bold text-center group-hover:text-transparent bg-iqGradient bg-clip-text transition-all duration-200">
            {location}
          </div>
          <PencilAltIcon className="shrink-0 ml-1 p-1 h-6 w-6 bg-slate-200/70 hover:bg-iqGradient cursor-pointer rounded-full" />
        </div>
      )}
    </>
  );
};

export default LocationSelectionBar;
