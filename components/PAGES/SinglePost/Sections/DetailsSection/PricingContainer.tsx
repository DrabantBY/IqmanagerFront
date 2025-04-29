import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import {
  IndividualPost,
  PaymentTypes,
} from '../../../../../store/Posts/postByIdSlice';
import { formatPrice } from '../../../../../utils/strings/formatPrice';
import { LocalesEnum } from '../../../../Modal/LanguageAndLocation/LanguageSelection';
import { mapPaymentType } from '../../../../NewPostForm/api/newPostFormApi';
import FancyTable, { ITableEntry } from '../../../../UI/FancyTable/FancyTable';

interface Props {
  post: IndividualPost;
}

const PricingContainer = ({ post }: Props) => {
  const { t } = useTranslation('singlepost');
  const locale = useRouter().locale;
  const formatData = () => {
    const data: ITableEntry[] = [];
    data.push({
      title: t('price'),
      values: [
        post.paymentType === PaymentTypes.FIX
          ? `${formatPrice(post.price, post.currency, locale as LocalesEnum)}`
          : post.paymentType === PaymentTypes.PEOPLE
            ? `${t('from')} ${formatPrice(
                post.price,
                post.currency,
                locale as LocalesEnum,
              )} ${t('per-person')}`
            : post.paymentType === PaymentTypes.HOURS
              ? `${formatPrice(
                  post.price,
                  post.currency,
                  locale as LocalesEnum,
                )}/${t('hour')}`
              : post.paymentType === PaymentTypes.HOURS_AND_FIX
                ? `${formatPrice(post.price, post.currency, locale as LocalesEnum)}`
                : '',
      ],
    });
    if (post.paymentType === PaymentTypes.HOURS_AND_FIX) {
      data.push({
        title: t('additional-price'),
        values: [
          `${formatPrice(
            post.conditions?.additionalPrice ?? 0,
            post.currency,
            locale as LocalesEnum,
          )}/${t('hour')}`,
        ],
      });
    }
    data.push({
      title: 'Тип оплаты',
      values: [mapPaymentType[post.paymentType]],
    });
    // if (post.prepayment) {
    //   data.push({
    //     title: t('prepayment'),
    //     values: [`${post.prepayment}%`],
    //   });
    // }

    if (post.conditions?.minPerson || post.conditions?.maxPerson) {
      data.push({
        title: t('num-people'),
        values: [
          `${
            post.conditions?.minPerson
              ? `${t('from')} ${post.conditions?.minPerson} `
              : ''
          }${
            post.conditions?.maxPerson
              ? `${t('to')} ${post.conditions?.maxPerson}`
              : ''
          }`,
        ],
      });
    }
    if (post.conditions?.minTime || post.conditions?.maxTime) {
      data.push({
        title: t('time'),
        values: [
          `${
            post.conditions?.minTime &&
            `${t('from')} ${post.conditions?.minTime}`.trim()
          } ${
            post.conditions.maxTime &&
            `${t('to')} ${post.conditions?.maxTime}`.trim()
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
      tableHeader={t('pricing')}
      rowTitleStyle="DIM"
      tableStyle="mb-3"
    />
  );
};

export default PricingContainer;
