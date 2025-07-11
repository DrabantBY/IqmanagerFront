import PageHeader from '../../UI/PageHeader';
import { useTranslation } from 'next-i18next';
import TabsContainer, { Panel } from '../../UI/TabsContainer/TabsContainer';
import {
  DeliveryTypes,
  ExtraType,
  ExtraTypesEnum,
  PaymentTypes,
  PostTypes,
} from '../../../store/Posts/postByIdSlice';
import { CurrencyEnum } from '../../../utils/currency/getCurrencyIcon';
import RecentOrders from './BasketSections/RecentOrders';
import FulfilledOrders from './BasketSections/FulfilledOrders';
import CancelledOrders from './BasketSections/CancelledOrders';
import RefundedOrders from './BasketSections/RefundedOrders';
import { useSelector } from 'react-redux';
import { AppState } from '../../../store/store';
import PurchasedPhones from './BasketSections/PurchasedPhones';
import AllOrders from './BasketSections/AllOrders';
import {
  useAddPaymentMutation,
  useDeleteOrderByBasketItemIdMutation,
} from '../../../store/api/iqmApi';
import { useCreatePaymentNotificationMutation } from '../../Modal/PurchaseModal/api/paymentsApi';
import { useCallback, useEffect, useRef, useState } from 'react';
import { PaymentCallBackStatus } from '../../Modal/PurchaseModal/model/types/payments';
import { useSearchParams } from 'next/navigation';
import { useUpdatePaymentOrderMutation } from 'components/Modal/PurchaseModal/api/sberApi';
import { clearPaymentProvider, loadPaymentProvider } from 'lib/storage';

enum BasketSectionsEnum {
  ALL = 'ALL',
  EXECUTED = 'EXECUTED',
  CANCELED = 'CANCELED',
  REFUND = 'REFUND',
  PAID = 'PAID',
  RECENT = 'RECENT', // waiting resp, waiting to pay, advance,NOT_PAID, waiting fulfilment,  waiting order??
}

