import { useTranslation } from 'next-i18next';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { useSelector } from 'react-redux';
import { useLikeButton } from '../../../../../hooks/userActions/useLikeButton';
import { AppState } from '../../../../../store/store';
import fallbackBase64Img from '../../../../../utils/fallbackBase64Img';
import AspectImage from '../../../../UI/Images/AspectImage';
import { Like } from '../../../../UI/Like/Like';
import { IBasketItem } from '../../BasketPageContainer';
import { CLIENT_SERVER_BASE } from '../../../../../consts/url';

const OrderHead = ({ basketItem }: { basketItem: IBasketItem }) => {
  const { handleLikeClick } = useLikeButton();
  const favoritesIds = useSelector(
    (state: AppState) => state.header.data.favoritesIds,
  );
  const { t } = useTranslation('basket');
  const postInFavorites = favoritesIds.includes(basketItem.id_post);

  return (
    <div className="flex justify-between gap-x-4">
      {/* IMAGe */}
      <Link href={`/post/${basketItem.id_post}`}>
        <a className="relative shrink-0 cursor-pointer rounded-iqS overflow-hidden md:h-[77px] md:w-[100px] sm:w-[73px] sm:h-[55px]">
          <AspectImage style="rounded-iqS">
            <Image
              blurDataURL={fallbackBase64Img}
              placeholder="blur"
              alt="performer-img"
              layout="fill"
              objectFit="contain"
              objectPosition="top"
              src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${basketItem.image}`}
              className="rounded-iqS"
            />
          </AspectImage>
        </a>
      </Link>
      <div className="w-full flex flex-col gap-y-2">
        <Link href={`/post/${basketItem.id_post}`}>
          <a>
            <h3 className="boldText textGradient text-left cursor-pointer w-fit">
              {basketItem.name}
            </h3>
          </a>
        </Link>
        {/* <HeartIcon
          onClick={() => handleLikeClick(basketItem.id_post)}
          className={clsx(
            {
              'bg-iqPurple': postInFavorites,
              'hover:text-rose-400 text-slate-500/80': !postInFavorites,
            },
            'active:scale-110 active:-translate-y-[2px] cursor-pointer h-7 w-7 float-right ml-3 transition-all duration-75',
          )}
        /> */}
        <div className="smallText">
          {t('order-id')}: {basketItem.id}
        </div>
      </div>
      <Like
        handleLikeClick={handleLikeClick}
        id={basketItem.id_post}
        postInFavorites={postInFavorites}
      />
    </div>
  );
};

export default OrderHead;
