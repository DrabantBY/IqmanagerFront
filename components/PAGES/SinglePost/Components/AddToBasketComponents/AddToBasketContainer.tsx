import { useRouter } from 'next/router';
import { useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';

import { EXTRA_TYPE_ENUM } from '@common/enums';
import {
  selectedEventSlice,
  setSelectedEventId,
} from 'store/SelectedEvent/selectedEventSlice';
import { AppState, useAppDispatch } from 'store/store';

import ClientOrderModal from 'components/Modal/OrderModal/ClientOrderModal';
import AdminOrderModal from 'components/Modal/OrderModal/AdminOrderModal';

import { formatPrice } from 'utils/strings/formatPrice';
import { isAdminForBasketRole } from 'utils/isAdminForBasketRole';

import { LocalesEnum } from '../../../../Modal/LanguageAndLocation/LanguageSelection';
import { mapPaymentType } from '../../../../NewPostForm/api/newPostFormApi';
import FancyTable, { ITableEntry } from '../../../../UI/FancyTable/FancyTable';
import { SignupBtn } from '@auth/components';
import type { PostType } from '@common/types';
import { PAYMENT_TYPE_ENUM } from '@common/enums';

interface Props {
  post: PostType.Description;
}

const AddToBasketContainer = ({ post }: Props) => {
  const locale = useRouter().locale;
  const dispatch = useAppDispatch();

  const selectedEvent = useSelector((state: AppState) => state.selectedEvent);
  const role = useSelector((state: AppState) => state.header.data.role);
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);

  useEffect(() => {
    if (post.id !== selectedEvent.id) {
      dispatch(selectedEventSlice.actions.reset());
    }
    dispatch(setSelectedEventId(post.id));
  }, [selectedEvent, dispatch, post.id]);

  const services = useMemo(() => {
    return selectedEvent.extras.filter(
      (item) => item.type === EXTRA_TYPE_ENUM.MULTIPLE,
    );
  }, [selectedEvent.extras]);

  const returnBasePriceString = () => {
    let basePrice = post.price;
    if (
      selectedEvent.extras.filter(
        (item) => item.type === EXTRA_TYPE_ENUM.SINGLE,
      ).length > 0
    ) {
      basePrice = selectedEvent.extras.filter(
        (item) => item.type === EXTRA_TYPE_ENUM.SINGLE,
      )[0].ratesAndServices[0]?.price;

      return `${formatPrice(basePrice, post.currency, locale as LocalesEnum)}${
        post.paymentType === PAYMENT_TYPE_ENUM.HOURS ||
        post.paymentType === PAYMENT_TYPE_ENUM.MIX
          ? `/час`
          : ''
      } `;
    }
    if (post.paymentType === PAYMENT_TYPE_ENUM.FIX) {
      return `${formatPrice(basePrice, post.currency, locale as LocalesEnum)}`;
    }
    if (post.paymentType === PAYMENT_TYPE_ENUM.MIX) {
      return `${formatPrice(
        basePrice,
        post.currency,
        locale as LocalesEnum,
      )}/час`;
    }
    if (post.paymentType === PAYMENT_TYPE_ENUM.PEOPLE) {
      return `${formatPrice(
        basePrice,
        post.currency,
        locale as LocalesEnum,
      )} за чел.`;
    }
    if (post.paymentType === PAYMENT_TYPE_ENUM.HOURS) {
      return `${formatPrice(
        basePrice,
        post.currency,
        locale as LocalesEnum,
      )}/час`;
    }
  };

  const extrasPrices = () => {
    let extrasPrice = 0;
    if (
      selectedEvent.extras.filter(
        (item) => item.type === EXTRA_TYPE_ENUM.MULTIPLE,
      ).length > 0
    ) {
      selectedEvent.extras
        .filter((item) => item.type === EXTRA_TYPE_ENUM.MULTIPLE)
        .forEach((largeExtra) => {
          largeExtra.ratesAndServices.forEach(
            (extra) => (extrasPrice += extra.price),
          );
        });
    }
    return formatPrice(extrasPrice, post.currency, locale as LocalesEnum);
  };

  const tarifName = (() => {
    const selectedTarif = selectedEvent.extras.filter(
      (item) => item.type === EXTRA_TYPE_ENUM.SINGLE,
    );
    if (selectedTarif.length > 0) {
      if (
        selectedTarif[0].ratesAndServices &&
        selectedTarif[0].ratesAndServices.length === 1
      )
        return selectedTarif[0].ratesAndServices[0]?.name;
    }
    return '';
  })();
  const extraNames = (() => {
    const list: string[] = [];
    const selectedExtras = selectedEvent.extras.filter(
      (item) => item.type === EXTRA_TYPE_ENUM.MULTIPLE,
    );
    if (selectedExtras.length > 0) {
      selectedExtras.forEach((item) => {
        item.ratesAndServices.forEach((extra) => {
          list.push(extra.name);
        });
      });
      return list;
    }
    return [];
  })();
  const getRatesTableData = () => {
    const data: ITableEntry[] = [];
    if (tarifName?.length > 0) {
      data.push({
        title: 'Тариф',
        values: [tarifName],
      });
    }
    if (extraNames.length > 0) {
      data.push({
        title: 'Услуги',
        values: extraNames,
      });
    }

    return data;
  };

  return (
    <div id="ADD_TO_BASKET" className="flex flex-col gap-y-6">
      <div className="flex flex-col shrink-0 gap-y-1">
        <div className="text-lg font-medium text-iqPurple">Стоимость</div>
        <div className="text-lg font-medium bg-clip-text text-transparent bg-iqGradient">
          <span>Базовая стоимость:</span>{' '}
          <span className="text">{returnBasePriceString()}</span>
        </div>
        <div className="text-lg font-medium bg-clip-text text-transparent bg-iqGradient">
          <span>Тип оплаты:</span>{' '}
          <span className="text">{mapPaymentType[post.paymentType]}</span>
        </div>

        {services.length > 0 && (
          <div className="text-lg font-medium bg-clip-text text-transparent bg-iqGradient">
            <span>Стоимость услуг:</span>{' '}
            <span className="text">{extrasPrices()}</span>
          </div>
        )}
      </div>
      {getRatesTableData().length > 0 && (
        <FancyTable
          disableBorderlines={true}
          compact={true}
          disablePaddingX={true}
          data={getRatesTableData()}
          noBold
        />
      )}

      <div className="w-full border-b border-slate-200" />
      {isLoggedIn && !isAdminForBasketRole(role) ? <ClientOrderModal /> : null}
      {isLoggedIn && isAdminForBasketRole(role) ? <AdminOrderModal /> : null}
      {!isLoggedIn ? <SignupBtn label="оформить заказ" /> : null}
    </div>
  );
};

export default AddToBasketContainer;
