import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';

import { useShowAlert } from '@common/hooks';
import { CartService } from '@cart/services';

import {
  modalSlice,
  toggleModalOff,
  toggleModalOn,
} from 'store/Modal/modalSlice';

import {
  DeliveryTypes,
  ExtraType,
  ExtraTypesEnum,
  PostTypes,
} from 'store/Posts/postByIdSlice';

import { AppState, useAppDispatch } from 'store/store';
import { formatPrice } from 'utils/strings/formatPrice';
import { toValidDateInOrder } from 'utils/validateDateInOrder';

import {
  IBasketItem,
  OrderStatusEnum,
} from '../../PAGES/Basket/BasketPageContainer';
import Button from '../../UI/Buttons/Button';
import FancyTable, { ITableEntry } from '../../UI/FancyTable/FancyTable';
import { LocalesEnum } from '../LanguageAndLocation/LanguageSelection';
import PaymentContainer from './Components/PaymentContainer';

import { incrementBasketToggle } from '../../../store/HeaderData/headerSlice';

interface PurchaseModalProps {
  basketItemData: IBasketItem;
  refetch?: () => void;
}

const PurchaseModal = ({ basketItemData, refetch }: PurchaseModalProps) => {
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const dispatch = useAppDispatch();
  const locale = useRouter().locale;
  const tableData = formatData(basketItemData, locale as LocalesEnum);
  const { showAlertSuccess } = useShowAlert();

  const priceTableData: ITableEntry[] = [
    {
      title: `К оплате`,
      values: [
        `${formatPrice(
          basketItemData.leftToPay,
          basketItemData.currency,
          locale as LocalesEnum,
        )}`,
      ],
    },
  ];

  const canPay =
    basketItemData.status === OrderStatusEnum.WAITING_PAYMENT ||
    basketItemData.status === OrderStatusEnum.ADVANCE_PAID ||
    basketItemData.status === OrderStatusEnum.CANCELLED_NOT_PAID;

  if (!canPay) {
    localStorage.removeItem(`${basketItemData.id}`);
  }

  const handleLoginBtn = () => {
    dispatch(modalSlice.actions.setOrderData({ data: null }));
    dispatch(toggleModalOn('LOGIN'));
  };

  useEffect(() => {
    const checkOrderDate = () => {
      const offset = new Date().getTimezoneOffset() * 60 * 1000;
      if (
        basketItemData.postType !== PostTypes.PRODUCT &&
        (basketItemData.dateEvent - offset) * 1000 < Number(new Date())
      ) {
        dispatch(toggleModalOff());
      }
    };
    const interval = setInterval(() => checkOrderDate(), 1000);
    return () => {
      clearInterval(interval);
    };
  }, [basketItemData.dateEvent, basketItemData.postType, dispatch]);

  return (
    <div className="w-full flex flex-auto flex-col-reverse lg:flex-row lg:space-x-6">
      <div className="w-full bg-slate-50 p-2 rounded-lg">
        <FancyTable
          tableStyle="text-left"
          tableHeader="Детали заказа"
          rowTitleStyle="DIM"
          data={tableData}
          compact
        />
      </div>
      <div className="w-full mt-2 mb-2 lg:mb-0 lg:mt-0 lg:w-1/2 h-full flex flex-col justify-between">
        <FancyTable data={priceTableData} compact />

        {basketItemData.status === OrderStatusEnum.WAITING_USER &&
        isLoggedIn ? (
          <div className="flex  justify-between">
            <Button
              title="подтвердить"
              style="FANCY"
              overwriteBtnStyle="w-fit"
              onClick={async () => {
                await CartService.approveOrder(basketItemData.id);
                dispatch(incrementBasketToggle());
                showAlertSuccess(
                  'закакз успешно подтвержден, ожидайте подтверждения исполнителем',
                );
              }}
            />

            <Button
              title="отклонить"
              style="FANCY"
              overwriteBtnStyle="w-fit px-[10px]"
              onClick={async () => {
                await CartService.deleteOrders([basketItemData.id]);
                dispatch(incrementBasketToggle());
                showAlertSuccess('закакз успешно отклонен и убран из корзины');
              }}
            />
          </div>
        ) : null}

        {!isLoggedIn ? (
          <div className="w-full bg-slate-100 h-full flex my-4 rounded-md flex-col items-center justify-center p-4">
            <div className="mb-3">
              Для подтверждения заказа необходимо авторизоваться
            </div>
            <Button
              onClick={handleLoginBtn}
              title="Войти"
              style="PRIMARY"
              overwriteBtnStyle="w-fit"
            />
          </div>
        ) : canPay ? (
          <PaymentContainer basketItem={basketItemData} />
        ) : null}
      </div>
    </div>
  );
};

