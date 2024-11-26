// TRANSLATION DONE

import { useTranslation } from "next-i18next";
import React, { useEffect, useState } from "react";
import { useWindowSize } from "../../../../../hooks/useWindowSize";
import ControlButtons from "./ControlButtons";
import PriceRangeSection from "./PriceRangeSection";
import RatingSection from "./RatingSection";

export type UserLocationType = {
  country: string;
  region: string;
  city: string;
};
interface Props {
  pageOptions: {
    sorting?: "su" | "pu" | "pd" | "sd" | "none";
    currentPage: number;
    postsPerPage: number;
    searchValue?: string;
    minPrice: number;
    maxPrice: number;
    minStars: number;
    country?: string;
    region?: string;
    city?: string;
  };
  // pageData?: PostsPageDataType;
  setShowMobileMenu: React.Dispatch<React.SetStateAction<boolean>>;
  menuMode: "MOBILE" | "DESKTOP";
  linkForSubmit: string;
  linkForReset: string;
}

const PostsMenu = ({
  setShowMobileMenu,
  menuMode,
  linkForSubmit,
  pageOptions,
  linkForReset,
}: Props) => {
  const { width } = useWindowSize();
  const { t } = useTranslation("postspage");
  const [minPrice, setMinPrice] = useState(() => {
    return pageOptions.minPrice ? pageOptions.minPrice : null;
  });
  const [maxPrice, setMaxPrice] = useState(() => {
    return pageOptions.maxPrice ? pageOptions.maxPrice : null;
  });
  const [minStars, setMinStars] = useState(() => {
    return pageOptions.minStars;
  });

  useEffect(() => {
    if (width >= 768) {
      setShowMobileMenu(false);
    }
  }, [width, setShowMobileMenu]);

  return (
    <div
      className={`w-full p-4 md:p-0  ${
        menuMode === "MOBILE"
          ? "z-50 relative flex flex-col h-auto bg-white p-4"
          : "h-auto sticky top-6"
      } `}
    >
      <div className={`flex h-auto border-b items-start justify-between z-50`}>
        <div
          className={`text-base ${
            menuMode === "MOBILE" ? "pt-4 pb-6 md:pb-4 " : "pb-5"
          } font-medium flex h-full items-center`}
        >
          {t("parameters")}
        </div>
        {menuMode === "MOBILE" && (
          <button
            onClick={() => setShowMobileMenu(false)}
            className={` flex flex-col h-10 w-10 justify-center items-center hover:bg-slate-100 rounded-full`}
          >
            <div
              className={`h-0.5 w-7 my-1 rounded-full bg-black transition ease transform duration-100 rotate-45 translate-y-2.5 opacity-100`}
            />
            <div
              className={`h-0.5 w-7 my-1 rounded-full bg-black transition ease transform duration-100 opacity-0`}
            />
            <div
              className={`h-0.5 w-7 my-1 rounded-full bg-black transition ease transform duration-100 -rotate-45 -translate-y-2.5 opacity-100`}
            />
          </button>
        )}
      </div>
      {/* PRICE */}
      <PriceRangeSection
        maxPrice={maxPrice}
        minPrice={minPrice}
        setMaxPrice={setMaxPrice}
        setMinPrice={setMinPrice}
      />
      {/* RATING */}
      <RatingSection minStars={minStars} setMinStars={setMinStars} />
      {/* BUTTONS */}
      <ControlButtons
        maxPrice={maxPrice}
        minPrice={minPrice}
        setMaxPrice={setMaxPrice}
        setMinPrice={setMinPrice}
        setMinStars={setMinStars}
        minStars={minStars}
        setShowMobileMenu={setShowMobileMenu}
        linkForSubmit={linkForSubmit}
        linkForReset={linkForReset}
      />
    </div>
  );
};

export default PostsMenu;
