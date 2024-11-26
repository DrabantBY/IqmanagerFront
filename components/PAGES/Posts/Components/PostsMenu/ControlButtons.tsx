import { useTranslation } from "next-i18next";
import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";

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
}: Props) => {
  const { t } = useTranslation("postspage");
  const router = useRouter();

  const getLink = (() => {
    const url = `${linkForSubmit}${
      minPrice || minPrice === 0 ? `&minPrice=${minPrice}` : ""
    }${maxPrice ? `&maxPrice=${maxPrice}` : ""}${
      minStars ? `&minRating=${minStars}` : ""
    }`;
    return url;
  })();

  return (
    <div
      className={`w-full flex flex-col justify-center h-auto mt-4 pt-4 border-t `}
    >
      <Link href={getLink} passHref>
        <button
          onClick={() => {
            setShowMobileMenu(false);
          }}
          className={`btn-secondary mb-2 pointer-events-auto`}
        >
          {t("apply-btn")}
        </button>
      </Link>
      <button
        onClick={() => {
          setShowMobileMenu(false);
          setMinPrice(0);
          setMaxPrice(0);
          setMinStars(0);
          router.replace(linkForReset, linkForReset);
        }}
        className="btn-transparent"
      >
        {t("reset-btn")}
      </button>
    </div>
  );
};

export default ControlButtons;
