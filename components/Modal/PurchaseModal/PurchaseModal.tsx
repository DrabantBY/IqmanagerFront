import { useRouter } from "next/router";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  modalSlice,
  toggleModalOff,
  toggleModalOn,
} from "../../../store/Modal/modalSlice";
import {
  DeliveryTypes,
  ExtraType,
  ExtraTypesEnum,
  PostTypes,
} from "../../../store/Posts/postByIdSlice";
import { AppState } from "../../../store/store";
import formatEventDate from "../../../utils/formatEventDate";
import { formatPrice } from "../../../utils/strings/formatPrice";
import OrderNote from "../../PAGES/Basket/BasketCard/Components/BottomControls/OrderNote";
import OrderHead from "../../PAGES/Basket/BasketCard/Components/OrderHead";
import {
  IBasketItem,
  OrderStatusEnum,
} from "../../PAGES/Basket/BasketPageContainer";
import FancyTable, { ITableEntry } from "../../UI/FancyTable/FancyTable";
import ModalWrapper from "../Components/ModalWrapper";
import { LocalesEnum } from "../LanguageAndLocation/LanguageSelection";
import PaymentContainer from "./Components/PaymentContainer";

const PurchaseModal = () => {
  const basketItemData = useSelector(
    (state: AppState) => state.modal.data.orderData
  );
  const headerData = useSelector((state: AppState) => state.header);
  const dispatch = useDispatch();
  const isLoggedIn = headerData.isLoggedIn;
  const locale = useRouter().locale;
  const tableData = formatData(basketItemData, locale as LocalesEnum);
  const priceTableData: ITableEntry[] = [
    {
      title: `К оплате`,
      values: [
        `${formatPrice(
          basketItemData.leftToPay,
          basketItemData.currency,
          locale as LocalesEnum
        )}`,
      ],
    },
  ];

  const handleLoginBtn = () => {
    dispatch(modalSlice.actions.setOrderData({ data: null }));
    dispatch(toggleModalOn("LOGIN"));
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
    <ModalWrapper shouldBeFullWidth={true} extraYPadding={true}>
      <div className="h-auto w-full flex flex-col-reverse lg:flex-row lg:space-x-6 min-h-[200px]">
        <div className="w-full bg-slate-50 p-2 rounded-lg lg:w-1/2">
          <FancyTable
            tableStyle="text-left"
            tableHeader={`Детали заказа`}
            rowTitleStyle="DIM"
            data={tableData}
            compact={true}
          />
        </div>
        <div className="w-full mt-8 mb-8 lg:mb-0 lg:mt-0 lg:w-1/2 h-full flex flex-col justify-between">
          <div className="px-4 mb-6">
            <OrderHead basketItem={basketItemData} />
          </div>
          <FancyTable data={priceTableData} compact={true} />
          {isLoggedIn ? (
            <>
              {(basketItemData.status === OrderStatusEnum.WAITING_PAYMENT ||
                basketItemData.status === OrderStatusEnum.ADVANCE_PAID) && (
                <PaymentContainer basketItem={basketItemData} />
              )}
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4">
              <div className="mb-3">
                Для продолжения необходимо авторизироваться
              </div>
              <button onClick={handleLoginBtn} className="btn-primary">
                Войти
              </button>
            </div>
          )}
          <OrderNote basketItem={basketItemData} />
        </div>
      </div>
    </ModalWrapper>
  );
};

export default PurchaseModal;

const formatData = (basketItem: IBasketItem, locale: LocalesEnum) => {
  const data: ITableEntry[] = [
    {
      title: "Стоимость",
      values: [
        formatPrice(
          basketItem.price,
          basketItem.currency,
          locale as LocalesEnum
        ),
      ],
    },
    {
      title: "Доставка",
      values: [
        formatPrice(
          basketItem.priceDelivery,
          basketItem.currency,
          locale as LocalesEnum
        ),
      ],
    },
  ];
  if (basketItem.dateEvent) {
    data.push({
      title: "Начало",
      values: [
        formatEventDate({ dateEvent: basketItem.dateEvent, locale: locale }),
      ],
    });
  }
  if (basketItem.dateEvent && basketItem.duration) {
    data.push({
      title: "Конец",
      values: [
        formatEventDate({
          dateEvent: basketItem.dateEvent + basketItem.duration * 60 * 60,
          locale: locale,
        }),
      ],
    });
  }
  if (basketItem.duration) {
    data.push({
      title: "Длительность",
      values: [`${basketItem.duration} ч.`],
    });
  }
  if (basketItem.address) {
    data.push({
      title: "Ваш адрес",
      values: [`${basketItem.address.replaceAll("|", " -> ")}`],
    });
  }
  if (basketItem.deliveryType === DeliveryTypes.NO_DELIVERY) {
    data.push({
      title: "Адрес исполнителя",
      values: [`${basketItem.address_post}`],
    });
  }
  if (basketItem.quantity) {
    data.push({
      title: "Количество",
      values: [`${basketItem.quantity}`],
    });
  }
  if (basketItem.people) {
    data.push({
      title: "Количество человек",
      values: [`${basketItem.people}`],
    });
  }
  if (getTariff(basketItem.extra).name.length > 0) {
    data.push({
      title: "Тариф",
      values: [
        `${getTariff(basketItem.extra).name} - ${formatPrice(
          getTariff(basketItem.extra).price,
          basketItem.currency,
          locale as LocalesEnum
        )}`,
      ],
    });
  }
  if (getServices(basketItem.extra).length > 0) {
    data.push({
      title: "Услуги",
      values: [
        ...getServices(basketItem.extra).map(
          (extra) =>
            `${extra.name} - ${formatPrice(
              extra.price,
              basketItem.currency,
              locale as LocalesEnum
            )}`
        ),
      ],
    });
  }
  return data;
};

const getTariff = (extra: ExtraType[]): undefined | TariffType => {
  const tariff: TariffType = { name: "", price: null };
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

type TariffType = {
  name: string;
  price: number;
};
