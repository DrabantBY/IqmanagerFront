import { LoginIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import { fetchHeaderData } from "../../../../store/HeaderData/headerSlice";
import { toggleModalOn } from "../../../../store/Modal/modalSlice";
import { addNotification } from "../../../../store/Notifications/notificationsSlice";
import ModalHeader from "../../Components/ModalHeader";
import ModalWrapper from "../../Components/ModalWrapper";
import FormikStepComponent from "../../Formik/FormikStepComponent";
import { FormikStepper } from "../../Formik/FormikStepper";
import { FormStepsType } from "../../OrderModal/OrderModal";
import PersonalDataForm from "./PersonalDataForm/PersonalDataForm";

const ProceedRegistrationForm = () => {
  const initialValues = {
    firstName: "",
    secondName: "",
    email: "",
    socialLink: "",
    country: "",
    region: "",
    city: "",
  };

  enum StepsEnum {
    personal_data = "personal_data",
  }
  const { t } = useTranslation("modals");

  const steps: FormStepsType = [
    {
      component: <PersonalDataForm />,
      header: null,
      step: StepsEnum.personal_data,
      validationSchema: Yup.object().shape({
        firstName: Yup.string().required(t("field-required")),
        secondName: Yup.string().required(t("field-required")),
        email: Yup.string().email().required(t("field-required")),
        socialLink: Yup.string().url(null),
        country: Yup.string().required(t("field-required")),
        region: Yup.string().required(t("field-required")),
        city: Yup.string().required(t("field-required")),
      }),
    },
  ];

  const dispatch = useDispatch();

  return (
    <ModalWrapper shouldBeWide={false} styles="bg-white">
      <>
        <ModalHeader title={t("personal-data")}>
          <LoginIcon className="h-8 w-8" />
        </ModalHeader>
        <FormikStepper
          initialValues={initialValues}
          enableReinitialize={true}
          onSubmit={async (values) => {
            const data = {
              name: values.firstName,
              lastName: values.secondName,
              email: values.email,
              web: values.socialLink,
              country: values.country,
              region: values.region,
              city: values.city,
            };
            const res = await fetch(
              `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/addData/`,
              {
                headers: {
                  "Content-Type": "application/json",
                },
                method: "POST",
                credentials: "include",
                body: JSON.stringify(data),
              }
            );
            if (res.ok) {
              dispatch(fetchHeaderData());
              dispatch(toggleModalOn("SUCCESS"));
            } else {
              dispatch(
                addNotification({
                  styles: "ERROR",
                  message: t("error"),
                })
              );
            }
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
      </>
    </ModalWrapper>
  );
};

export default ProceedRegistrationForm;
