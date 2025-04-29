// TRANSLATION DONE

import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import {
  DeliveryTypes,
  IndividualPost,
  PostTypes,
} from '../../../../../store/Posts/postByIdSlice';
import { formatPrice } from '../../../../../utils/strings/formatPrice';
import { LocalesEnum } from '../../../../Modal/LanguageAndLocation/LanguageSelection';
import { mapDeliveryType } from '../../../../NewPostForm/api/newPostFormApi';
import FancyTable, { ITableEntry } from '../../../../UI/FancyTable/FancyTable';

interface Props {
  post: IndividualPost;
}

const DeliveryContainer = ({ post }: Props) => {
  const { t } = useTranslation('singlepost');
  const locale = useRouter().locale;
  const formatBasePrice = () => {
    if (
      post.deliveryType === DeliveryTypes.FREE_LIMITED_FIXED ||
      post.deliveryType === DeliveryTypes.FREE_LIMITED_KILOMETER ||
      post.deliveryType === DeliveryTypes.FREE_UNLIMITED
    ) {
      return t('free-within-radius')
        .replace('###radius###', post.conditions?.radius?.toString() ?? '0')
        .replace('###address###', post.address ?? '');
    }
    if (
      post.deliveryType === DeliveryTypes.FIXED ||
      post.deliveryType === DeliveryTypes.FIXED_AND_PER_KILOMETER ||
      post.deliveryType === DeliveryTypes.FIXED_PLUS_FIXED
    ) {
      return `${formatPrice(
        post.priceForDeliveryFix,
        post.currency,
        locale as LocalesEnum,
      )}`;
    }
    if (post.deliveryType === DeliveryTypes.PER_KILOMETER) {
      return `${formatPrice(
        post.priceForDeliveryKm,
        post.currency,
        locale as LocalesEnum,
      )} ${t('per-km')}`;
    }
    return '';
  };
  const formatAdditionalPrice = () => {
    if (
      post.deliveryType === DeliveryTypes.FIXED_AND_PER_KILOMETER ||
      post.deliveryType === DeliveryTypes.FREE_LIMITED_KILOMETER
    ) {
      return t('paid-per-km')
        .replace('###radius###', post.conditions?.radius?.toString() ?? '0')
        .replace('###address###', post.address ?? '')
        .replace(
          '###price###',
          `${
            formatPrice(
              post.priceForDeliveryKm,
              post.currency,
              locale as LocalesEnum,
            ) ?? '0'
          }`,
        );
    }
    if (
      post.deliveryType === DeliveryTypes.FREE_LIMITED_FIXED ||
      post.deliveryType === DeliveryTypes.FIXED_PLUS_FIXED
    ) {
      return t('free-with-radius')
        .replace(
          '###price###',
          `${formatPrice(
            post.priceForDeliveryFix,
            post.currency,
            locale as LocalesEnum,
          )}`,
        )
        .replace('###radius###', post.conditions?.radius?.toString() ?? '0')
        .replace('###address###', post.address ?? '');
    }
    return '';
  };

  const formatData = () => {
    const data: ITableEntry[] = [];
    if (post.deliveryType === DeliveryTypes.NO_DELIVERY) {
      data.push({
        title: t('delivery'),
        values: [t('no-delivery')],
      });
    } else {
      data.push({
        title: t('base-price'),
        values: [formatBasePrice()],
      });
    }

    if (
      post.deliveryType === DeliveryTypes.FIXED_AND_PER_KILOMETER ||
      post.deliveryType === DeliveryTypes.FREE_LIMITED_KILOMETER ||
      post.deliveryType === DeliveryTypes.FREE_LIMITED_FIXED ||
      post.deliveryType === DeliveryTypes.FIXED_PLUS_FIXED
    ) {
      data.push({
        title: t('additional-price'),
        values: [formatAdditionalPrice()],
      });
    }
    data.push({
      title: 'Тип доставки',
      values: [mapDeliveryType[post.deliveryType ?? DeliveryTypes.NO_DELIVERY]],
    });

    return data;
  };
  return (
    <FancyTable
      compact={true}
      disablePaddingX={true}
      noBold={true}
      data={formatData()}
      tableHeader={
        post.postType === PostTypes.PRODUCT
          ? t('delivery-price')
          : t('person-delivery-price')
      }
      rowTitleStyle="DIM"
      tableStyle="mb-3"
    />
  );
};

export default DeliveryContainer;
