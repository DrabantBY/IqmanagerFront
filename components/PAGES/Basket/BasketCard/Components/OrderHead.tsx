import { HeartIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useSelector } from "react-redux";
import { useLikeButton } from "../../../../../hooks/userActions/useLikeButton";
import { AppState } from "../../../../../store/store";
import fallbackBase64Img from "../../../../../utils/fallbackBase64Img";
import AspectImage from "../../../../UI/Images/AspectImage";
import { IBasketItem } from "../../BasketPageContainer";

const OrderHead = ({ basketItem }: { basketItem: IBasketItem }) => {
  const { handleLikeClick } = useLikeButton();
  const header = useSelector((state: AppState) => state.header);
  const { t } = useTranslation("basket");
  const postInFavorites = header.data.favoritesIds.includes(basketItem.id_post);

  return (
    <div className="flex justify-between space-x-4">
      {/* IMAGe */}
      <Link href={`/post/${basketItem.id_post}`}>
        <a className="relative shrink-0 cursor-pointer rounded-md overflow-hidden h-24 w-24">
          <AspectImage>
            <Image
              blurDataURL={fallbackBase64Img}
              alt="performer-img"
              layout="fill"
              objectFit="cover"
              src={`${process.env.NEXT_PUBLIC_SERVER_BASE}/api/downloadImage?key=${basketItem.image}`}
            />
          </AspectImage>
        </a>
      </Link>
      <div className="w-full">
        <HeartIcon
          onClick={() => handleLikeClick(basketItem.id_post)}
          className={`shrink-0 ${
            postInFavorites
              ? "fill-rose-500/80 text-rose-500/80"
              : "hover:text-rose-400 text-slate-500/80"
          }
          active:scale-110 active:-translate-y-[2px] cursor-pointer
         h-7 w-7 float-right ml-3 transition-all duration-75 `}
        />
        <Link href={`/post/${basketItem.id_post}`}>
          <a>
            <h3 className="text-base text-left cursor-pointer font-medium w-fit">
              {basketItem.name}
            </h3>
          </a>
        </Link>
        <div className="text-xs w-full text-left text-slate-500/80">
          {t("order-id")}: {basketItem.id}
        </div>
      </div>
    </div>
  );
};

export default OrderHead;
