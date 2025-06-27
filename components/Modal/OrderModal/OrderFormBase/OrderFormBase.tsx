import {
  FC,
  useEffect,
  useState,
  useMemo,
} from 'react'; 
import { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { SerializedError }    from '@reduxjs/toolkit';
import ErrorContainer from 'components/UI/Errors/ErrorContainer';
import { LoaderSmall } from 'components/UI/Loaders/LoaderSmall';
import FormikStepComponent from 'components/Modal/Formik/FormikStepComponent';
import { FormikStepper } from 'components/Modal/Formik/FormikStepper';
import clsx from 'clsx';
import * as Yup from 'yup';
import { OrderFormValuesType } from '../Forms/ConfirmationForm/ConfirmationForm';
import { IndividualPost } from 'store/Posts/postByIdSlice';
import { CalendarDataType } from '../Forms/TimeSelectionForm/TimeSelectionForm';

export interface OrderFormBaseProps {
  steps: FormStepsType;
  onSubmit: (values: OrderFormValuesType) => Promise<void>;
  postData: IndividualPost;
  calendarData: CalendarDataType[];
  fullWidth: boolean;
  postError: FetchBaseQueryError | SerializedError | undefined;
}

export const OrderFormBase: FC<OrderFormBaseProps> = ({
  steps,
  onSubmit,
  postData,
  calendarData,
  fullWidth = false,
  postError,
}) => {
  const [wait, setWait] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setWait(false), 400);
    return () => clearTimeout(timer);
  }, []);


  const initialValues = useMemo<OrderFormValuesType>(
    () => ({
      postId: postData.id,
      ...initialFields,
    }),
    [postData.id],
  );

  if (postError)
    return <ErrorContainer title="Не удалось загрузить информацию о событии" />;

  if (!postData || !calendarData || wait)
    return <LoaderSmall />;

  return (
    <div className={clsx({ 'w-full': fullWidth }, 'flex flex-col gap-y-2 items-center')}>
      <div className="boldText mb-6">{postData.name}</div>

      <FormikStepper 
        initialValues={initialValues} 
        onSubmit={onSubmit} 
        enableReinitialize={true}
      >
        {steps.map((step) => (
          <FormikStepComponent
          component={step.component}
          stepHeader={step.header}
          validationSchema={step.validationSchema}
          key={`orderModal-step-${step.step}`}
        />
        ))}
      </FormikStepper>
    </div>
  );
}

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
)[]