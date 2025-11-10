import clsx from 'clsx';
import { Children, ReactElement, useState } from 'react';
import { Form, Formik, FormikConfig, FormikValues } from 'formik';

import Button from '../../UI/Buttons/Button';
import ModalFooter from '../Components/ModalFooter';
import FormProgressBar from './FormProgressBar';

type FormikStepperProps = FormikConfig<FormikValues> & {
  resetToFirstStep?: boolean;
  children: ReactElement | ReactElement[];
};

export function FormikStepper({
  children,
  resetToFirstStep,
  ...props
}: FormikStepperProps) {
  const [step, setStep] = useState(0);

  const childrenArray = Children.toArray(children) as ReactElement[];
  const currentChild = childrenArray[step] as ReactElement<{
    stepHeader?: string;
    validationSchema: any;
  }>;

  function isLastStep() {
    return step === childrenArray.length - 1;
  }

  // @ts-ignore
  return (
    <>
      <Formik
        {...props}
        validationSchema={currentChild?.props.validationSchema}
        onSubmit={async (values, helpers) => {
          if (isLastStep()) {
            await props.onSubmit(values, helpers);
            isLastStep() && resetToFirstStep && setStep(0);
          } else {
            setStep((s) => s + 1);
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

              {currentChild?.props.stepHeader && (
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
                    title="Назад"
                    overwriteBtnStyle="w-[50%]"
                  />

                  {isLastStep() ? (
                    <Button
                      style="FANCY"
                      disabled={!isValid}
                      isLoading={isSubmitting}
                      title="Подтвердить"
                      type="submit"
                      overwriteBtnStyle="w-[50%]"
                    />
                  ) : (
                    <Button
                      title="Далее"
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
    </>
  );
}
