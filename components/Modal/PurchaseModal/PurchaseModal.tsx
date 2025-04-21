import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  modalSlice,
  toggleModalOff,
  toggleModalOn,
} from '../../../store/Modal/modalSlice';
import {
  DeliveryTypes,
  ExtraType,
  ExtraTypesEnum,
  PostTypes,
} from '../../../store/Posts/postByIdSlice';
import { AppState } from '../../../store/store';
import { formatPrice } from '../../../utils/strings/formatPrice';
import {
  IBasketItem,
  OrderStatusEnum,
} from '../../PAGES/Basket/BasketPageContainer';
import Button from '../../UI/Buttons/Button';
import FancyTable, { ITableEntry } from '../../UI/FancyTable/FancyTable';
import { LocalesEnum } from '../LanguageAndLocation/LanguageSelection';
import PaymentContainer from './Components/PaymentContainer';

interface PurchaseModalProps {
  basketItemData?: IBasketItem;
}

const PurchaseModal = ({ basketItemData }: PurchaseModalProps) => {
  // const basketItemData = useSelector(
  //   (state: AppState) => state.modal.data.orderData,
  // );
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const dispatch = useDispatch();
  // const isLoggedIn = headerData.isLoggedIn;
  const locale = useRouter().locale;
  const tableData = formatData(basketItemData, locale as LocalesEnum);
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
    // <ModalWrapper extraYPadding max isCanGrow>
    <div className="w-full flex flex-auto flex-col-reverse lg:flex-row lg:space-x-6">
      <div className="w-full bg-slate-50 p-2 rounded-lg">
        <FancyTable
          tableStyle="text-left"
          tableHeader={`Детали заказа`}
          rowTitleStyle="DIM"
          data={tableData}
          compact={true}
        />
      </div>
      <div className="w-full mt-2 mb-2 lg:mb-0 lg:mt-0 lg:w-1/2 h-full flex flex-col justify-between">
        {/* <div className="px-4 mb-6">
            <OrderHead basketItem={basketItemData} />
          </div> */}
        <FancyTable data={priceTableData} compact={true} />
        {isLoggedIn ? (
          <>
            {/* <PaymentContainer basketItem={basketItemData} /> */}
            {(basketItemData.status === OrderStatusEnum.WAITING_PAYMENT ||
              basketItemData.status === OrderStatusEnum.ADVANCE_PAID) && (
              <PaymentContainer basketItem={basketItemData} />
            )}
          </>
        ) : (
          <div className="w-full bg-slate-100 h-full flex my-4 rounded-md flex-col items-center justify-center p-4">
            <div className="mb-3">
              Для продолжения необходимо авторизироваться
            </div>
            <Button
              onClick={handleLoginBtn}
              title={'Войти'}
              style="PRIMARY"
              overwriteBtnStyle="w-fit"
            />
          </div>
        )}
        {/* <OrderNote basketItem={basketItemData} /> */}
      </div>
    </div>
    // </ModalWrapper>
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
  if (basketItem.dateEvent) {
    data.push({
      title: 'Начало',
      values: [
        new Date(basketItem.dateEvent * 1000).toLocaleString(),
        // basketItem.dateEvent.toLocaleString()
        // formatEventDate({ dateEvent: basketItem.dateEvent, locale: locale }),
      ],
    });
  }
  if (basketItem.dateEvent && basketItem.duration) {
    const dateTime = basketItem.dateEvent + basketItem.duration * 60 * 60;
    data.push({
      title: 'Конец',
      values: [
        new Date(dateTime * 1000).toLocaleString(),

        // formatEventDate({
        //   dateEvent: basketItem.dateEvent + basketItem.duration * 60 * 60,
        //   locale: locale,
        // }),
      ],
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

const getTariff = (extra: ExtraType[]): undefined | TariffType => {
  const tariff: TariffType = { name: '', price: null };
  extra.forEach((item) => {
    if (item && item.type === ExtraTypesEnum.SELECT_SINGLE) {
      tariff.name = item.ratesAndServices[0].name;
      tariff.price = item.ratesAndServices[0].price;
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
          id: extra.id,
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
