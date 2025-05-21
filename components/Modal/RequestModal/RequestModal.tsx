import React from 'react';
import ModalWrapper from '../Components/ModalWrapper';
import { FormikStepper } from '../Formik/FormikStepper';
import FormikStepComponent from '../Formik/FormikStepComponent';
import RequestModalForm from './RequestModalForm/RequestModalForm';
import * as Yup from 'yup';
import ModalHeader from '../Components/ModalHeader';
import { useDispatch } from 'react-redux';
import { addNotification } from '../../../store/Notifications/notificationsSlice';
import { useTranslation } from 'next-i18next';
import { FormStepsType } from '../OrderModal/OrderContent';
import { toggleModalOff } from '../../../store/Modal/modalSlice';
import { CLIENT_SERVER_BASE } from '../../../consts/url';
import { useDeviceDetect } from '../../../hooks/useDeviceDetect';
import { useAvatarDrawerActions } from '../../Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import { CloseIcon } from '../../UI/Icons';
import { useCancelFormAction } from '../../../hooks/useCancelAvatarDrawer';
import { useAppDispatch } from '../../../store/store';

enum StepsEnum {
  request_form,
}

// todo : TODO captcha isn't working now:
//        1. Need to set up a new API key and set website name
//        2. Need to make sure form is only submitted when captcha is verified
//
const Request = () => {
  const { t } = useTranslation('modals');
  const initialValues = {
    name: '',
    phone: '',
    requestText: '',
    image: '',
    policy: false,
  };

  const steps: FormStepsType = [
    {
      component: <RequestModalForm />,
      header: '',
      step: StepsEnum.request_form,
      validationSchema: Yup.object().shape({
        name: Yup.string().required(t('field-required')),
        phone: Yup.string()
          .min(6, t('phone-error'))
          .required(t('field-required')),
        requestText: Yup.string().required(t('field-required')),
        image: Yup.mixed(),
        policy: Yup.bool().isTrue('Поле обязательно для заполнения').required(t('field-required')),
        captchaOk: Yup.bool().isTrue('Поле обязательно для заполнения').required(t('field-required')),
      }),
    },
  ];

  const dispatch = useAppDispatch();
  const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();
  const { handleCancel } = useCancelFormAction();

  return (
    <ModalWrapper max>
      {isMobile && (
        <CloseIcon
          onClick={handleCancel}
          className="absolute top-[20px] right-[20px] cursor-pointer"
          width={18}
          height={18}
          color="#CCCCCC"
        />
      )}
      <ModalHeader title={t('REQUEST')}></ModalHeader>
      <FormikStepper
        initialValues={initialValues}
        enableReinitialize={true}
        onSubmit={async (values) => {
          const body = {
            name: values.name,
            phone: values.phone,
            comment: values.requestText,
            file: values.image || null,
            dateOrder: new Date().toISOString(),
          };
          const formData = new FormData();
          for (const [key, value] of Object.entries(body)) {
            if (value) {
              formData.append(key, value);
            }
          }
          const res = await fetch(`${CLIENT_SERVER_BASE}/api/requestForm`, {
            method: 'POST',

            credentials: 'include',
            body: formData,
          });
          if (res.ok) {
            if (isMobile) {
              setDrawerChildren(null);
              setIsDrawerOpen(false);
              dispatch(
                addNotification({
                  styles: 'SUCCESS',
                  message: 'Заявка принята! Наш менеджер скоро свяжется с вами',
                }),
              );
            } else {
              dispatch(toggleModalOff());
              dispatch(
                addNotification({
                  styles: 'SUCCESS',
                  message: 'Заявка принята! Наш менеджер скоро свяжется с вами',
                }),
              );
            }
          } else {
            if (isMobile) {
              setDrawerChildren(null);
              setIsDrawerOpen(false);
            }
            dispatch(
              addNotification({
                styles: 'ERROR',
                message: t('error'),
              }),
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
    </ModalWrapper>
  );
};

export default Request;
