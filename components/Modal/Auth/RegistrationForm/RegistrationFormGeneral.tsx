// import LoginIcon from "@heroicons/react/24/outline/LoginIcon";
import clsx from 'clsx';
import { useFormikContext, Field, Formik, Form, FormikValues } from 'formik';
import { useTranslation } from 'next-i18next';
// import Link from 'next/link';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import * as Yup from 'yup';
import {
  CLIENT_SERVER_BASE,
  PERFORMER_SERVER_BASE,
} from '../../../../consts/url';
import { useCancelFormAction } from '../../../../hooks/useCancelAvatarDrawer';
import { useDeviceDetect } from '../../../../hooks/useDeviceDetect';
import { UserRole } from '../../../../store/HeaderData/headerSlice';
import { toggleModalOn } from '../../../../store/Modal/modalSlice';
import { addNotification } from '../../../../store/Notifications/notificationsSlice';
import { useAvatarDrawerActions } from '../../../Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import Button from '../../../UI/Buttons/Button';
import { CloseIcon } from '../../../UI/Icons';
import ModalHeader from '../../Components/ModalHeader';
import ModalWrapper from '../../Components/ModalWrapper';
import CustomFormikPasswordField from '../../Formik/Fields/CustomFormikPasswordField';
import CustomFormikPhoneField from '../../Formik/Fields/CustomFormikPhoneField';
import PerformerRegistrationModalFooter from './PerformerRegistrationModalFooter';
import RegistrationModalFooter from './RegistrationModalFooter';
import { useAppDispatch } from '../../../../store/store';
import AgreementCheckbox from '../../Formik/Fields/CustomFormikCheckbox';

interface RegistrationFormProps {
  isPerformer?: boolean;
  isPasswordReset?: boolean;
}

interface RegistrationFormValues {
  phone: string;
  password: string;
  repeatPassword: string;
  passwordHidden: boolean;
  verificationCode: string;
  codeSent: boolean;
  policy?: boolean;
  contract?: boolean;
}

export const FormikPhoneVerificationField = ({
  isPerformer,
  isPasswordReset = false,
}: RegistrationFormProps) => {
  const { values, setFieldValue } = useFormikContext<RegistrationFormValues>();
  const { t } = useTranslation('modals');
  const dispatch = useAppDispatch();
  const codeSent = values['codeSent'];
  const phone = values['phone'];

  const BASE_URL = isPerformer ? PERFORMER_SERVER_BASE : CLIENT_SERVER_BASE;
  const requestCode = async () => {
    try {
      const url = isPasswordReset
        ? `${BASE_URL}/api/pswdResetCode?p=${encodeURIComponent(phone)}`
        : `${BASE_URL}/api/getCode?p=${encodeURIComponent(phone)}`;

      const res = await fetch(url);
      if (res.ok) {
        setFieldValue('codeSent', true);
      } else {
        if (res.status === 409) {
          dispatch(
            addNotification({
              styles: 'ERROR',
              message: 'Аккаунт с таким номером уже существует.',
            }),
          );
        } else {
          dispatch(
            addNotification({
              message: t('error'),
              styles: 'ERROR',
            }),
          );
        }
      }
    } catch (error) {
      dispatch(
        addNotification({
          message: t('error'),
          styles: 'ERROR',
        }),
      );
    }
  };

  return (
    <div className="animate-fadein inputWrapper mb-[18px]">
      <label className="inputLabel w-max">
        {codeSent ? t('enter-sms-code') : t('confirm-phone')}
      </label>
      {codeSent && (
        <Field
          type="text"
          name="verificationCode"
          className={clsx('inputModal', 'inputContainer', 'px-2 outline-none')}
        />
      )}
      {!codeSent && (
        <Button
          style="FANCY"
          type="button"
          fullwidth
          disabled={codeSent}
          onClick={requestCode}
          title={t('request-sms')}
        />
      )}
      {/* </div> */}
    </div>
  );
};

