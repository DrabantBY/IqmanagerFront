import { Form, Formik, FormikConfig, FormikValues } from "formik";
import { useTranslation } from "next-i18next";
import React, { useState } from "react";
import FancyBtn from "../../UI/Buttons/FancyBtn";
import ModalFooter from "../Components/ModalFooter";
import FormProgressBar from "./FormProgressBar";

export function FormikStepper({
  children,
  ...props
}: FormikConfig<FormikValues>) {
  const childrenArray = React.Children.toArray(
    children
  ) as React.ReactElement[];
  const { t } = useTranslation("modals");
  const [step, setStep] = useState(0);
  const currentChild = childrenArray[step];
  const [completed, setCompleted] = useState(false);
  function isLastStep() {
    return step === childrenArray.length - 1;
  }

  return (
    <Formik
      {...props}
      validationSchema={currentChild.props.validationSchema}
      onSubmit={async (values, helpers) => {
        if (isLastStep()) {
          await props.onSubmit(values, helpers);
          setCompleted(true);
        } else {
          setStep((s) => s + 1);
          // the next line was not covered in the youtube video
          //
          // If you have multiple fields on the same step
          // we will see they show the validation error all at the same time after the first step!
          //
          // If you want to keep that behaviour, then, comment the next line :)
          // If you want the second/third/fourth/etc steps with the same behaviour
          //    as the first step regarding validation errors, then the next line is for you! =)
          //
          // In the example of the video, it doesn't make any difference, because we only
          //    have one field with validation in the second step :)
          helpers.setTouched({});
        }
      }}
    >
      {({
        isSubmitting,
        values,
        errors,
        isValid,
        setTouched,
        setFieldError,
        setFieldTouched,
      }) => {
        return (
          <Form
            autoComplete="off"
            className="w-full animate-fadein px-4 pt-6"
            role="form"
          >
            {childrenArray.length > 1 && (
              <FormProgressBar
                currentStep={step}
                numSteps={childrenArray.length}
              />
            )}
            {currentChild.props.stepHeader && (
              <h2 className="mb-6 text-2xl font-medium">
                {currentChild.props.stepHeader}
              </h2>
            )}
            {currentChild}
            <ModalFooter>
              <div className="flex justify-between">
                <button
                  onClick={() => {
                    if (step >= 1) {
                      setStep((step) => step - 1);
                    }
                    for (const key of Object.keys(errors)) {
                      console.log(key);
                      setFieldError(key, undefined);
                    }
                  }}
                  className={`btn-secondary ${
                    step === 0 ? "opacity-0 pointer-events-none" : ""
                  }`}
                  type="button"
                >
                  {t("back")}
                </button>
                {isLastStep() ? (
                  <div>
                    <FancyBtn
                      disabled={!isValid}
                      isLoading={isSubmitting}
                      title={t("confirm")}
                      type="submit"
                    />
                  </div>
                ) : (
                  <button
                    disabled={!isValid}
                    className={`btn-primary bg-blue-500 ${
                      !isValid ? "opacity-50 pointer-events-none" : ""
                    }`}
                    type="submit"
                  >
                    {t("next-btn")}
                  </button>
                )}
              </div>
            </ModalFooter>
            {/* {JSON.stringify(values, null, "\t")}
            {JSON.stringify(errors, null, "\t")} */}
            {/* {JSON.stringify(isValid, null, "\t")} */}
          </Form>
        );
      }}
    </Formik>
  );
}
