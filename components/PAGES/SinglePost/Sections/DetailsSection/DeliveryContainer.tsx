import { DELIVERY_TYPE_ENUM, POST_TYPE_ENUM } from '@common/enums';
import { useRouter } from 'next/router';
import { formatPrice } from '../../../../../utils/strings/formatPrice';
import { LocalesEnum } from '../../../../Modal/LanguageAndLocation/LanguageSelection';
import { mapDeliveryType } from '../../../../NewPostForm/api/newPostFormApi';
import FancyTable, { ITableEntry } from '../../../../UI/FancyTable/FancyTable';
import type { PostType } from '@common/types';

interface Props {
  post: PostType.Description;
}

const DeliveryContainer = ({ post }: Props) => {
  const locale = useRouter().locale;
  const formatBasePrice = () => {
    if (
      post.deliveryType === DELIVERY_TYPE_ENUM.FREE_FIXED ||
      post.deliveryType === DELIVERY_TYPE_ENUM.FREE_PER_KM ||
      post.deliveryType === DELIVERY_TYPE_ENUM.FREE
    ) {
      return 'Бесплатно (в пределах ###radius### км. от ###address###)'
        .replace('###radius###', post.conditions?.radius?.toString() ?? '0')
        .replace('###address###', post.address ?? '');
    }
    if (
      post.deliveryType === DELIVERY_TYPE_ENUM.FIXED ||
      post.deliveryType === DELIVERY_TYPE_ENUM.FIXED_PER_KM ||
      post.deliveryType === DELIVERY_TYPE_ENUM.FIXED_SUM
    ) {
      return `${formatPrice(
        post.priceForDeliveryFix,
        post.currency,
        locale as LocalesEnum,
      )}`;
    }
    if (post.deliveryType === DELIVERY_TYPE_ENUM.PER_KM) {
      return `${formatPrice(
        post.priceForDeliveryKm,
        post.currency,
        locale as LocalesEnum,
      )} за километр`;
    }
    return '';
  };
  const formatAdditionalPrice = () => {
    if (
      post.deliveryType === DELIVERY_TYPE_ENUM.FIXED_PER_KM ||
      post.deliveryType === DELIVERY_TYPE_ENUM.FREE_PER_KM
    ) {
      return '###price### за километр (при выезде за ###radius### км. от ###address###)'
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
      post.deliveryType === DELIVERY_TYPE_ENUM.FREE_FIXED ||
      post.deliveryType === DELIVERY_TYPE_ENUM.FIXED_SUM
    ) {
      return '###price### (при выезде за ###radius### км. от ###address###)'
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
    if (post.deliveryType === DELIVERY_TYPE_ENUM.NONE) {
      data.push({
        title: 'Доставка',
        values: ['отсутствует'],
      });
    } else {
      data.push({
        title: 'Базовая стоимость',
        values: [formatBasePrice()],
      });
    }

    if (
      post.deliveryType === DELIVERY_TYPE_ENUM.FIXED_PER_KM ||
      post.deliveryType === DELIVERY_TYPE_ENUM.FREE_PER_KM ||
      post.deliveryType === DELIVERY_TYPE_ENUM.FREE_FIXED ||
      post.deliveryType === DELIVERY_TYPE_ENUM.FIXED_SUM
    ) {
      data.push({
        title: 'Доплата',
        values: [formatAdditionalPrice()],
      });
    }
    data.push({
      title: 'Тип доставки',
      values: [mapDeliveryType[post.deliveryType ?? DELIVERY_TYPE_ENUM.NONE]],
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
        post.postType === POST_TYPE_ENUM.PRODUCT
          ? 'Стоимость доставки'
          : 'Стоимость выезда'
      }
      rowTitleStyle="DIM"
      tableStyle="mb-3"
    />
  );
};

export default DeliveryContainer;
