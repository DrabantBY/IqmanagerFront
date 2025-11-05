import * as Yup from 'yup';
import TimeSelectionForm, {
  CalendarDataType,
} from './Forms/TimeSelectionForm/TimeSelectionForm';
import PeopleSelectionForm from './Forms/PeopleSelectionForm/PeopleSelectionForm';

import ItemsSelectionForm from './Forms/ItemsSelectioinForm/ItemsSelectionForm';
import ExtraSelectionForm from './Forms/ExtrasSelectionForm/ExtraSelectionForm';
import DateSelectionForm from './Forms/DateSelectionForm/DateSelectionForm';
import AddressForm from './Forms/AddressForm/AddressForm';
import CommentsForm from './Forms/CommentsForm/CommentsForm';
import ConfirmationForm from './Forms/ConfirmationForm/ConfirmationForm';
import type { PostType } from '@common/types';
import { POST_TYPE_ENUM } from '@common/enums';

export const useGetOrderFormSteps = (
  postData?: PostType.Description,
  calendarData?: CalendarDataType[],
  stepNames?: {
    [key in OrderStepsEnum]: string;
  },
) => {
  if (!postData || !calendarData || !stepNames) return [];

  const neededSteps: OrderStepsEnum[] = (() => {
    const steps: OrderStepsEnum[] = [];
    if (postData.conditions?.askTheDuration) {
      steps.push(OrderStepsEnum.date);
      steps.push(OrderStepsEnum.time);
    }
    steps.push(OrderStepsEnum.address);
    if (postData.conditions?.askTheNumberOfPeople) {
      steps.push(OrderStepsEnum.people);
    }
    if (postData.postType === POST_TYPE_ENUM.PRODUCT) {
      steps.push(OrderStepsEnum.items);
    }
    if (postData.extra?.length > 0) {
      steps.push(OrderStepsEnum.extras);
    }
    steps.push(OrderStepsEnum.comments);
    steps.push(OrderStepsEnum.confirmation);
    return steps;
  })();

  const validationSchemas = getValidationSchemas(postData);

  return [
    {
      step: OrderStepsEnum.date,
      header: stepNames.date,
      validationSchema: validationSchemas.date,
      component: <DateSelectionForm name={'date'} label="Date Selection" />,
    },
    {
      step: OrderStepsEnum.time,
      header: stepNames.time,
      validationSchema: validationSchemas.time,
      component: <TimeSelectionForm />,
    },
    {
      step: OrderStepsEnum.people,
      header: stepNames.people,
      validationSchema: validationSchemas.people,
      component: <PeopleSelectionForm />,
    },
    {
      step: OrderStepsEnum.items,
      header: stepNames.items,
      validationSchema: validationSchemas.items,
      component: <ItemsSelectionForm />,
    },
    {
      step: OrderStepsEnum.extras,
      header: stepNames.extras,
      component: <ExtraSelectionForm postData={postData} />,
    },
    {
      header: stepNames.address,
      validationSchema: validationSchemas.address,
      step: OrderStepsEnum.address,
      component: <AddressForm />,
    },
    {
      header: stepNames.comments,
      step: OrderStepsEnum.comments,
      component: <CommentsForm />,
    },
    {
      header: stepNames.confirmation,
      step: OrderStepsEnum.confirmation,
      component: <ConfirmationForm />,
    },
  ].filter((item) => neededSteps.includes(item.step));
};

enum OrderStepsEnum {
  postId = 'postId',
  date = 'date',
  time = 'time',
  people = 'people',
  items = 'items',
  extras = 'extras',
  comments = 'comments',
  address = 'address',
  confirmation = 'confirmation',
}

const getValidationSchemas = (postData: PostType.Description) => {
  const res: {
    [key in OrderStepsEnum]: Yup.AnySchema;
  } = {
    address: Yup.object().shape({
      address: Yup.array().min(
        postData && postData.conditions?.askForTheAddress ? 1 : 0,
      ),
    }),
    postId: Yup.number(),
    date: Yup.object().shape({
      date: Yup.object().shape({
        year: Yup.string().required('Поле обязательно к заполнению'),
        month: Yup.string().required('Поле обязательно к заполнению'),
        date: Yup.string().required('Поле обязательно к заполнению'),
      }),
    }),
    time: Yup.object().shape({
      time: Yup.object().shape({
        startStamp: Yup.number()
          .required('Поле обязательно к заполнению')
          .min(Number(new Date())),
        endStamp: Yup.number()
          .required('Поле обязательно к заполнению')
          .min(Yup.ref('startStamp')),
      }),
    }),
    people: Yup.object().shape({
      people: Yup.object().shape({
        numPeople: Yup.number()
          .required('Поле обязательно к заполнению')
          .min(
            postData
              ? postData?.conditions?.minPerson
                ? postData?.conditions?.minPerson
                : 0
              : 0,
            'Минимальное значание - 1',
          )
          .max(
            postData
              ? postData?.conditions?.maxPerson
                ? postData?.conditions?.maxPerson
                : Number.MAX_VALUE
              : Number.MAX_VALUE,
          ),
      }),
    }),
    items: Yup.object().shape({
      items: Yup.object().shape({
        numItems: Yup.number()
          .required('Поле обязательно к заполнению')
          .min(1, 'Минимальное значание - 1'),
      }),
    }),
    extras: Yup.array(),
    comments: Yup.object().shape({
      comments: Yup.object().shape({
        comment: Yup.string(),
        eventName: Yup.string(),
      }),
    }),
    confirmation: Yup.mixed(),
  };
  return res;
};
