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
  const locale = useRouter().locale;
  const formatData = () => {
    const data: ITableEntry[] = [];
    data.push({
      title: 'Стоимость',
      values: [
        post.paymentType === PaymentTypes.FIX
          ? `${formatPrice(post.price, post.currency, locale as LocalesEnum)}`
          : post.paymentType === PaymentTypes.PEOPLE
            ? `от ${formatPrice(
                post.price,
                post.currency,
                locale as LocalesEnum,
              )} за чел.`
            : post.paymentType === PaymentTypes.HOURS
              ? `${formatPrice(
                  post.price,
                  post.currency,
                  locale as LocalesEnum,
                )}/час`
              : post.paymentType === PaymentTypes.HOURS_AND_FIX
                ? `${formatPrice(post.price, post.currency, locale as LocalesEnum)}`
                : '',
      ],
    });
    if (post.paymentType === PaymentTypes.HOURS_AND_FIX) {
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
    // if (post.prepayment) {
    //   data.push({
    //     title: t('prepayment'),
    //     values: [`${post.prepayment}%`],
    //   });
    // }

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
