import { HeartIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useSelector } from "react-redux";
import { useLikeButton } from "../../../../hooks/userActions/useLikeButton";
import { PurchasedPhoneType } from "../../../../store/api/iqmApi";
import { AppState } from "../../../../store/store";
import fallbackBase64Img from "../../../../utils/fallbackBase64Img";
import AspectImage from "../../../UI/Images/AspectImage";

const PhoneCard = ({ item }: { item: PurchasedPhoneType }) => {
  const { t } = useTranslation("basket");
  const header = useSelector((state: AppState) => state.header);

  const { handleLikeClick } = useLikeButton();
  const postInFavorites = header.data.favoritesIds.includes(item.postId);
  return (
    <div
      className={`flex w-full h-auto flex-col bg-white p-3 shadow-md shadow-slate-100 rounded-xl`}
    >
      <div className="flex justify-between space-x-4">
        {/* IMAGe */}
        <Link href={`/post/${item.postId}`}>
          <a className="relative shrink-0 cursor-pointer rounded-md overflow-hidden h-24 w-24">
            <AspectImage>
              <Image
                blurDataURL={fallbackBase64Img}
                alt="performer-img"
                layout="fill"
                objectFit="cover"
                src={`${process.env.NEXT_PUBLIC_SERVER_BASE}/api/downloadImage?key=${item.zipImage}`}
              />
            </AspectImage>
          </a>
        </Link>
        <div className="w-full flex flex-col justify-between">
          <div>
            <HeartIcon
              onClick={() => handleLikeClick(item.postId)}
              className={`shrink-0 ${
                postInFavorites
                  ? "fill-rose-500/80 text-rose-500/80"
                  : "hover:text-rose-400 text-slate-500/80"
              } active:scale-110 active:-translate-y-[2px] cursor-pointer h-7 w-7 float-right ml-3 transition-all duration-75 `}
            />
            <Link href={`/post/${item.postId}`}>
              <a>
                <h3 className="text-base text-left cursor-pointer font-medium w-fit">
                  {item.postName}
                </h3>
              </a>
            </Link>
          </div>
          <div>
            <div className="text-xs w-full text-left mb-1 text-slate-500/80">
              {t("performer-name")}: {item.performerName}
            </div>
          </div>
        </div>
      </div>
      <div className="w-full mt-4 flex items-center justify-center">
        <a
          className="text-blue-500 hover:bg-slate-50 p-2 rounded w-fit mx-auto text-center  hover:text-blue-600 transition-colors"
          href={`tel:${item.phone}`}
        >
          {item.phone}
        </a>
      </div>
    </div>
  );
};

export default PhoneCard;
