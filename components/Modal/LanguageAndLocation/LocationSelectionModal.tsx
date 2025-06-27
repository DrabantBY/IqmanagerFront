import React from 'react';
import ModalWrapper from '../Components/ModalWrapper';
import * as Yup from 'yup';
import { FormikStepper } from '../Formik/FormikStepper';
import FormikStepComponent from '../Formik/FormikStepComponent';
import FormikAreaSelectionField from '../Formik/Fields/FormikAreaSelectionField';
import { toggleModalOff, toggleModalOn } from '../../../store/Modal/modalSlice';
import { useDispatch } from 'react-redux';
import { useLSLocation } from '../../PAGES/Categories/CategoryCard';
import ModalHeader from '../Components/ModalHeader';
import { FormStepType } from '../PerformerData/model/types/performerDataTypes';
import { geolocationSlice } from '../../../store/Geolocation/geolocationSlice';
import { useTranslation } from 'next-i18next';
import { FormStepsType } from '../OrderModal/OrderFormBase/OrderFormBase';

enum StepsEnum {
  location = 'location',
}

const LocationSelectionModal = () => {
  const { t } = useTranslation('modals');
  const initialValues = {
    country: '',
    region: '',
    city: '',
  };
  const steps: FormStepsType = [LocationSelectionForm()];
  const [, setLocalLocation] = useLSLocation();

  const dispatch = useDispatch();
  return (
    <ModalWrapper max>
      <ModalHeader title={t('location')}></ModalHeader>
      <FormikStepper
        initialValues={initialValues}
        enableReinitialize={true}
        onSubmit={(values) => {
          setLocalLocation({
            country: values.country,
            region: values.region,
            city: values.city,
          });

          dispatch(
            geolocationSlice.actions.setUserRegion({
              location: {
                country: values.country,
                region: values.region,
                city: values.city,
              },
            }),
          );

          // check if language is selected
          const language = 'ru';
          // const language: LSLanguageType = JSON.parse(
          //   localStorage.getItem('lsLanguage'),
          // );
          if (language) {
            dispatch(toggleModalOff());
          } else {
            dispatch(toggleModalOn('LANGUAGE_SELECTION'));
          }
        }}
      >
        {steps.map((step) => (
          <FormikStepComponent
            stepHeader={step.header}
            component={step.component}
            validationSchema={step.validationSchema}
            key={`locationModal-step-${step.step}`}
          />
        ))}
      </FormikStepper>
    </ModalWrapper>
  );
};

export default LocationSelectionModal;

const LocationSelectionForm = () => {
  const { t } = useTranslation('modals');
  const component = (
    <>
      <FormikAreaSelectionField
        cityFieldName="city"
        countryFieldName="country"
        regionFieldName="region"
      />
    </>
  );
  const data: FormStepType = {
    component,
    header: '',
    step: StepsEnum.location,
    validationSchema: Yup.object().shape({
      country: Yup.string().required(t('field-required')),
      region: Yup.string().required(t('field-required')),
      city: Yup.string().required(t('field-required')),
    }),
  };
  return data;
};