export default PurchaseModal;

const formatData = (basketItem: IBasketItem, locale: LocalesEnum) => {
  const data: ITableEntry[] = [
    {
      title: 'Стоимость',
      values: [
        formatPrice(
          basketItem.price,
          basketItem.currency,
          locale as LocalesEnum,
        ),
      ],
    },
    {
      title: 'Доставка',
      values: [
        formatPrice(
          basketItem.priceDelivery,
          basketItem.currency,
          locale as LocalesEnum,
        ),
      ],
    },
  ];
  const startDate = toValidDateInOrder(basketItem.dateEvent);
  if (startDate) {
    data.push({
      title: 'Начало',
      values: [startDate.toLocaleString()],
    });
  }

  if (startDate && basketItem.duration) {
    const endDate = new Date(startDate);
    endDate.setHours(endDate.getHours() + basketItem.duration);
    data.push({
      title: 'Конец',
      values: [endDate.toLocaleString()],
    });
  }
  if (basketItem.duration) {
    data.push({
      title: 'Длительность',
      values: [`${basketItem.duration} ч.`],
    });
  }
  if (basketItem.address) {
    data.push({
      title: 'Ваш адрес',
      values: [`${basketItem.address.replaceAll('|', ' -> ')}`],
    });
  }
  if (basketItem.deliveryType === DeliveryTypes.NO_DELIVERY) {
    data.push({
      title: 'Адрес исполнителя',
      values: [`${basketItem.address_post}`],
    });
  }
  if (basketItem.quantity) {
    data.push({
      title: 'Количество',
      values: [`${basketItem.quantity}`],
    });
  }
  if (basketItem.people) {
    data.push({
      title: 'Количество человек',
      values: [`${basketItem.people}`],
    });
  }
  if (getTariff(basketItem.extra).name.length > 0) {
    data.push({
      title: 'Тариф',
      values: [
        `${getTariff(basketItem.extra).name} - ${formatPrice(
          getTariff(basketItem.extra).price,
          basketItem.currency,
          locale as LocalesEnum,
        )}`,
      ],
    });
  }
  if (getServices(basketItem.extra).length > 0) {
    data.push({
      title: 'Услуги',
      values: [
        ...getServices(basketItem.extra).map(
          (extra) =>
            `${extra.name} - ${formatPrice(
              extra.price,
              basketItem.currency,
              locale as LocalesEnum,
            )}`,
        ),
      ],
    });
  }
  return data;
};

const getTariff = (extra: ExtraType[]): TariffType => {
  const tariff: TariffType = { name: '', price: 0 };
  extra.forEach((item) => {
    if (
      item &&
      item.type === ExtraTypesEnum.SELECT_SINGLE &&
      item.ratesAndServices.length > 0
    ) {
      tariff.name = item.ratesAndServices[0].name;
      tariff.price = item.ratesAndServices[0].price ?? 0;
    }
  });
  return tariff;
};

const getServices = (extra: ExtraType[]) => {
  const services: {
    name: string;
    price: number;
    id: number;
  }[] = [];
  extra.forEach((item) => {
    if (item && item.type === ExtraTypesEnum.SELECT_MULTIPLE) {
      item.ratesAndServices.forEach((extra) => {
        services.push({
          name: extra.name,
          price: extra.price,
          id: extra.id ?? 0,
        });
      });
    }
  });
  return services;
};

interface TariffType {
  name: string;
  price: number;
}
