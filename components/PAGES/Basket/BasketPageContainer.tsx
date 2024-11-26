import PageHeader from "../../UI/PageHeader";
import { useTranslation } from "next-i18next";
import SearchbarCategoriesContainer from "../../UI/SearchbarCategoriesContainer/SearchbarCategoriesContainer";
import TabsContainer from "../../UI/TabsContainer/TabsContainer";
import {
  DeliveryTypes,
  ExtraType,
  ExtraTypesEnum,
  PaymentTypes,
  PostTypes,
} from "../../../store/Posts/postByIdSlice";
import { CurrencyEnum } from "../../../utils/currency/getCurrencyIcon";
import RecentOrders from "./BasketSections/RecentOrders";
import FulfilledOrders from "./BasketSections/FulfilledOrders";
import CancelledOrders from "./BasketSections/CancelledOrders";
import RefundedOrders from "./BasketSections/RefundedOrders";
import { useSelector } from "react-redux";
import { AppState } from "../../../store/store";
import PurchasedPhones from "./BasketSections/PurchasedPhones";
import Head from "next/head";

enum BasketSectionsEnum {
  EXECUTED = "EXECUTED",
  CANCELED = "CANCELED",
  REFUND = "REFUND",
  PHONE_NUMBERS = "PHONE_NUMBERS",
  RECENT = "RECENT", // waiting resp, waiting to pay, advance,NOT_PAID, waiting fulfilment,  waiting order??
}

const BasketPageContainer = () => {
  const { t } = useTranslation("basket");
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const panels = [
    {
      title: t("orders-recent"),
      component: <RecentOrders />,
      type: BasketSectionsEnum.RECENT,
    },
    {
      title: t("orders-fulfilled"),
      component: <FulfilledOrders />,
      type: BasketSectionsEnum.EXECUTED,
    },
    {
      title: t("orders-cancelled"),
      component: <CancelledOrders />,
      type: BasketSectionsEnum.CANCELED,
    },
    {
      title: t("orders-refund"),
      component: <RefundedOrders />,
      type: BasketSectionsEnum.REFUND,
    },
    {
      title: t("purchased-phones"),
      component: <PurchasedPhones />,
      type: BasketSectionsEnum.PHONE_NUMBERS,
    },
  ];

  const filteredPanels = isLoggedIn
    ? panels
    : panels.filter((item) => item.type === BasketSectionsEnum.RECENT);
  return (
    <>
      <Head>
        <title>{t("orders")} | IQManager</title>
      </Head>
      <div className=" w-full relative h-auto min-h-screen box-border flex flex-col items-center lg:mx-auto mb-32 max-w-8xl ">
        <PageHeader title={t("orders")} />
        <TabsContainer panels={filteredPanels} />
        <div className="h-auto w-full mt-16 md:block py-10 lg:py-14">
          <SearchbarCategoriesContainer />
        </div>
      </div>
    </>
  );
};

export default BasketPageContainer;

export interface IBasketItem {
  id: number;
  image: string;
  blurImage: string;
  leftToPay: number;
  dateEvent: number;
  dateOrder: number;
  duration: number;
  people: number;
  quantity: number;
  status: OrderStatusEnum;
  address: string;
  id_post: number;
  name: string;
  price: number;
  priceDelivery: number;
  like: boolean;
  address_post: string;
  postType: PostTypes;
  paymentType: PaymentTypes;
  prepayment: number;
  deliveryType: DeliveryTypes;
  country: string;
  region: string;
  city: string;
  extra: ExtraType[];
  currency: CurrencyEnum;
}

export interface IOrderItem {
  idPost: number;
  dateEvent: number;
  duration: number;
  people: number;
  address: string;
  eventTitle: string;
  comment: string;
  quantity: number;
  extra: {
    title: string;
    type: ExtraTypesEnum;
    idRatesAndService: number[];
  }[];
}

export enum OrderStatusEnum {
  /** Ждет ответа исполнителя */
  WAITING_PERFORMER = "WAITING_PERFORMER",

  /** Ожидание оплаты */
  WAITING_PAYMENT = "WAITING_PAYMENT",

  /** Внесен аванс, ожидание полной оплаты*/
  ADVANCE_PAID = "ADVANCE_PAID",

  /** Ожидает исполнения, заказ полность оплачен */
  WAITING_EXECUTION = "WAITING_EXECUTION",

  /** Исполнено */
  EXECUTED = "EXECUTED",

  /** Просрочена оплата после внесения аванса */
  CANCELLED_ADVANCE_OVERDUE = "CANCELLED_ADVANCE_OVERDUE",

  /** Небыли внесены аванс или полныя стоимость*/
  CANCELLED_NOT_PAID = "CANCELLED_NOT_PAID",

  /** Отказано исполнителем */
  CANCELLED_BY_PERFORMER = "CANCELLED_BY_PERFORMER",

  /** Подана заявка на возврат средств */
  REFUND_REQUESTED = "REFUND_REQUESTED",
}
