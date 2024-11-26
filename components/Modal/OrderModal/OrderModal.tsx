import React, { useEffect, useState } from "react";
import { toTitleCase } from "../../../utils/strings/toTitleCase";
import ModalWrapper from "../Components/ModalWrapper";
import { LocalesEnum } from "../LanguageAndLocation/LanguageSelection";
import { FormikStepper } from "../Formik/FormikStepper";
import * as Yup from "yup";
import DateSelectionForm from "./Forms/DateSelectionForm/DateSelectionForm";
import {
  useGetCalendarDataByIdQuery,
  useGetPostByIdQuery,
} from "../../../store/api/iqmApi";
import TimeSelectionForm, {
  CalendarDataType,
} from "./Forms/TimeSelectionForm/TimeSelectionForm";
import PeopleSelectionForm from "./Forms/PeopleSelectionForm/PeopleSelectionForm";
import { useRouter } from "next/router";
import ItemsSelectionForm from "./Forms/ItemsSelectioinForm/ItemsSelectionForm";
import ExtraSelectionForm from "./Forms/ExtrasSelectionForm/ExtraSelectionForm";
import {
  ExtraType,
  ExtraTypesEnum,
  IndividualPost,
  PostTypes,
} from "../../../store/Posts/postByIdSlice";
import CommentsForm from "./Forms/CommentsForm/CommentsForm";
import AddressForm from "./Forms/AddressForm/AddressForm";
import ConfirmationForm, {
  OrderFormValuesType,
} from "./Forms/ConfirmationForm/ConfirmationForm";
import { LoaderSmall } from "../../UI/Loaders/LoaderSmall";
import { useDispatch, useSelector } from "react-redux";
import { AppState } from "../../../store/store";
import { addLSOrderElement } from "../../../hooks/lsBasket/LSBasket";
import {
  addBasketId,
  incrementBasketToggle,
} from "../../../store/HeaderData/headerSlice";
import { toggleModalOn } from "../../../store/Modal/modalSlice";
import { addNotification } from "../../../store/Notifications/notificationsSlice";
import FormikStepComponent from "../Formik/FormikStepComponent";
import { useTranslation } from "next-i18next";

const emailRE =
  /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g;

const phoneRE =
  /(7|8)[-.!?() _@#%^&*]*\(?[- _]*(\d{3}[- _]*\)?([- _]*\d){7}|\d\d[- _]*\d\d[- _]*\)?([- _]*\d){6})/g;

export type FormStepsType = (
  | {
      step: any;
      header: string;
      validationSchema: Yup.AnySchema<any, any, any>;
      component: JSX.Element;
    }
  | {
      step: any;
      header: string;
      component: JSX.Element;
      validationSchema?: undefined;
    }
)[];
type OrderElement = {
  address: string;
  comment: string;
  dateEvent: number;
  duration: number;
  eventTitle: string;
  extra: { title: string; type: ExtraTypesEnum; idRatesAndService: number[] }[];

  idPost: number;
  people: number;
  quantity: number;
};

const NewOrderModal = () => {
  const { t } = useTranslation("modals");
  const locale = useRouter().locale;
  const selectedEventId = useSelector(
    (state: AppState) => state.selectedEvent.id
  );
  const { addOrderElement } = useAddOrder();
  const { editOrder } = useEditOrder();
  const [wait, setWait] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setWait(false);
    }, 400);
    return () => {
      clearTimeout(timer);
    };
  }, []);

  const {
    data: calendarData,
    isLoading,
    error,
  } = useGetCalendarDataByIdQuery(selectedEventId, {
    refetchOnMountOrArgChange: false,
  });
  const {
    data: postData,
    isLoading: postDataLoading,
    error: postDataError,
  } = useGetPostByIdQuery(
    {
      id: selectedEventId,
      language: locale as LocalesEnum,
    },
    { refetchOnMountOrArgChange: false }
  );

  const steps = getSteps(postData, calendarData, {
    address: t("confirm-address"),
    comments: t("order-comment"),
    confirmation: t("order-confirmation"),
    date: t("date"),
    extras: t("services"),
    items: t("number"),
    people: t("number-people"),
    postId: "",
    time: t("time"),
  });
  const modalContent = useSelector((state: AppState) => state.modal.content);

  const initialValues: OrderFormValuesType = {
    postId: selectedEventId,
    ...initialFields,
  };
  return (
    <ModalWrapper shouldBeWide={true} styles="bg-white">
      {(isLoading || postDataLoading || wait) && (
        <div className="min-h-[500px] flex items-center">
          <LoaderSmall />
        </div>
      )}
      {calendarData && postData && !wait && (
        <>
          <div className="w-full text-lg font-medium text-slate-500/70">
            {postData.name}
          </div>
          <FormikStepper
            initialValues={initialValues}
            enableReinitialize={true}
            onSubmit={async (values: OrderFormValuesType) => {
              const filteredTitle = values.comments.eventName
                .replaceAll(emailRE, "***")
                .replaceAll(phoneRE, "***");
              // .replaceAll("\n", " ");
              const filteredComment = values.comments.comment
                .replaceAll(emailRE, "***")
                .replaceAll(phoneRE, "***");
              // .replaceAll("\n", " ");
              const timeOffsetMs = new Date().getTimezoneOffset() * 60 * 1000;
              const orderElement: OrderElement = {
                address: values.address.join("|"),
                comment: filteredComment,
                dateEvent:
                  (values.time.startStamp +
                    (values.time.startStamp ? timeOffsetMs : 0)) /
                  1000,
                duration:
                  (values.time.endStamp - values.time.startStamp) /
                  1000 /
                  60 /
                  60,
                eventTitle: filteredTitle,
                extra: values.extras.map((item) => {
                  return {
                    title: item.title,
                    type: item.type,
                    idRatesAndService: item.ratesAndServices.map((k) => k.id),
                  };
                }),
                idPost: values.postId,
                people: values.people.numPeople,
                quantity: values.items.numItems,
              };
              if (modalContent === "ORDER") {
                await addOrderElement(orderElement);
              } else if (modalContent === "EDIT_ORDER") {
                await editOrder(orderElement);
              }
            }}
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
        </>
      )}
    </ModalWrapper>
  );
};

