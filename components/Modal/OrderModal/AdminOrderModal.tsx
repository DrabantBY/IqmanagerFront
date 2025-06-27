import React from 'react';
import { LocalesEnum } from '../LanguageAndLocation/LanguageSelection';
import {
  useGetCalendarDataByIdQuery,
  useGetPostByIdQuery,
} from '../../../store/api/iqmApi';
import { useRouter } from 'next/router';
import { OrderFormValuesType } from './Forms/ConfirmationForm/ConfirmationForm';
import { useSelector } from 'react-redux';
import { useTranslation } from 'next-i18next';
import { useGetOrderFormSteps } from './useGetOrderFormSteps';
import { OrderElement, useAddOrder } from './useAddOrder';
import { AppState } from '../../../store/store';
import { FormStepsType, OrderFormBase } from './OrderFormBase/OrderFormBase';
import { LoaderSmall } from 'components/UI/Loaders/LoaderSmall';
import { ClientSearchStep, clientSearchStepValidation } from './Forms/ClientSearchForm/ClientSearchForm';
import ModalWrapper from '../Components/ModalWrapper';
import ErrorContainer from 'components/UI/Errors/ErrorContainer';

const emailRE =
  /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g;

const phoneRE =
  /(7|8)[-.!?() _@#%^&*]*\(?[- _]*(\d{3}[- _]*\)?([- _]*\d){7}|\d\d[- _]*\d\d[- _]*\)?([- _]*\d){6})/g;


interface AdminOrderModalProps {
  fullWidth?: boolean;
}

const AdminOrderModal = ({ fullWidth = false }: AdminOrderModalProps) => {
  const { t } = useTranslation('modals');
  const { addOrderElement } = useAddOrder();

  const locale = useRouter().locale;
  const selectedEventId = useSelector(
    (state: AppState) => state.selectedEvent.id,
  );

  const distance = useSelector(
    (state: AppState) => state.geolocationSlice.routeDistance,
  );
  
  const { data: calendarData, isLoading } = useGetCalendarDataByIdQuery(
    selectedEventId ?? 0,
    {
      refetchOnMountOrArgChange: false,
      skip: !selectedEventId,
    },
  );
  
  const {
    data: postData,
    isLoading: postDataLoading,
    error: postError,
  } = useGetPostByIdQuery(
    {
      id: selectedEventId ?? 0,
      language: locale as LocalesEnum,
    },
    {
      refetchOnMountOrArgChange: false,
      skip: !selectedEventId,
    },
  );

  const handleSubmit = async (values: OrderFormValuesType) => {
    const filteredTitle =
      values.comments?.eventName
        ?.replaceAll(emailRE, '***')
        ?.replaceAll(phoneRE, '***') ?? '';

    const filteredComment =
      values.comments?.comment
        ?.replaceAll(emailRE, '***')
        ?.replaceAll(phoneRE, '***') ?? '';

    const date =
      values.time?.endStamp === 0 && values.time?.startStamp === 0
        ? new Date().toISOString()
        : new Date(values.time?.startStamp ?? Date.now()).toISOString();

    const orderElement: OrderElement = {
      address: values.address?.join('|') ?? '',
      comment: filteredComment,
      dateEvent: date,
      duration:
        values.time && values.time.endStamp && values.time.startStamp
          ? (values.time.endStamp - values.time.startStamp) / 1000 / 60 / 60
          : 0,
      eventTitle: filteredTitle,
      extra:
        values.extras?.map((item) => ({
          title: item.title,
          type: item.type,
          idRatesAndService: item.ratesAndServices
            .map((k) => k.id)
            .filter((id): id is number => typeof id === 'number'),
        })) ?? [],
      idPost: values.postId ?? 0,
      people: values.people?.numPeople ?? 1,
      quantity: values.items?.numItems ?? 1,
    };
    
    if (distance) {
      await addOrderElement(orderElement, { distance, userId: values.userId });
    } else {
      await addOrderElement(orderElement, { userId: values.userId });
    }
  };

  const steps: FormStepsType = [
    {
      step: 'client',
      header: 'Поиск заказчика по имени или id',
      validationSchema: clientSearchStepValidation,
      component: <ClientSearchStep />,
    },
    ...useGetOrderFormSteps(
      postData,
      calendarData,
      {
        address: 'Данные об адресе',
        comments: t('order-comment'),
        confirmation: t('order-confirmation'),
        date: t('date'),
        extras: 'Выберите услуги и тариф',
        items: t('number'),
        people: t('number-people'),
        postId: '',
        time: t('time'),
      },
      t,
    ),
  ];

  if (isLoading || postDataLoading) {
    return <LoaderSmall />;
  }

  if(!postData || !calendarData){
    return <ErrorContainer title={'Ошибка загрузки данных с сервера. Попробуйте позднее'} />
  }

  return (
    <OrderFormBase
      steps={steps}
      onSubmit={handleSubmit}
      postData={postData}
      calendarData={calendarData}
      postError={postError}
      fullWidth={fullWidth}
    />
  );
};

export default function AdminOrderModalWrapper () {
  const modalContent = useSelector((state: AppState) => state.modal.content);

  if (!modalContent) {
    return <AdminOrderModal />;
  }

  return (
    <ModalWrapper max styles="bg-white">
      <AdminOrderModal fullWidth />
    </ModalWrapper>
  );
}