const RegistrationFormGeneral = () => {
  const dispatch = useAppDispatch();
  const [selectedRole, setSelectedRole] = useState<UserRole>('ROLE_USER');
  const isClient = selectedRole === 'ROLE_USER';
  const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();
  const { handleCancel } = useCancelFormAction();

  const initialValues: RegistrationFormValues = {
    phone: '',
    password: '',
    repeatPassword: '',
    passwordHidden: true,
    verificationCode: '',
    codeSent: false,
    policy: false,
    contract: false,
  };
  

  const { t } = useTranslation('modals');

  const [registerError, setRegisterError] = useState('');

  const handleSubmit = async (values: FormikValues) => {
    const BASE_URL =
      selectedRole === 'ROLE_USER' ? CLIENT_SERVER_BASE : PERFORMER_SERVER_BASE;
    const reqBody =
      selectedRole === 'ROLE_USER'
        ? {
            username: values.phone,
            password: values.password.trim(),
            code: values.verificationCode,
          }
        : {
            phone: values.phone,
            password: values.password.trim(),
            code: values.verificationCode,
          };
    try {
      const res = await fetch(`${BASE_URL}/api/register/`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reqBody),
      });
      if (res.ok && !isMobile) {
        dispatch(toggleModalOn('SUCCESS'));
        setTimeout(() => dispatch(toggleModalOn('LOGIN')), 1000);
      } else if (res.ok && isMobile) {
        setIsDrawerOpen(true);
        setDrawerChildren('LOGIN');
      } else {
        if (isMobile) {
          setIsDrawerOpen(false);
        }
        setRegisterError(t('registration-fail'));
        dispatch(
          addNotification({
            styles: 'ERROR',
            message: t('registration-fail'),
          }),
        );
      }
    } catch (error) {
      if (isMobile) {
        setIsDrawerOpen(false);
      }
      dispatch(
        addNotification({
          styles: 'ERROR',
          message: t('connection-error'),
        }),
      );
      setRegisterError(t('connection-error'));
    }
  };

  return (
    <ModalWrapper shouldBeWide={false} styles="bg-white">
      {isMobile && (
        <CloseIcon
          onClick={handleCancel}
          className="absolute top-[20px] right-[20px] cursor-pointer"
          width={18}
          height={18}
          color="#CCCCCC"
        />
      )}
      <ModalHeader title={'Регистрация'}></ModalHeader>
      <Formik<RegistrationFormValues>
        initialValues={initialValues}
        onSubmit={handleSubmit}
        validationSchema={Yup.object().shape({
          phone: Yup.string()
            .required(t('field-required'))
            .min(6, t('phone-error')),
          password: Yup.string()
            .min(8, t('register-password-min'))
            // .matches(/[a-zA-Z]/, "")
            .required(t('field-required')),
          repeatPassword: Yup.string()
            .min(8, '')
            // .matches(/[a-zA-Z]/)
            .required(t('field-required'))
            .oneOf([Yup.ref('password'), ''], t('passwords-not-same')),
          verificationCode: Yup.string().required(t('field-required')),
          codeSent: Yup.bool().required(t('field-required')).isTrue(),
          passwordHidden: Yup.bool(),
          policy: Yup.boolean()
            .oneOf([true], 'Политика обязательна для заполнения')
            .required('Политика обязательна для заполнения'),
            contract:
            selectedRole === 'ROLE_USER'
              ? Yup.boolean()
                  .oneOf([true], 'Необходимо принять договор-оферту')
                  .required()
              : Yup.boolean(),
        })}
      >
        {({ values }) => {
          return (
            <>
              {/* {JSON.stringify(values, null, 2)} */}
              {registerError && (
                <div className="w-full h-auto p-4 bg-red-500/80 mb-4 rounded flex items-center justify-center">
                  <div className="text-white font-medium">{registerError}</div>
                </div>
              )}
              <Form className="w-full animate-fadein">
                <div
                  role="group"
                  aria-labelledby="role-selection"
                  className="mb-4 flex justify-center gap-10 text-sm font-medium"
                >
                  <label className="flex gap-3 items-center cursor-pointer text text-sm">
                    <input
                      type="radio"
                      name="role"
                      value="ROLE_USER"
                      checked={selectedRole === 'ROLE_USER'}
                      onChange={() => setSelectedRole('ROLE_USER')}
                    />
                    Заказчик
                  </label>
                  <label className="flex gap-3 items-center cursor-pointer text text-sm">
                    <input
                      type="radio"
                      name="role"
                      value="ROLE_PERFORMER"
                      checked={selectedRole === 'ROLE_PERFORMER'}
                      onChange={() => setSelectedRole('ROLE_PERFORMER')}
                    />
                    Исполнитель
                  </label>
                </div>
                <Field
                  component={CustomFormikPhoneField}
                  name={'phone'}
                  label={'Телефон'}
                  disabled={values.codeSent}
                />
                <Field
                  component={CustomFormikPasswordField}
                  showPasswordFieldName={'showPassword'}
                  showIndicator={false}
                  name={'password'}
                  label={t('password')}
                  disabled={values.codeSent}
                />
                <Field
                  component={CustomFormikPasswordField}
                  showPasswordFieldName={'showPassword'}
                  hideControls={true}
                  showIndicator={false}
                  name={'repeatPassword'}
                  label={t('repeat-password')}
                  disabled={values.codeSent}
                />
                {values.password &&
                  values.repeatPassword &&
                  values.phone &&
                  values.password === values.repeatPassword && (
                    <FormikPhoneVerificationField
                      isPerformer={selectedRole === 'ROLE_PERFORMER'}
                    />
                  )}
                {/* <Field
                  component={CustomFormikCheckbox}
                  label={`Я ознакомился(ась) с `}
                  name={'policy'}
                  href="/privacy-policy"
                /> */}
                <AgreementCheckbox
                  name="policy"
                  label="Ознакомлен(а) с"
                  linkHref="/privacy-policy"
                  linkText="Политикой конфиденциальности"
                  afterLink="и согласен(на) на обработку персональных данных"
                />
                {isClient && (
                  <AgreementCheckbox
                    name="contract"
                    label="Я принимаю"
                    linkHref="/contract"
                    linkText="условия публичного договора-оферты"
                  />
                )}
                {selectedRole === 'ROLE_USER' ? (
                  <RegistrationModalFooter />
                ) : (
                  <PerformerRegistrationModalFooter />
                )}
              </Form>
            </>
          );
        }}
      </Formik>
    </ModalWrapper>
  );
};

export default RegistrationFormGeneral;
