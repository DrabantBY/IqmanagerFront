import { useFormikContext } from 'formik';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { useSelector } from 'react-redux';
import { useGetPostByIdQuery } from '../../../../../store/api/iqmApi';
import {
  DeliveryTypes,
  ExtraType,
  ExtraTypesEnum,
  IndividualPost,
  PaymentTypes,
  PostTypes,
} from '../../../../../store/Posts/postByIdSlice';
import { AppState } from '../../../../../store/store';
import { formatPrice } from '../../../../../utils/strings/formatPrice';
import truncateString from '../../../../../utils/strings/truncateString';
import FancyTable, { ITableEntry } from '../../../../UI/FancyTable/FancyTable';
import { LoaderMain } from '../../../../UI/Loaders/LoaderMain';
import { LocalesEnum } from '../../../LanguageAndLocation/LanguageSelection';
import { formatTimestamp } from '../TimeSelectionForm/TimeSelectionForm';

const ConfirmationForm = () => {
  const { t } = useTranslation('modals');
  const { values: formValues } = useFormikContext<OrderFormValuesType>();
  const selectedEvent = useSelector((state: AppState) => state.selectedEvent);
  const distance = useSelector(
    (state: AppState) => state.geolocationSlice.routeDistance,
  );

  const locale = useRouter().locale;
  const { data: postData } = useGetPostByIdQuery(
    {
      id: formValues.postId ?? 0,
      language: locale as LocalesEnum,
    },
    {
      skip: !formValues.postId,
    },
  );

  if (!postData) {
    return (
      <div className="min-h-[500px]">
        <LoaderMain />
      </div>
    );
  }

  const calculatedPrice = calculatePrice(formValues, postData, distance ?? 0);
  const formatData = () => {
    const data: ITableEntry[] = [];
    data.push({
      title: t('selected-service'),
      values: [postData.name],
    });
    if (formValues.comments && formValues.comments.eventName) {
      data.push({
        title: t('order-name'),
        values: [formValues.comments.eventName],
      });
    }
    if (formValues.time && formValues.time.startStamp) {
      data.push({
        title: t('start-time'),
        values: [
          formatTimestamp(
            new Date(formValues.time.startStamp),
            locale as LocalesEnum,
          ),
        ],
      });
    }
    if (formValues.time && formValues.time.endStamp) {
      data.push({
        title: t('end-time'),
        values: [
          formatTimestamp(
            new Date(formValues.time.endStamp),
            locale as LocalesEnum,
          ),
        ],
      });
    }
    if (formValues.people && formValues.people.numPeople) {
      data.push({
        title: t('number-people'),
        values: [formValues.people.numPeople.toString()],
      });
    }
    if (formValues.items && formValues.items.numItems) {
      data.push({
        title: t('number'),
        values: [formValues.items.numItems.toString()],
      });
    }
    if (formValues.extras && formValues.extras.length > 0) {
      let tariff = '';
      const services: string[] = [];

      formValues.extras?.forEach((entry) => {
        if (entry.type === ExtraTypesEnum.SELECT_SINGLE) {
          tariff = entry.ratesAndServices[0]?.name ?? '';
        }
      });
      formValues.extras.forEach((entry) => {
        if (entry.type === ExtraTypesEnum.SELECT_MULTIPLE) {
          entry.ratesAndServices.forEach((extra) => {
            services.push(extra.name);
          });
        }
      });

      if (tariff) {
        data.push({
          title: t('rate'),
          values: [tariff as string],
        });
      }
      if (services && services.length > 0) {
        data.push({
          title: t('services'),
          values: services,
        });
      }
    }

    // //todo
    // // !!! FIX :: add points for transport
    data.push({
      title: t('address'),
      values: [
        postData.deliveryType === DeliveryTypes.NO_DELIVERY
          ? (postData.address ?? '')
          : (formValues.address?.join('  ->  ') ?? ''),
      ],
    });

    if (formValues.comments && formValues.comments.comment) {
      data.push({
        title: t('comment'),
        values: [truncateString(formValues.comments.comment, 180)],
      });
    }

    data.push({
      title: t('price'),
      values: [
        `${formatPrice(
          calculatedPrice,
          postData.currency,
          locale as LocalesEnum,
        )}*`,
      ],
    });
    if (selectedEvent.priceDelivery) {
      data.push({
        title:
          postData.postType === PostTypes.PRODUCT
            ? t('delivery')
            : t('transportation'),
        values: [
          `${formatPrice(
            selectedEvent.priceDelivery,
            postData.currency,
            locale as LocalesEnum,
          )}*`,
        ],
      });
    }
    return data;
  };

  return (
    <>
      <FancyTable data={formatData()} />
      <div className="w-full flex justify-between border-t  items-center mt-6 pt-4">
        <div className="text-base font-medium">{t('order-price')}</div>
        <div className="text-base font-medium">
          {/* {formatPrice(
            calculatedPrice +
              (selectedEvent.priceDelivery ? selectedEvent.priceDelivery : 0),
            postData.currency,
            locale as LocalesEnum,
          )} */}
          {formatPrice(
            calculatedPrice,
            postData.currency,
            locale as LocalesEnum,
          )}
          *
        </div>
      </div>
      <div className="w-full mt-2 mb-16 flex justify-between items-center text-sm text-slate-500/80">
        *{t('final-price-in-basket')}
      </div>
    </>
  );
};

