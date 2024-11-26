import React from "react";
import ModalWrapper from "../Components/ModalWrapper";
import { FormikStepper } from "../Formik/FormikStepper";
import FormikStepComponent from "../Formik/FormikStepComponent";
import RequestModalForm from "./RequestModalForm/RequestModalForm";
import { FormStepsType } from "../OrderModal/OrderModal";
import * as Yup from "yup";
import ModalHeader from "../Components/ModalHeader";
import { PencilAltIcon } from "@heroicons/react/outline";
import { useDispatch } from "react-redux";
import { addNotification } from "../../../store/Notifications/notificationsSlice";
import { useTranslation } from "next-i18next";

enum StepsEnum {
  request_form,
}

const Request = () => {
  const { t } = useTranslation("modals");
  const initialValues = {
    name: "",
    phone: "",
    email: "",
    requestText: "",
    image: "",
  };

  const steps: FormStepsType = [
    {
      component: <RequestModalForm />,
      header: null,
      step: StepsEnum.request_form,
      validationSchema: Yup.object().shape({
        name: Yup.string().required(t("field-required")),
        phone: Yup.string()
          .min(6, t("phone-error"))
          .required(t("field-required")),
        requestText: Yup.string().required(t("field-required")),
        image: Yup.mixed(),
        captchaOk: Yup.bool().isTrue().required(t("field-required")),
      }),
    },
  ];

  const dispatch = useDispatch();

  return (
    <ModalWrapper>
      <ModalHeader title={t("REQUEST")}>
        <PencilAltIcon className="h-8 w-8 " />
      </ModalHeader>
      <FormikStepper
        initialValues={initialValues}
        enableReinitialize={true}
        onSubmit={async (values) => {
          const body = {
            name: values.name,
            phone: values.phone,
            comment: values.requestText,
            file: values.image,
          };
          const formData = new FormData();
          for (const k of Object.entries(body)) {
            formData.append(k[0], k[1]);
          }
          const res = await fetch(`http://localhost:8081/api/requestForm`, {
            method: "POST",

            credentials: "include",
            body: formData,
          });
          if (res.ok) {
            return;
          } else {
            dispatch(
              addNotification({
                styles: "ERROR",
                message: t("error"),
              })
            );
          }
          // console.log(await res.json());
        }}
      >
        {steps.map((step) => (
          <FormikStepComponent
            stepHeader={step.header}
            component={step.component}
            validationSchema={step.validationSchema}
            key={`orderModal-step-${step.step}`}
          />
        ))}
      </FormikStepper>
    </ModalWrapper>
  );
};

export default Request;
