import { LoginIcon } from "@heroicons/react/outline";
import { useFormikContext, Field, Formik, Form } from "formik";
import { useTranslation } from "next-i18next";
import { useState } from "react";
import { useDispatch } from "react-redux";
import * as Yup from "yup";
import { toggleModalOn } from "../../../../store/Modal/modalSlice";
import { addNotification } from "../../../../store/Notifications/notificationsSlice";
import ModalHeader from "../../Components/ModalHeader";
import ModalWrapper from "../../Components/ModalWrapper";
import CustomFormikPasswordField from "../../Formik/Fields/CustomFormikPasswordField";
import CustomFormikPhoneField from "../../Formik/Fields/CustomFormikPhoneField";
import RegistrationModalFooter from "./RegistrationModalFooter";

export const FormikPhoneVerificationField = () => {
  const { values, setFieldValue } = useFormikContext();
  const { t } = useTranslation("modals");
  const dispatch = useDispatch();
  const codeSent = values["codeSent"];
  const phone = values["phone"];
  const requestCode = async () => {
    try {
      const res = await fetch(
        `${
          process.env.NEXT_PUBLIC_SERVER_BASE
        }/api/getCode?p=${encodeURIComponent(phone)}`
      );
      if (res.ok) {
        setFieldValue("codeSent", true);
      } else {
        dispatch(
          addNotification({
            message: t("error"),
            styles: "ERROR",
          })
        );
      }
    } catch (error) {
      dispatch(
        addNotification({
          message: t("error"),
          styles: "ERROR",
        })
      );
    }
  };

  return (
    <div className="w-full flex flex-col items-start mb-3">
      <label className="mb-2 text-sm w-full text-left">
        {codeSent ? t("enter-sms-code") : t("confirm-phone")}
      </label>
      <div className="w-full  h-auto flex flex-col md:flex-row justify-between md:space-x-3 ">
        {codeSent && (
          <Field
            type="text"
            name="verificationCode"
            className="w-full mb-2 md:mb-0 bg-slate-50 h-10 rounded-sm shrink-0 ring-1 ring-slate-300/90 outline-none px-3"
          />
        )}
        {!codeSent && (
          <button
            onClick={requestCode}
            disabled={codeSent}
            type="button"
            className={`btn-secondary w-full my-2`}
          >
            {t("request-sms")}
          </button>
        )}
      </div>
    </div>
  );
};

const RegistrationForm = () => {
  const dispatch = useDispatch();

  const initialValues = {
    phone: "",
    password: "",
    repeatPassword: "",
    passwordHidden: true,
    verificationCode: "",
    codeSent: false,
  };

  const { t } = useTranslation("modals");
  const [registerError, setRegisterError] = useState("");
  const handleSubmit = async (values: any) => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/register/`,
        {
          method: "post",
          credentials: "include",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: values.phone,
            password: values.password,
            code: values.verificationCode,
          }),
        }
      );
      if (res.ok) {
        dispatch(toggleModalOn("SUCCESS"));
        setTimeout(() => dispatch(toggleModalOn("LOGIN")), 1000);
      } else {
        dispatch(
          addNotification({
            styles: "ERROR",
            message: t("registration-fail"),
          })
        );
      }
    } catch (error) {
      dispatch(
        addNotification({
          styles: "ERROR",
          message: t("registration-fail"),
        })
      );
    }
  };

  return (
    <ModalWrapper shouldBeWide={false}>
      <ModalHeader styles="uppercase" title={t("REGISTRATION")}>
        <LoginIcon className="relative h-8 w-8 ml-2" />
      </ModalHeader>
      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
        validationSchema={Yup.object().shape({
          phone: Yup.string()
            .required(t("field-required"))
            .min(6, t("phone-error")),
          password: Yup.string()
            .min(8, t("register-password-min"))
            // .matches(/[a-zA-Z]/, "")
            .required(t("field-required")),
          repeatPassword: Yup.string()
            .min(8, "")
            // .matches(/[a-zA-Z]/)
            .required(t("field-required"))
            .oneOf([Yup.ref("password"), "", null], t("passwords-not-same")),
          verificationCode: Yup.string().required(t("field-required")),
          codeSent: Yup.bool().required(t("field-required")).isTrue(),
          passwordHidden: Yup.bool(),
        })}
      >
        {({ errors, values, setFieldError }) => {
          return (
            <>
              {/* {JSON.stringify(values, null, 2)} */}
              {registerError && (
                <div className="w-full h-auto p-4 bg-red-500/80 mb-4 rounded flex items-center justify-center">
                  <div className="text-white font-medium">{registerError}</div>
                </div>
              )}
              <Form className="w-full">
                <Field
                  component={CustomFormikPhoneField}
                  name={"phone"}
                  label={t("phone")}
                  disabled={values.codeReceived}
                />
                <Field
                  component={CustomFormikPasswordField}
                  showPasswordFieldName={"showPassword"}
                  showIndicator={true}
                  name={"password"}
                  label={t("password")}
                  disabled={values.codeReceived}
                />
                <Field
                  component={CustomFormikPasswordField}
                  showPasswordFieldName={"showPassword"}
                  hideControls={true}
                  showIndicator={true}
                  name={"repeatPassword"}
                  label={t("repeat-password")}
                  disabled={values.codeReceived}
                />
                {values.password &&
                  values.repeatPassword &&
                  values.phone &&
                  values.password === values.repeatPassword && (
                    <FormikPhoneVerificationField />
                  )}
                <RegistrationModalFooter />
              </Form>
            </>
          );
        }}
      </Formik>
    </ModalWrapper>
  );
};

export default RegistrationForm;
