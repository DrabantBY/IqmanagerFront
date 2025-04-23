import clsx from 'clsx';
import { Form, Formik, FormikConfig, FormikValues } from 'formik';
import { useTranslation } from 'next-i18next';
import React, { useState } from 'react';
import Button from '../../UI/Buttons/Button';
import ModalFooter from '../Components/ModalFooter';
import FormProgressBar from './FormProgressBar';

type FormikStepperProps = FormikConfig<FormikValues> & {
  resetToFirstStep?: boolean;
  children: React.ReactElement | React.ReactElement[];
};


export function FormikStepper({
  children,
  resetToFirstStep,
  ...props
}: FormikStepperProps) {
  const childrenArray = React.Children.toArray(
    children,
  ) as React.ReactElement[];
  const { t } = useTranslation('modals');
  const [step, setStep] = useState(0);
  const currentChild = childrenArray[step];
  const [, setCompleted] = useState(false);
  function isLastStep() {
    return step === childrenArray.length - 1;
  }

  return (
    <Formik
      {...props}
      validationSchema={currentChild.props.validationSchema}
      onSubmit={async (values, helpers) => {
        if (isLastStep()) {
          setCompleted(true);
          await props.onSubmit(values, helpers);
          isLastStep() && resetToFirstStep && setStep(0);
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
      {({ isSubmitting, errors, isValid, setFieldError }) => {
        return (
          <Form
            autoComplete="off"
            className="w-full animate-fadein"
            role="form"
            encType="multipart/form-data"
          >
            {childrenArray.length > 1 && (
              <FormProgressBar
                currentStep={step}
                numSteps={childrenArray.length}
              />
            )}
            {currentChild.props.stepHeader && (
              <h2 className="mb-6 boldText text-center">
                {currentChild.props.stepHeader}
              </h2>
            )}
            {currentChild}
            <ModalFooter>
              <div
                className={clsx(
                  step === 0
                    ? 'flex justify-center gap-x-2 items-center'
                    : 'flex justify-between gap-x-2',
                  'py-3',
                )}
              >
                <Button
                  onClick={() => {
                    if (step >= 1) {
                      setStep((step) => step - 1);
                    }
                    for (const key of Object.keys(errors)) {
                      setFieldError(key, undefined);
                    }
                  }}
                  disabled={step === 0}
                  type="button"
                  style="FANCY"
                  title={t('back')}
                  overwriteBtnStyle="w-[50%]"
                />

                {isLastStep() ? (
                  <Button
                    style="FANCY"
                    disabled={!isValid}
                    isLoading={isSubmitting}
                    title={t('confirm')}
                    type="submit"
                    overwriteBtnStyle="w-[50%]"
                  />
                ) : (
                  <Button
                    title={t('next-btn')}
                    style="FANCY"
                    disabled={!isValid}
                    type="submit"
                    overwriteBtnStyle="w-[50%]"
                  />
                )}
              </div>
            </ModalFooter>
          </Form>
        );
      }}
    </Formik>
  );
}
