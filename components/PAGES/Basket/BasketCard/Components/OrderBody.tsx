import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import React from 'react';
import { formatPrice } from '../../../../../utils/strings/formatPrice';
import { LocalesEnum } from '../../../../Modal/LanguageAndLocation/LanguageSelection';
import { IBasketItem } from '../../BasketPageContainer';

const OrderBody = ({ basketItem }: { basketItem: IBasketItem }) => {
  const locale = useRouter().locale;
  const { t } = useTranslation('basket');
  // const leftToPayData: ITableEntry[] = [
  //   {
  //     title: t('to-pay'),
  //     values: [
  //       `${formatPrice(
  //         basketItem.leftToPay,
  //         basketItem.currency,
  //         locale as LocalesEnum,
  //       )}`,
  //     ],
  //   },
  // ];
  return (
    <div className="my-5">
      <h3 className="text"> {t('to-pay')}</h3>
      <p className="textGradient">
        {formatPrice(
          basketItem.leftToPay,
          basketItem.currency,
          locale as LocalesEnum,
        )}
      </p>
      {/* <FancyTable
        tableStyle="flex gap-x-4"
        rowTitleStyle="DIM"
        compact={true}
        data={leftToPayData}
      /> */}
    </div>
  );
};

export default OrderBody;
