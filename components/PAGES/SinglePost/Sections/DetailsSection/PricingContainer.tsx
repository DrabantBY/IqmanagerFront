import { useRouter } from 'next/router';
import { formatPrice } from '../../../../../utils/strings/formatPrice';
import { LocalesEnum } from '../../../../Modal/LanguageAndLocation/LanguageSelection';
import { mapPaymentType } from '../../../../NewPostForm/api/newPostFormApi';
import FancyTable, { ITableEntry } from '../../../../UI/FancyTable/FancyTable';
import type { PostType } from '@common/types';
import { PAYMENT_TYPE_ENUM } from '@common/enums';

interface Props {
  post: PostType.Description;
}

const PricingContainer = ({ post }: Props) => {
  const locale = useRouter().locale;
  const formatData = () => {
    const data: ITableEntry[] = [];
    data.push({
      title: 'Стоимость',
      values: [
        post.paymentType === PAYMENT_TYPE_ENUM.FIX
          ? `${formatPrice(post.price, post.currency, locale as LocalesEnum)}`
          : post.paymentType === PAYMENT_TYPE_ENUM.PEOPLE
            ? `от ${formatPrice(
                post.price,
                post.currency,
                locale as LocalesEnum,
              )} за чел.`
            : post.paymentType === PAYMENT_TYPE_ENUM.HOURS
              ? `${formatPrice(
                  post.price,
                  post.currency,
                  locale as LocalesEnum,
                )}/час`
              : post.paymentType === PAYMENT_TYPE_ENUM.MIX
                ? `${formatPrice(post.price, post.currency, locale as LocalesEnum)}`
                : '',
      ],
    });
    if (post.paymentType === PAYMENT_TYPE_ENUM.MIX) {
      data.push({
        title: 'Доплата',
        values: [
          `${formatPrice(
            post.conditions?.additionalPrice ?? 0,
            post.currency,
            locale as LocalesEnum,
          )}/час`,
        ],
      });
    }
    data.push({
      title: 'Тип оплаты',
      values: [mapPaymentType[post.paymentType]],
    });

    if (post.conditions?.minPerson || post.conditions?.maxPerson) {
      data.push({
        title: 'Количество человек',
        values: [
          `${
            post.conditions?.minPerson ? `от ${post.conditions?.minPerson}` : ''
          }${
            post.conditions?.maxPerson ? `до ${post.conditions?.maxPerson}` : ''
          }`,
        ],
      });
    }
    if (post.conditions?.minTime || post.conditions?.maxTime) {
      data.push({
        title: 'Количество часов',
        values: [
          `${
            post.conditions?.minTime && `от ${post.conditions?.minTime}`.trim()
          } ${
            post.conditions.maxTime && `до ${post.conditions?.maxTime}`.trim()
          }`,
        ],
      });
    }
    return data;
  };

  return (
    <FancyTable
      compact={true}
      disablePaddingX={true}
      noBold={true}
      data={formatData()}
      tableHeader="Расценки"
      rowTitleStyle="DIM"
      tableStyle="mb-3"
    />
  );
};

export default PricingContainer;
