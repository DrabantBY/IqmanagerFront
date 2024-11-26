import { KeyIcon } from "@heroicons/react/outline";
import { Formik, Form, Field } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { toggleModalOn } from "../../../../store/Modal/modalSlice";
import { addNotification } from "../../../../store/Notifications/notificationsSlice";
import ModalHeader from "../../Components/ModalHeader";
import ModalWrapper from "../../Components/ModalWrapper";
import CustomFormikPasswordField from "../../Formik/Fields/CustomFormikPasswordField";
import CustomFormikPhoneField from "../../Formik/Fields/CustomFormikPhoneField";
import { FormikPhoneVerificationField } from "../RegistrationForm/RegistrationForm";
import ResetPasswordModalFooter from "./ResetPasswordModalFooter";
import * as Yup from "yup";
import { AppState } from "../../../../store/store";
import { useTranslation } from "next-i18next";

const ResetPassword = ({ showFooter = true, showHeader = true }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation("modals");
  const modal = useSelector((state: AppState) => state.modal);
  const initialValues = {
    phone: "",
    password: "",
    repeatPassword: "",
    codeSent: false,
    verificationCode: "",
    passwordHidden: false,
  };
  // const { resetForm } = useFormikContext();
  const handleSubmit = async (values) => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/passwordReset`,
        {
          method: "POST",
          credentials: "include",
          headers: {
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
        if (modal.open) {
          setTimeout(() => dispatch(toggleModalOn("LOGIN")), 1000);
        }
      } else {
        dispatch(
          addNotification({
            message: t("pass-reset-fail"),
            styles: "ERROR",
          })
        );
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <ModalWrapper shouldBeWide={true}>
      {showHeader && (
        <ModalHeader title={t("RESET-PASSWORD")}>
          <KeyIcon className="h-7 w-7" />
        </ModalHeader>
      )}
      <div className="max-w-sm">
        <Formik
          initialValues={initialValues}
          onSubmit={handleSubmit}
          validationSchema={Yup.object().shape({
            phone: Yup.string()
              .required(t("field-required"))
              .min(6, t("phone-error")),
            password: Yup.string()
              .min(8, t("register-password-min"))
              // .matches(/[a-zA-Z]/)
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
          {({ errors, values, setFieldError, resetForm }) => {
            return (
              <>
                {/* {JSON.stringify(values, null, 2)} */}
                {/* {registerError && (
                <div className="w-full h-auto p-4 bg-red-500/80 mb-4 rounded flex items-center justify-center">
                  <div className="text-white font-medium">{registerError}</div>
                </div>
              )} */}
                <Form className="w-full">
                  {/* {JSON.stringify(values, null, 2)} */}
                  <Field
                    component={CustomFormikPhoneField}
                    name={"phone"}
                    label={t("phone")}
                    disabled={values.codeSent}
                  />
                  {values.phone && <FormikPhoneVerificationField />}
                  {values.codeSent && (
                    <>
                      <Field
                        component={CustomFormikPasswordField}
                        showPasswordFieldName={"showPassword"}
                        showIndicator={true}
                        name={"password"}
                        label={t("password")}
                        // disabled={values.codeSent}
                      />
                      <Field
                        component={CustomFormikPasswordField}
                        showPasswordFieldName={"showPassword"}
                        hideControls={true}
                        showIndicator={true}
                        name={"repeatPassword"}
                        label={t("repeat-password")}
                        // disabled={values.codeSent}
                      />
                    </>
                  )}
                  <ResetPasswordModalFooter showFooter={showFooter} />
                </Form>
              </>
            );
          }}
        </Formik>
      </div>
    </ModalWrapper>
  );
};

export default ResetPassword;
