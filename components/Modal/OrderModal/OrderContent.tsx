import React, { useEffect, useState } from 'react';
import { toTitleCase } from '../../../utils/strings/toTitleCase';
// import ModalWrapper from '../Components/ModalWrapper';
import { LocalesEnum } from '../LanguageAndLocation/LanguageSelection';
import { FormikStepper } from '../Formik/FormikStepper';
import * as Yup from 'yup';
import {
  useGetCalendarDataByIdQuery,
  useGetPostByIdQuery,
} from '../../../store/api/iqmApi';
import { useRouter } from 'next/router';
import { OrderFormValuesType } from './Forms/ConfirmationForm/ConfirmationForm';
import { LoaderSmall } from '../../UI/Loaders/LoaderSmall';
import { useSelector } from 'react-redux';

import FormikStepComponent from '../Formik/FormikStepComponent';
import { useTranslation } from 'next-i18next';
import { useGetOrderFormSteps } from './useGetOrderFormSteps';
import { OrderElement, useAddOrder } from './useAddOrder';
import { AppState } from '../../../store/store';
import clsx from 'clsx';
import ErrorContainer from 'components/UI/Errors/ErrorContainer';

const emailRE =
  /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g;

const phoneRE =
  /(7|8)[-.!?() _@#%^&*]*\(?[- _]*(\d{3}[- _]*\)?([- _]*\d){7}|\d\d[- _]*\d\d[- _]*\)?([- _]*\d){6})/g;

export type FormStepsType = (
  | {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      step: any;
      header: string;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      validationSchema: Yup.AnySchema<any, any, any>;
      component: JSX.Element;
    }
  | {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      step: any;
      header: string;
      component: JSX.Element;
      validationSchema?: undefined;
    }
)[];

interface NewOrderContentProps {
  fullWidth?: boolean;
}

const NewOrderContent = ({ fullWidth = false }: NewOrderContentProps) => {
  const { t } = useTranslation('modals');
  const locale = useRouter().locale;
  const selectedEventId = useSelector(
    (state: AppState) => state.selectedEvent.id,
  );

  const distance = useSelector(
    (state: AppState) => state.geolocationSlice.routeDistance,
  );

  const { addOrderElement } = useAddOrder();
  const [wait, setWait] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setWait(false);
    }, 400);
    return () => {
      clearTimeout(timer);
    };
  }, []);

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

  console.log('postData', postData);

  const steps = useGetOrderFormSteps(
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
  );

  if (postError) {
    return <ErrorContainer title="Не удалось загрузить информацию о событии" />;
  }

  if (!selectedEventId || !calendarData || !postData || wait) {
    return <LoaderSmall />;
  }

  // const modalContent = useSelector((state: AppState) => state.modal.content);

  const initialValues: OrderFormValuesType = {
    postId: selectedEventId,
    ...initialFields,
  };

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
      await addOrderElement(orderElement, distance);
    } else {
      await addOrderElement(orderElement);
    }
  };

  return (
    <>
      {(isLoading || postDataLoading || wait) && (
        <div className="min-h-[500px] flex items-center">
          <LoaderSmall />
        </div>
      )}
      {calendarData && postData && !wait && (
        <div
          className={clsx(
            { 'w-full': fullWidth },
            'flex flex-col gap-y-2 items-center',
          )}
        >
          <div className="boldText mb-6">{postData.name}</div>
          <FormikStepper
            initialValues={initialValues}
            enableReinitialize={true}
            onSubmit={handleSubmit}
          >
            {steps.map((step) => {
              return (
                <FormikStepComponent
                  component={step.component}
                  stepHeader={step.header}
                  validationSchema={step.validationSchema}
                  key={`orderModal-step-${step.step}`}
                />
              );
            })}
          </FormikStepper>
        </div>
      )}
    </>
  );
};

export default NewOrderContent;

export enum DayTypeEnum {
  AVAILABLE,
  NOT_AVAILABLE,
}

export interface DateType {
  date: number | null;
  month: number | null;
  year: number | null;
  weekday: number;
  type: DayTypeEnum;
}
export const getDayInfo = (stamp: Date) => {
  const date = stamp.getDate();
  const month = stamp.getMonth();
  const year = stamp.getFullYear();
  return { date, month, year };
};

export const returnMonthName = (
  year: number,
  month: number,
  loc: LocalesEnum,
) => {
  const date = new Date(year, month);
  return toTitleCase(date.toLocaleString(loc, { month: 'long' }));
};

const initialFields = {
  date: {
    year: new Date().getFullYear(),
    month: new Date().getMonth(),
    date: new Date().getDate(),
  },
  time: {
    startStamp: 0,
    endStamp: 0,
  },
  people: {
    numPeople: 1,
  },
  items: {
    numItems: 1,
  },
  extras: [],
  comments: {
    comment: '',
    eventName: '',
  },
  address: [],
};