export default NewOrderModal;

const getSteps = (
  postData: IndividualPost,
  calendarData: CalendarDataType[],
  stepNames: {
    [key in OrderStepsEnum]: string;
  }
) => {
  if (!postData || !calendarData) {
    return [];
  }

  // const { t } = useTranslation("modals");
  const neededSteps = (() => {
    const steps = [];
    if (postData.conditions.askTheDuration) {
      steps.push(OrderStepsEnum.date);
      steps.push(OrderStepsEnum.time);
    }
    steps.push(OrderStepsEnum.address);
    if (postData.conditions.askTheNumberOfPeople) {
      steps.push(OrderStepsEnum.people);
    }
    if (postData.postType === PostTypes.PRODUCT) {
      steps.push(OrderStepsEnum.items);
    }
    if (postData.extra && postData.extra.length > 0) {
      steps.push(OrderStepsEnum.extras);
    }
    steps.push(OrderStepsEnum.comments);
    steps.push(OrderStepsEnum.confirmation);
    return steps;
  })();
  const validationSchemas = getValidationSchemas(postData);
  const steps = [
    {
      step: OrderStepsEnum.date,
      header: stepNames.date,
      validationSchema: validationSchemas.date,
      component: <DateSelectionForm name={"date"} label="Date Selection" />,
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

  return steps;
};

const getValidationSchemas = (postData: IndividualPost) => {
  const res: {
    [key in OrderStepsEnum]: Yup.AnySchema;
  } = {
    address: Yup.object().shape({
      address: Yup.array().min(
        postData && postData.conditions.askForTheAddress ? 1 : 0
      ),
    }),
    postId: Yup.number(),
    date: Yup.object().shape({
      date: Yup.object().shape({
        year: Yup.string().required(),
        month: Yup.string().required(),
        date: Yup.string().required(),
      }),
    }),
    time: Yup.object().shape({
      time: Yup.object().shape({
        startStamp: Yup.number().required().min(Number(new Date())),
        endStamp: Yup.number().required().min(Yup.ref("startStamp")),
      }),
    }),
    people: Yup.object().shape({
      people: Yup.object().shape({
        numPeople: Yup.number()
          .required()
          .min(
            postData
              ? postData?.conditions?.minPerson
                ? postData?.conditions?.minPerson
                : 0
              : 0
          )
          .max(
            postData
              ? postData?.conditions?.maxPerson
                ? postData?.conditions?.maxPerson
                : Number.MAX_VALUE
              : Number.MAX_VALUE
          ),
      }),
    }),
    items: Yup.object().shape({
      items: Yup.object().shape({
        numItems: Yup.number().required().min(1),
      }),
    }),
    extras: Yup.array(),
    comments: Yup.object().shape({
      comments: Yup.object().shape({
        comment: Yup.string(),
        eventName: Yup.string(),
      }),
    }),
    confirmation: undefined,
  };
  return res;
};

const date = {
  year: new Date().getFullYear(),
  month: new Date().getMonth(),
  date: new Date().getDate(),
};

const time = {
  startStamp: 0,
  endStamp: 0,
};

const people = {
  numPeople: 0,
};
const items = {
  numItems: 0,
};
const extras: ExtraType[] = [];
const comments = {
  comment: "",
  eventName: "",
};

const address = [];

export enum DayTypeEnum {
  AVAILABLE,
  NOT_AVAILABLE,
}

export type DateType = {
  date: number;
  month: number;
  year: number;
  weekday: number;
  type: DayTypeEnum;
};
export const getDayInfo = (stamp: Date) => {
  const date = stamp.getDate();
  const month = stamp.getMonth();
  const year = stamp.getFullYear();
  return { date, month, year };
};

export const returnMonthName = (
  year: number,
  month: number,
  loc: LocalesEnum
) => {
  const date = new Date(year, month);
  return toTitleCase(date.toLocaleString(loc, { month: "long" }));
};

const initialFields = {
  date,
  time,
  people,
  items,
  extras,
  comments,
  address,
};

enum OrderStepsEnum {
  postId = "postId",
  date = "date",
  time = "time",
  people = "people",
  items = "items",
  extras = "extras",
  comments = "comments",
  address = "address",
  confirmation = "confirmation",
}

const useAddOrder = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation("modals");
  const header = useSelector((state: AppState) => state.header);
  const dispatch = useDispatch();
  const addLoggedInOrderElement = async (order: OrderElement) => {
    setIsLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/addOrderEl`,
        {
          method: "POST",
          credentials: "include",
          body: JSON.stringify(order),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const data = await res.text();
      if (data === "Successfully") {
        dispatch(addBasketId(order.idPost));
        dispatch(toggleModalOn("ORDER_SUCCESS"));
      } else if (parseInt(data) >= 0) {
        addLSOrderElement(parseInt(data));
        dispatch(addBasketId(parseInt(data)));
        dispatch(toggleModalOn("ORDER_SUCCESS"));
      }
    } catch (error) {
      dispatch(
        addNotification({
          message: t("error"),
          styles: "ERROR",
        })
      );
    }
    setIsLoading(false);
  };
  const addOfflineOrderElement = async (order: OrderElement) => {
    setIsLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/addOrderEl`,
        {
          method: "POST",
          credentials: "include",
          body: JSON.stringify(order),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const data = await res.text();
      if (parseInt(data) >= 0) {
        addLSOrderElement(parseInt(data));
        dispatch(addBasketId(parseInt(data)));
        dispatch(toggleModalOn("ORDER_SUCCESS"));
      }
    } catch (error) {
      dispatch(
        addNotification({
          styles: "ERROR",
          message: t("error"),
        })
      );
    }
    setIsLoading(false);
  };

  // adding to basket results in either "Successfully" response if user is logged in; of "${id}" response if user is not logged in
  const addOrderElement = async (order: OrderElement) => {
    if (isLoading) {
      return;
    }
    if (header.isLoggedIn) {
      await addLoggedInOrderElement(order);
    } else {
      await addOfflineOrderElement(order);
    }
  };

  return { addOrderElement, isLoading };
};

const useEditOrder = () => {
  const orderId = useSelector((state: AppState) => state.selectedEvent.orderId);
  // const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const editOrder = async (order: OrderElement) => {
    // setIsLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/editElOr?id=${orderId}`,
        {
          method: "PATCH",
          credentials: "include",
          body: JSON.stringify(order),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      // const data = await res.text();
      if (res.ok) {
        dispatch(incrementBasketToggle());
        dispatch(toggleModalOn("SUCCESS"));
      }
    } catch (error) {
      dispatch(
        addNotification({
          styles: "ERROR",
          message: "Failed to edit order element",
        })
      );
    }
    // setIsLoading(false);
  };

  return { editOrder };
};
