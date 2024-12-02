import { useTranslation } from 'next-i18next';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { useSelector } from 'react-redux';
import { useLikeButton } from '../../../../hooks/userActions/useLikeButton';
import { PurchasedPhoneType } from '../../../../store/api/iqmApi';
import { AppState } from '../../../../store/store';
import fallbackBase64Img from '../../../../utils/fallbackBase64Img';
import AspectImage from '../../../UI/Images/AspectImage';
import { Like } from '../../../UI/Like/Like';
import { CLIENT_SERVER_BASE } from '../../../../consts/url';

const PhoneCard = ({ item }: { item: PurchasedPhoneType }) => {
  const { t } = useTranslation('basket');
  const favoritesIds = useSelector(
    (state: AppState) => state.header.data.favoritesIds,
  );

  const { handleLikeClick } = useLikeButton();
  const postInFavorites = favoritesIds.includes(item.postId);
  return (
    <div className="flex w-full flex-col gap-y-3 justify-between bg-white p-4 rounded-iqL">
      <div className="flex justify-between gap-x-4">
        {/* IMAGe */}
        <Link href={`/post/${item.postId}`}>
          <a className="relative shrink-0 cursor-pointer rounded-iqS overflow-hidden md:h-[77px] md:w-[100px] sm:w-[73px] sm:h-[55px]">
            <AspectImage style="rounded-iqS">
              <Image
                blurDataURL={fallbackBase64Img}
                placeholder="blur"
                alt="performer-img"
                layout="fill"
                objectFit="contain"
                objectPosition="top"
                src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${item.zipImage}`}
                className="rounded-iqS"
              />
            </AspectImage>
          </a>
        </Link>
        <div className="w-full flex flex-col gap-y-2">
          <Link href={`/post/${item.postId}`}>
            <a>
              <h3 className="boldText textGradient text-left cursor-pointer w-fit">
                {item.postName}
              </h3>
            </a>
          </Link>
          <div className="smallText">
            {t('performer-name')}: {item.performerName}
          </div>
          <div className="smallText ">
            <a className="textGradient" href={`tel:${item.phone}`}>
              {item.phone}
            </a>
          </div>
          {/* <div>
            <HeartIcon
              onClick={() => handleLikeClick(item.postId)}
              className={clsx(
                {
                  'fill-rose-500/80 text-rose-500/80': postInFavorites,
                  'hover:text-rose-400 text-slate-500/80': !postInFavorites,
                },
                'shrink-0 active:scale-110 active:-translate-y-[2px] cursor-pointer h-7 w-7 float-right ml-3 transition-all duration-75',
              )}
            />
          </div> */}
        </div>
        <Like
          handleLikeClick={handleLikeClick}
          id={item.postId}
          postInFavorites={postInFavorites}
        />
      </div>
    </div>
  );
};

export default PhoneCard;
