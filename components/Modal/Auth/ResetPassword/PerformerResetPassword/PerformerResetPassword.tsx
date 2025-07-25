import { Formik, Form, Field, FormikValues } from 'formik';
import { useSelector } from 'react-redux';
import { toggleModalOn } from '../../../../../store/Modal/modalSlice';
import { addNotification } from '../../../../../store/Notifications/notificationsSlice';
import ModalHeader from '../../../Components/ModalHeader';
import ModalWrapper from '../../../Components/ModalWrapper';
import CustomFormikPasswordField from '../../../Formik/Fields/CustomFormikPasswordField';
import CustomFormikPhoneField from '../../../Formik/Fields/CustomFormikPhoneField';
import ResetPasswordModalFooter from './PerformerResetPasswordModalFooter';
import * as Yup from 'yup';

import { phoneRegExp } from '../../../../../consts/regex';
import { useDeviceDetect } from '../../../../../hooks/useDeviceDetect';
import { useAvatarDrawerActions } from '../../../../Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import { PERFORMER_SERVER_BASE } from '../../../../../consts/url';
import { AppState, useAppDispatch } from '../../../../../store/store';
import { useCancelFormAction } from '../../../../../hooks/useCancelAvatarDrawer';
import { CloseIcon } from '../../../../UI/Icons';
import { FormikPhoneVerificationField } from '../../RegistrationForm/RegistrationFormGeneral';

const PerformerResetPassword = ({
  showFooter = true,
  showHeader = true,
  showCloseIcon = true,
}: {
  showFooter?: boolean;
  showHeader?: boolean;
  showCloseIcon?: boolean;
}) => {
  const dispatch = useAppDispatch();

  const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();
  const { handleCancel } = useCancelFormAction();

  const modal = useSelector((state: AppState) => state.modal);
  const initialValues = {
    phone: '',
    password: '',
    repeatPassword: '',
    codeSent: false,
    verificationCode: '',
    passwordHidden: false,
  };
  const handleSubmit = async (values: FormikValues, { resetForm }) => {
    try {
      const res = await fetch(`${PERFORMER_SERVER_BASE}/api/passwordReset`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone: values.phone,
          password: values.password.trim(),
          code: values.verificationCode,
        }),
      });
      if (res.ok) {
        if (!isMobile) {
          dispatch(toggleModalOn('SUCCESS'));
          if (modal.open) {
            setTimeout(() => dispatch(toggleModalOn('LOGIN')), 1000);
          }
        } else {
          setIsDrawerOpen(true);
          setDrawerChildren('LOGIN');
        }
        dispatch(
          addNotification({
            message: 'Пароль успешно изменен',
            styles: 'SUCCESS',
          }),
        );
        resetForm();
      } else {
        setIsDrawerOpen(false);
        dispatch(
          addNotification({
            message: 'Не удалось сбросить пароль',
            styles: 'ERROR',
          }),
        );
        resetForm();
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <ModalWrapper>
      {showCloseIcon && isMobile && (
        <CloseIcon
          onClick={handleCancel}
          className="absolute top-[20px] right-[20px] cursor-pointer"
          width={18}
          height={18}
          color="#CCCCCC"
        />
      )}
      {showHeader && <ModalHeader title="Восстановление пароля" />}
      <div className="w-full">
        <Formik
          initialValues={initialValues}
          onSubmit={handleSubmit}
          validationSchema={Yup.object().shape({
            phone: Yup.string()
              .matches(phoneRegExp, 'Некорректный номер телефона')
              .required('Поле Телефон обязательно для заполнения'),
            password: Yup.string()
              .min(8, 'Минимальная длина пароля - 8 символов')
              .required('Поле Пароль обязательно для заполнения'),
            repeatPassword: Yup.string()
              .min(8, '')
              .required('Поле Пароль обязательно для заполнения')
              .oneOf([Yup.ref('password'), ''], 'Пароли должны совпадать'),
            verificationCode: Yup.string().required(
              'Поле Код обязательно для заполнения',
            ),
            codeSent: Yup.bool()
              .required('Поле обязательно к заполнению')
              .isTrue(),
            passwordHidden: Yup.bool(),
          })}
        >
          {({ values }) => {
            return (
              <>
                <Form className="w-full animate-fadein">
                  <Field
                    component={CustomFormikPhoneField}
                    name={'phone'}
                    label="Телефон"
                    disabled={values.codeSent}
                  />
                  {values.phone && (
                    <FormikPhoneVerificationField
                      isPerformer={true}
                      isPasswordReset={true}
                    />
                  )}
                  {values.codeSent && (
                    <>
                      <Field
                        component={CustomFormikPasswordField}
                        showPasswordFieldName={'showPassword'}
                        showIndicator={true}
                        name="password"
                        label="Пароль"
                      />
                      <Field
                        component={CustomFormikPasswordField}
                        showPasswordFieldName={'showPassword'}
                        hideControls={true}
                        showIndicator={true}
                        name="repeatPassword"
                        label="Повторите пароль"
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

export default PerformerResetPassword;