const BasketPageContainer = () => {
  const { t } = useTranslation('basket');
  const isLoggedIn = useSelector((state: AppState) => state.header?.isLoggedIn);
  const role = useSelector((state: AppState) => state.header?.data?.role);

  const searchParams = useSearchParams();
  const [updatePaymentOrder] = useUpdatePaymentOrderMutation();

  const hasPaymentBeenSent = useRef(false);
  const [hasPaymentAdded, setHasPaymentAdded] = useState(false);
  const [paymentNotificationStatus, setPaymentNotificationStatus] =
    useState<PaymentCallBackStatus>('pending');

  const [addPayment] = useAddPaymentMutation();
  const [createPaymentNotification] = useCreatePaymentNotificationMutation();

  const handlePaymentNotification = useCallback(async () => {
    const transactionId = localStorage.getItem('transactionId');

    if (
      (hasPaymentBeenSent.current && paymentNotificationStatus !== 'pending') ||
      !transactionId
    )
      return;
    try {
      const result = await createPaymentNotification({
        payment_id: transactionId,
      }).unwrap();
      setPaymentNotificationStatus(result.status);
      try {
        const dataToSend = {
          currency: result.amount.currency,
          description: result.description,
          orderElementId: result.metadata.order_id.toString(),
          paidInterest: result.income_amount?.value
            ? parseInt(result.income_amount.value)
            : 0,
          payDate: result.created_at,
          paymentMethod: result.payment_method.type,
          paymentStatus: result.status,
          price: parseInt(result.amount.value),
          isTest: result.test,
          transactionId: result.id,
          refundedAmount: result.refunded_amount?.value
            ? parseInt(result.refunded_amount.value)
            : 0,
        };
        await addPayment(dataToSend);
        hasPaymentBeenSent.current = true;
        setHasPaymentAdded(true);
        clearPaymentProvider()
      } catch (error) {
        console.error('Ошибка при отправке платежа:', error);
      }
    } catch (error) {
      console.error('Ошибка при создании платежа:', error);
    }
  }, [paymentNotificationStatus, addPayment, createPaymentNotification]);

  useEffect(() => {
    const paymentProvider = loadPaymentProvider();
    if (paymentProvider === 'yookassa' && paymentNotificationStatus === 'pending') {
      handlePaymentNotification();
    }
  }, [paymentNotificationStatus, handlePaymentNotification]);

  useEffect(() => {
    const paymentProvider = loadPaymentProvider();
    const state = searchParams.get('state');
    const bankInvoiceId = searchParams.get('bankInvoiceId');
  
    if (
      paymentProvider === 'sber' &&
      state === 'success' &&
      bankInvoiceId &&
      !hasPaymentBeenSent.current
    ) {
      (async () => {
        try {
          await updatePaymentOrder({
            orderId: bankInvoiceId,
          }).unwrap();
  
          hasPaymentBeenSent.current = true;
          setHasPaymentAdded(true);
          clearPaymentProvider();
        } catch (err) {
          console.error('Ошибка при обновлении платежа от Сбера:', err);
        }
      })();
    }
  }, [searchParams, updatePaymentOrder, paymentNotificationStatus ]);
  
  

  const panels: Panel[] = [
    {
      title: 'Все заказы',
      component: <AllOrders />,
      query: BasketSectionsEnum.ALL,
    },
    {
      title: 'Актуальные',
      component: <RecentOrders />,
      query: BasketSectionsEnum.RECENT,
    },
    {
      title: t('orders-fulfilled'),
      component: <FulfilledOrders />,
      query: BasketSectionsEnum.EXECUTED,
    },
    {
      title: t('orders-cancelled'),
      component: <CancelledOrders />,
      query: BasketSectionsEnum.CANCELED,
    },
    {
      title: t('orders-refund'),
      component: <RefundedOrders />,
      query: BasketSectionsEnum.REFUND,
    },
    {
      title: 'Оплаченные',
      component: <PurchasedPhones hasPaymentAdded={hasPaymentAdded} />,
      query: BasketSectionsEnum.PAID,
    },
  ];
  if (isLoggedIn && role === 'ROLE_USER') {
    return (
      <>
        <div className="animate-fadein">
          <PageHeader title="Корзина" />
          <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
            <div className="basket__container">
              {panels.length > 0 && <TabsContainer panels={panels} />}
            </div>
          </section>
        </div>
      </>
    );
  } else {
    return (
      <>
        <div className="animate-fadein">
          <PageHeader title="Корзина" />
          <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
            <div className="basket__container">
              <h2 className="subtitle font-bold text-center">
                Чтобы посмотреть заказы, войдите в аккаунт заказчика
              </h2>
            </div>
          </section>
        </div>
      </>
    );
  }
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
  WAITING_PERFORMER = 'WAITING_PERFORMER',

  /** Ожидание оплаты */
  WAITING_PAYMENT = 'WAITING_PAYMENT',

  /** Внесен аванс, ожидание полной оплаты*/
  ADVANCE_PAID = 'ADVANCE_PAID',

  /** Ожидает исполнения, заказ полность оплачен */
  WAITING_EXECUTION = 'WAITING_EXECUTION',

  /** Исполнено */
  EXECUTED = 'EXECUTED',

  /** выполнено, отзыв оставлен*/
  EXECUTED_REVIEWED = 'EXECUTED_REVIEWED',
  /** Просрочена оплата после внесения аванса */
  CANCELLED_ADVANCE_OVERDUE = 'CANCELLED_ADVANCE_OVERDUE',

  /** Небыли внесены аванс или полныя стоимость*/
  CANCELLED_NOT_PAID = 'CANCELLED_NOT_PAID',

  /** Отказано исполнителем */
  CANCELLED_BY_PERFORMER = 'CANCELLED_BY_PERFORMER',

  /** Подана заявка на возврат средств */
  REFUND_REQUESTED = 'REFUND_REQUESTED',
}


