import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  CurrencyEnum,
  getCurrencyIcon,
} from '../../../../utils/currency/getCurrencyIcon';
import fallbackBase64Img from '../../../../utils/fallbackBase64Img';
import truncateString from '../../../../utils/strings/truncateString';
import { LocalesEnum } from '../../../Modal/LanguageAndLocation/LanguageSelection';
import RatingContainer from './RatingContainer';
import { ReactNode, useCallback } from 'react';
import { Post } from '../../../../store/Posts/postsSlice';
import { useSelector } from 'react-redux';
import { AppState } from '../../../../store/store';
import { PaymentType } from '../../../NewPostForm/model/types/post';
import { mapPaymentType } from '../../../NewPostForm/api/newPostFormApi';
import { CLIENT_SERVER_BASE } from '../../../../consts/url';
import HoverIcon from '../../HoverIcon/HoverIcon';
import { ThumbUpIcon } from '@heroicons/react/outline';
import { StarIcon } from '@heroicons/react/solid';
import PercentIcon from '@mui/icons-material/Percent';
import { useTranslation } from 'next-i18next';

export interface CardContentDataInterface extends Post {
  id: number;
  name: string;
  title: string;
  address: string;
  zipImage: string;
  price: number;
  like: boolean;
  star: boolean;
  lowPrice: boolean;
  stars: number;
  currency: CurrencyEnum;
  paymentType: PaymentType;
}

interface Props {
  data: CardContentDataInterface;
  categoryId?: number;
  controlBtn?: ReactNode;
}

