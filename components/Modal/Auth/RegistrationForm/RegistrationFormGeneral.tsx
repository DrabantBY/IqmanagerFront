import Link from 'next/link';
import { useState, useCallback } from 'react';

import * as Yup from 'yup';

import { useFormikContext, Field, Formik, Form, FormikValues } from 'formik';

import { ConfirmCheckbox } from '@common/ui';

import clsx from 'clsx';

import { CLIENT_SERVER_BASE, PERFORMER_SERVER_BASE } from 'consts/url';

import { SmsBtn } from '@auth/components';

import { useCancelFormAction } from 'hooks/useCancelAvatarDrawer';
import { useDeviceDetect } from 'hooks/useDeviceDetect';

import { useAppDispatch } from 'store/store';
import { UserRole } from 'store/HeaderData/headerSlice';
import { toggleModalOn } from 'store/Modal/modalSlice';
import { addNotification } from 'store/Notifications/notificationsSlice';

import PerformerRegistrationModalFooter from './PerformerRegistrationModalFooter';
import RegistrationModalFooter from './RegistrationModalFooter';

import { useAvatarDrawerActions } from '../../../Layout/AvatarDropdown/model/slice/avatarDrawerSlice';

import CustomFormikPasswordField from '../../Formik/Fields/CustomFormikPasswordField';
import CustomFormikPhoneField from '../../Formik/Fields/CustomFormikPhoneField';

import ModalHeader from '../../Components/ModalHeader';
import ModalWrapper from '../../Components/ModalWrapper';
import { CloseIcon } from '../../../UI/Icons';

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

  const callback = useCallback(() => {
    setFieldValue('codeSent', true);
  }, []);

  return (
    <div className="animate-fadein inputWrapper mb-[18px]">
      <label className="inputLabel w-max">
        {values['codeSent']
          ? 'Введите код из смс'
          : 'Подтвердите номер телефона'}
      </label>
      {values['codeSent'] && (
        <Field
          type="text"
          name="verificationCode"
          className={clsx('inputModal', 'inputContainer', 'px-2 outline-none')}
        />
      )}

      {values['codeSent'] ? null : (
        <SmsBtn
          phone={encodeURIComponent(values['phone'])}
          callback={callback}
          isReset={isPasswordReset}
          isPerformer={isPerformer}
        />
      )}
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
        setRegisterError('Не удалось зарегистрироваться');
        dispatch(
          addNotification({
            styles: 'ERROR',
            message: 'Не удалось зарегистрироваться',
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
          message: 'Ошибка подключения',
        }),
      );
      setRegisterError('Ошибка подключения');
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
            .required('Поле обязательно к заполнению')
            .length(12, 'Формат номера телефона неверен'),
          password: Yup.string()
            .min(8, 'Минимальная длина пароля - 8 символов')
            .required('Поле обязательно к заполнению'),
          repeatPassword: Yup.string()
            .min(8, '')
            .required('Поле обязательно к заполнению')
            .oneOf([Yup.ref('password'), ''], 'Пароли должны совпадать'),
          verificationCode: Yup.string().required(
            'Поле обязательно к заполнению',
          ),
          codeSent: Yup.bool()
            .required('Поле обязательно к заполнению')
            .isTrue(),
          passwordHidden: Yup.bool(),
          policy: Yup.boolean()
            .oneOf(
              [true],
              'Необходимо ознакомиться с политикой конфиденциальности',
            )
            .required('Необходимо ознакомиться с политикой конфиденциальности'),
          contract:
            selectedRole === 'ROLE_USER'
              ? Yup.boolean()
                  .oneOf(
                    [true],
                    'Необходимо принять условия публичного договора-оферты',
                  )
                  .required(
                    'Необходимо принять условия публичного договора-оферты',
                  )
              : Yup.boolean(),
        })}
      >
        {({ values }) => {
          return (
            <>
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
                  showPasswordFieldName="showPassword"
                  showIndicator={false}
                  name="password"
                  label="Пароль"
                  disabled={values.codeSent}
                />
                <Field
                  component={CustomFormikPasswordField}
                  showPasswordFieldName="showPassword"
                  hideControls={true}
                  showIndicator={false}
                  name="repeatPassword"
                  label="Повторите пароль"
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
                <ConfirmCheckbox name="policy">
                  Ознакомлен(а) с&nbsp;
                  <Link href="/privacy-policy" target="_blank">
                    Политикой конфиденциальности
                  </Link>
                  &nbsp;и даю согласие на обработку моих персональных данных
                </ConfirmCheckbox>
                {isClient ? (
                  <ConfirmCheckbox name="contract">
                    Принимаю условия&nbsp;
                    <Link href="/contract" target="_blank">
                      Публичного договора-оферты
                    </Link>
                  </ConfirmCheckbox>
                ) : null}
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
