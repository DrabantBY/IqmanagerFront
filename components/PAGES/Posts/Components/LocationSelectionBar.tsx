import { PencilAltIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PostsPageOptionsType } from "../../../../pages/posts/[pid]/[page]";
import { geolocationSlice } from "../../../../store/Geolocation/geolocationSlice";
import { toggleModalOn } from "../../../../store/Modal/modalSlice";
import { AppState } from "../../../../store/store";
import { formatLocation } from "../../../../utils/formatLocation";
import { LocationType } from "../../../Layout/Header/ClientHeader/Header";

const LocationSelectionBar = ({
  linkForSorting,
  pageOptions,
}: {
  linkForSorting: string;
  pageOptions: PostsPageOptionsType;
}) => {
  const { t } = useTranslation("postspage");
  const dispatch = useDispatch();

  // fetch location and language data from LocalStorate
  useEffect(() => {
    const checkLSLocation = () => {
      const data = localStorage.getItem("lsLocation");
      let location: LocationType;
      if (data) {
        location = JSON.parse(data);
        if (location.country) {
          dispatch(geolocationSlice.actions.setUserRegion({ location }));
        }
      } else {
        dispatch(toggleModalOn("LOCATION_SELECTION"));
      }
    };

    checkLSLocation();
  }, [dispatch]);
  const userLocation = useSelector(
    (state: AppState) => state.geolocationSlice.userLocation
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
      userLocation.country === currentPageLocation.country ||
      userLocation.region === currentPageLocation.region ||
      userLocation.city === currentPageLocation.city
    ) {
      return;
    } else {
      setCurrentPageLocation(userLocation);
      router.push(
        `${linkForSorting}&sort=pu${
          userLocation.country ? `&country=${userLocation.country}` : ""
        }${userLocation.region ? `&region=${userLocation.region}` : ""}${
          userLocation.city ? `&city=${userLocation.city}` : ""
        }`
      );
    }
  }, [currentPageLocation, linkForSorting, router, userLocation]);
  const location = formatLocation(
    userLocation.country,
    userLocation.region,
    userLocation.city
  );

  return (
    <>
      {location && pageOptions && (
        <div
          onClick={() => {
            dispatch(toggleModalOn("LOCATION_SELECTION"));
          }}
          className="text-sm  group cursor-pointer rounded md:rounded-full justify-between sm:justify-start w-fit md:w-fit px-6 py-2 flex items-center shadow bg-white md:bg-transparent md:shadow-none md:p-0  text-slate-500/80"
        >
          <div className="group-hover:text-slate-500 transition-colors">
            {t("location")}: {location}
          </div>
          <PencilAltIcon className="shrink-0 ml-2 p-1 h-8 w-8 bg-slate-200/70 hover:bg-slate-200 cursor-pointer rounded-full" />
        </div>
      )}
    </>
  );
};

export default LocationSelectionBar;