export default ConfirmationForm;

const calculatePrice = (
  formValues: OrderFormValuesType,
  postData: IndividualPost,
  distance: number,
) => {
  let sum = 0;
  let basePrice = postData.price;
  if (formValues.extras) {
    formValues.extras.forEach((largeExtra) => {
      if (largeExtra.type === ExtraTypesEnum.SELECT_SINGLE) {
        basePrice = largeExtra.ratesAndServices[0].price;
      }
    });
  }
  let duration = 0;
  if (
    formValues.time &&
    formValues.time.startStamp &&
    formValues.time.endStamp
  ) {
    duration =
      (formValues.time.endStamp - formValues.time.startStamp) / 1000 / 60 / 60;
  }

  // CALCULATE PRICE
  if (postData.paymentType === PaymentTypes.PEOPLE && formValues.people) {
    sum += basePrice * formValues.people.numPeople;
  } else if (postData.paymentType === PaymentTypes.HOURS && duration) {
    sum += basePrice * duration;
  } else if (postData.paymentType === PaymentTypes.FIX) {
    if (
      postData.postType === PostTypes.PRODUCT &&
      formValues.items &&
      formValues.items.numItems
    ) {
      sum += basePrice * formValues.items.numItems;
    } else {
      sum += basePrice;
    }
  } else if (postData.paymentType === PaymentTypes.HOURS_AND_FIX) {
    sum += basePrice;
    if (postData.conditions?.additionalPrice != null) {
      sum += postData.conditions.additionalPrice * duration;
    }
  }

  // CALCUCATE SELECTED EXTRAS
  if (formValues.extras) {
    formValues.extras.forEach((largeExtra) => {
      if (largeExtra.type === ExtraTypesEnum.SELECT_MULTIPLE) {
        let currentExtrasSum = 0;
        largeExtra.ratesAndServices.forEach(
          (extra) => (currentExtrasSum += extra.price),
        );
        sum += currentExtrasSum;
      }
    });
  }

  // Calculate price for delivery
  if (postData.deliveryType === DeliveryTypes.FIXED) {
    sum += postData.priceForDeliveryFix;
  }

  if (postData.deliveryType === DeliveryTypes.FIXED_AND_PER_KILOMETER) {
    sum += postData.priceForDeliveryFix;
    sum += postData.priceForDeliveryKm * distance;
  }

  if (postData.deliveryType === DeliveryTypes.FIXED_PLUS_FIXED) {
    if (
      postData.conditions?.radius !== undefined &&
      postData.conditions.radius !== null &&
      distance <= postData.conditions.radius
    ) {
      sum += postData.priceForDeliveryFix;
    } else {
      sum += postData.priceForDeliveryFix + postData.priceForDeliveryFix;
    }
  }

  if (postData.deliveryType === DeliveryTypes.FREE_LIMITED_FIXED) {
    if (
      postData.conditions?.radius !== undefined &&
      postData.conditions.radius !== null &&
      distance > postData.conditions.radius
    ) {
      sum += postData.priceForDeliveryFix;
    }
  }

  if (postData.deliveryType === DeliveryTypes.FREE_LIMITED_KILOMETER) {
    if (
      postData.conditions?.radius !== undefined &&
      postData.conditions.radius !== null &&
      distance > postData.conditions.radius
    ) {
      sum += postData.priceForDeliveryKm * distance;
    }
  }

  if (postData.deliveryType === DeliveryTypes.PER_KILOMETER) {
    sum += postData.priceForDeliveryKm * distance;
  }

  return Math.round(sum);
};

export interface OrderFormValuesType {
  postId?: number;
  date?: {
    year: number;
    month: number;
    date: number;
  };
  time?: {
    startStamp: number;
    endStamp: number;
  };
  comments?: {
    comment: string;
    eventName: string;
  };
  people?: {
    numPeople: number;
  };
  extras?: ExtraType[];
  items?: {
    numItems: number;
  };
  address?: string[];
  distance?: string;
  userId?: number;
}