const CardContent = ({ data, categoryId, controlBtn }: Props) => {
  const { locale } = useRouter();
  const userRole = useSelector((state: AppState) => state.header.data.role);
  const isUserPerformer = userRole === 'ROLE_PERFORMER';
  const { asPath } = useRouter();
  const isSectionAdvertisements =
    asPath === '/office?section=advertisements' ? true : false;
  const { t } = useTranslation('singlepost');

  const linkURL = `/post/${data.id}${
    categoryId ? `?id_category=${categoryId}` : ''
  }`;

  const getPostStatus = useCallback(
    (post: CardContentDataInterface) => {
      switch (post.status) {
        case 'ON_MODERATION':
          return 'На модерации';
        case 'HIDDEN':
          return 'Снято с публикации';
        case 'PUBLISHED':
          return 'Опубликовано';
        case 'DELETED':
          return 'Удалено';
        case 'DENIED':
          return 'Отклонено модератором';
      }
    },
    [data],
  );

  return (
    <div className="relative animate-fadein w-full bg-white md:rounded-iqL sm:rounded-iqM flex md:flex-row md:items-stretch sm:flex-col sm:items-center md:gap-x-4 xl:gap-x-6 sm:gap-y-3 py-2 px-2">
      <>
        <Link
          href={linkURL}
          className="w-[304px] shrink-0 h-[281px] overflow-hidden sm:rounded-iqM md:rounded-iqL"
        >
          <img
            src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${data.zipImage}`}
            alt={`${data.name} image`}
            className="w-full h-full object-cover object-top sm:rounded-iqM md:rounded-iqL"
          />
        </Link>

        {/* <Link
          href={linkURL}
          className="w-[304px] shrink-0 h-full sm:rounded-iqM md:rounded-iqL overflow-hidden"
        >
          <Image
            placeholder="blur"
            blurDataURL={fallbackBase64Img}
            alt={`${data.name} image`}
            src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${data.zipImage}`}
            width={304}
            height={281}
            objectFit="cover"
            objectPosition="top"
            className="animate-fadein aspect-[304/281] sm:rounded-iqM md:rounded-iqL h-full w-full"
          />
        </Link> */}

        {/* BODY */}
        <div className="w-full flex flex-col gap-y-2 xl:pb-[6px] md:py-[10px] sm:py-0 sm:px-0 md:pr-[10px] lg:py-4 lg:pr-4">
          <div className="flex w-full flex-col gap-y-2 mb-2">
            {/* NAME AND NUMBER */}
            <div className="flex w-full justify-between gap-x-2">
              <Link
                href={linkURL}
                className="w-fit boldText text-transparent bg-iqGradient bg-clip-text"
              >
                <h3 className="cursor-pointer w-fit">
                  {truncateString(data.name, 120)}
                </h3>
              </Link>
              <div className="flex items-center justify-center rounded-iqM bg-iqBg backdrop-blur-[1px] py-1 px-2">
                <span className="text-sm text-iqDarkGray">{data.id}</span>
              </div>
            </div>
            {/* ADDRESS*/}
            <address className="text-iqDarkGray smallText not-italic">
              {data.address}
            </address>

            <div className="flex justify-between md:flex-col-reverse gap-2">
              {/* RATING */}
              <RatingContainer
                stars={data.stars}
                like={data.like}
                lowPrice={data.lowPrice}
                star={data.star}
              />
              {/* IQM Statuses*/}
              <div className="flex items-center gap-2">
                {data?.like && (
                  <div className="flex items-center">
                    <HoverIcon
                      child={
                        <ThumbUpIcon className="h-5 w-5 text-iqGradientColor transition-colors" />
                      }
                      text={'Рекомендовано IQM'}
                    />
                    <span className="smallText ml-2 hidden">
                      {'Рекомендовано IQM'}
                    </span>
                  </div>
                )}
                {data?.lowPrice && (
                  <div className="flex items-center">
                    <HoverIcon
                      child={
                        <PercentIcon className="h-5 w-5 text-iqGradientColor transition-colors" />
                      }
                      text={'Низкая цена'}
                    />
                    <span className="smallText ml-2 hidden">
                      {'Низкая цена'}
                    </span>
                  </div>
                )}
                {data?.star && (
                  <div className="flex items-center">
                    <HoverIcon
                      child={
                        <StarIcon className="h-5 w-5 text-iqGradientColor transition-colors" />
                      }
                      text={'Звезда'}
                    />
                    <span className="smallText ml-2 hidden">{'Звезда'}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="flex-grow text max-w-[830px] sm:min-w-[302px] sm:max-w-full md:max-w-[372px] lg:max-w-[550px] xl:max-w-[719px] 2xl:max-w-[872px] mb-5 truncate">
            {data.title}
          </div>
          {isUserPerformer && isSectionAdvertisements && (
            <div className="flex-grow text max-w-[830px] sm:min-w-[302px] sm:max-w-full md:max-w-[372px] lg:max-w-[550px] xl:max-w-[719px] 2xl:max-w-[872px] mb-5 truncate">
              <span className="subtitle font-bold">Статус: </span>
              <span className="text textGradient">{getPostStatus(data)}</span>
            </div>
          )}
          {/* PRICE */}
          <div>
            <div className="flex w-full md:gap-x-[18px] md:justify-normal sm:justify-between sm:gap-x-1 items-center">
              <div className="flex gap-x-2 gap-y-1 shrink-0 items-center flex-col md:flex-row">
                <span className="boldText shrink-0">
                  {mapPaymentType[data.paymentType] ?? 'Цена'}
                </span>
                <div className="flex gap-x-1 items-center">
                  <span className="title xl:text-4xl xl:tracking-[-0.72px] sm:text-base sm:tracking-[-0.36px] sm:leading-[80%] text-transparent bg-iqGradient bg-clip-text">
                    {data.price}
                  </span>
                  <span className="title xl:text-4xl xl:tracking-[-0.72px] sm:text-base sm:tracking-[-0.36px] sm:leading-[80%] text-transparent bg-iqGradient bg-clip-text">
                    {getCurrencyIcon(data.currency)}
                    {locale !== LocalesEnum.ru &&
                    data.currency === CurrencyEnum.RUB
                      ? `(${data.currency})`
                      : ''}
                  </span>
                </div>
              </div>
              {controlBtn && (
                <div className="flex flex-wrap gap-y-2 gap-x-[4px] items-center justify-end">
                  {controlBtn}
                </div>
              )}
            </div>
          </div>
        </div>
      </>
    </div>
  );
};

export default CardContent;
