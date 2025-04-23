import { Field, Form, Formik } from 'formik';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';
import {
  ADMIN_SERVER_BASE,
  CLIENT_SERVER_BASE,
  PERFORMER_SERVER_BASE,
} from '../../../../consts/url';
import {
  clearLSBasket,
  getLSBasketIds,
} from '../../../../hooks/lsBasket/LSBasket';
import {
  clearLSFavorites,
  getLsFavoritesIds,
} from '../../../../hooks/lsFavorites/LSFavorites';
import { useCancelFormAction } from '../../../../hooks/useCancelAvatarDrawer';
import { useDeviceDetect } from '../../../../hooks/useDeviceDetect';
import {
  fetchHeaderData,
  Role,
} from '../../../../store/HeaderData/headerSlice';
import { toggleModalOn } from '../../../../store/Modal/modalSlice';
import { AppState, useAppDispatch } from '../../../../store/store';
import { useAvatarDrawerActions } from '../../../Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import { CloseIcon } from '../../../UI/Icons';
import ModalHeader from '../../Components/ModalHeader';
import ModalWrapper from '../../Components/ModalWrapper';
import CustomFormikInputField from '../../Formik/Fields/CustomFormikInputField';
import CustomFormikPasswordField from '../../Formik/Fields/CustomFormikPasswordField';
import CustomFormikPhoneField from '../../Formik/Fields/CustomFormikPhoneField';
import LoginModalFooter from './LoginModalFooter';
import PerformerLoginModalFooter from './PerformerLoginModalFooter';

const LoginFormGeneral = () => {
  const dispatch = useAppDispatch();
  const isMobile = useDeviceDetect();
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();
  const { handleCancel } = useCancelFormAction();

  const header = useSelector((state: AppState) => state.header);
  const [selectedRole, setSelectedRole] = useState<Role>('ROLE_USER');

  const headerData = header.data;
  const initialValues = {
    phone:
      selectedRole === 'ROLE_PERFORMER' || selectedRole === 'ROLE_USER'
        ? ''
        : undefined,
    login:
      selectedRole !== 'ROLE_PERFORMER' && selectedRole !== 'ROLE_USER'
        ? ''
        : undefined,
    password: '',
    passwordHidden: true,
  };

  useEffect(() => {
    if (headerData && headerData.name && !isMobile) {
      dispatch(toggleModalOn('SUCCESS'));
    }
    if (headerData && headerData.name && isMobile) {
      setIsDrawerOpen(true);
      setDrawerChildren(null);
    }
    if (
      header.isLoggedIn &&
      !headerData.name &&
      !isMobile &&
      (selectedRole === 'ROLE_PERFORMER' || selectedRole === 'ROLE_USER')
    ) {
      const timer = setTimeout(() => {
        dispatch(toggleModalOn('REGISTER_PERSONAL_DATA'));
      }, 1000);
      return () => {
        clearTimeout(timer);
      };
    }
    if (
      header.isLoggedIn &&
      !headerData.name &&
      isMobile &&
      (selectedRole === 'ROLE_PERFORMER' || selectedRole === 'ROLE_USER')
    ) {
      const timer = setTimeout(() => {
        setIsDrawerOpen(true);
        setDrawerChildren('REGISTER_PERSONAL_DATA');
      }, 1000);

      return () => {
        clearTimeout(timer);
      };
    }

    if (
      isLoggedIn &&
      selectedRole !== 'ROLE_PERFORMER' &&
      selectedRole !== 'ROLE_USER'
    ) {
      if (isMobile) {
        setIsDrawerOpen(false);
        setDrawerChildren(null);
        dispatch(toggleModalOn('SUCCESS'));
      } else {
        dispatch(toggleModalOn('SUCCESS'));
      }
    }
  }, [
    headerData,
    dispatch,
    header.isLoggedIn,
    setDrawerChildren,
    isMobile,
    setIsDrawerOpen,
    selectedRole,
    isLoggedIn,
  ]);

  const { t } = useTranslation('modals');
  const [loginError, setLoginError] = useState('');
  const router = useRouter();

  const handleSubmit = async (values: {
    phone?: string;
    password: string;
    login?: string;
  }) => {
    const base =
      selectedRole === 'ROLE_USER'
        ? `${CLIENT_SERVER_BASE}`
        : selectedRole === 'ROLE_PERFORMER'
          ? `${PERFORMER_SERVER_BASE}`
          : `${ADMIN_SERVER_BASE}`;
    const username =
          selectedRole === 'ROLE_PERFORMER' || selectedRole === 'ROLE_USER'
            ? values.phone
            : values.login?.trim() ?? '';
        
    try {
      if ((values.phone || values.login) && values.password) {
        const res = await fetch(`${base}/api/authenticate`, {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username,
            password: values.password.trim(),
          }),
        });
        if (res.ok && res.status === 200) {
          if (
            selectedRole === 'ROLE_USER' ||
            selectedRole === 'ROLE_PERFORMER'
          ) {
            await handleAddLocalOrders(base);
            await handleAddLocalFavorites(base);
            const redirectPath = sessionStorage?.getItem('redirectAfterLogin');
            if (redirectPath) {
              sessionStorage.removeItem('redirectAfterLogin');
              router.push(redirectPath);
            }
          }
          dispatch(fetchHeaderData(selectedRole));
        } else if (res.status === 401) {
          setLoginError('Неправильный логин или пароль');
        } else {
          setLoginError(t('connection-error'));
        }
      }
    } catch (error) {
      setLoginError(t('connection-error'));
    }

    const resToken = await fetch(`${base}/api/token`, {
      method: 'GET',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (resToken.ok) {
      const tokenData = await resToken.json();
      localStorage.setItem('token', tokenData.token);
      return tokenData;
    } else {
      console.error('Ошибка при получении токена');
      return null;
    }
  };

  return (
    <ModalWrapper styles="bg-white">
      {isMobile && (
        <CloseIcon
          onClick={handleCancel}
          className="absolute top-[20px] right-[20px] cursor-pointer"
          width={18}
          height={18}
          color="#CCCCCC"
        />
      )}
      <ModalHeader title={'Войти в аккаунт'} />
      <Formik
        initialValues={initialValues}
        onSubmit={(values) => handleSubmit(values)}
        validationSchema={Yup.object().shape({
          phone:
            selectedRole === 'ROLE_PERFORMER' || selectedRole === 'ROLE_USER'
              ? Yup.string().required('').min(6, '')
              : Yup.string(),
          login:
            selectedRole !== 'ROLE_PERFORMER' && selectedRole !== 'ROLE_USER'
              ? Yup.string().required('')
              : Yup.string(),
          password: Yup.string().required(''),
          passwordHidden: Yup.bool(),
        })}
      >
        {() => {
          return (
            <>
              {loginError && (
                <div className="w-full h-auto p-4 bg-red-500/80 mb-4 rounded flex items-center justify-center">
                  <div className="text-white text-sm font-medium">
                    {loginError}
                  </div>
                </div>
              )}
              <Form className="w-full animate-fadein">
                <div
                  role="group"
                  aria-labelledby="role-selection"
                  className="mb-4 flex justify-between text-sm font-medium"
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
                  <label className="flex gap-3 items-center cursor-pointer text text-sm">
                    <input
                      type="radio"
                      name="role"
                      value="SUPER_ADMIN"
                      checked={
                        selectedRole !== 'ROLE_PERFORMER' &&
                        selectedRole !== 'ROLE_USER'
                      }
                      onChange={() => setSelectedRole(['SUPER_ADMIN'])}
                    />
                    Администратор
                  </label>
                </div>
                {selectedRole === 'ROLE_PERFORMER' ||
                selectedRole === 'ROLE_USER' ? (
                  <Field
                    component={CustomFormikPhoneField}
                    name={'phone'}
                    label={t('phone')}
                  />
                ) : (
                  <Field
                    component={CustomFormikInputField}
                    name={'login'}
                    label={'Логин'}
                  />
                )}
                <Field
                  component={CustomFormikPasswordField}
                  showPasswordFieldName={'showPassword'}
                  name={'password'}
                  label={t('password')}
                />
                {selectedRole === 'ROLE_PERFORMER' ? (
                  <PerformerLoginModalFooter />
                ) : (
                  <LoginModalFooter />
                )}
              </Form>
            </>
          );
        }}
      </Formik>
    </ModalWrapper>
  );
};

export default LoginFormGeneral;

const handleAddLocalOrders = async (base) => {
  const ids = getLSBasketIds();
  if (!Array.isArray(ids) || ids.length === 0) {
    return;
  }
  try {
    const res = await fetch(`${base}/api/addOrderElArr`, {
      method: 'POST',
      credentials: 'include',
      body: JSON.stringify(ids),
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (res.ok) {
      clearLSBasket();
    } else {
      console.log('failed to add basket ids');
    }
  } catch (error) {
    console.log(error);
  }
};

const handleAddLocalFavorites = async (base) => {
  const ids = getLsFavoritesIds();
  if (!Array.isArray(ids) || ids.length === 0) {
    return;
  }
  try {
    const res = await fetch(`${base}/api/addFArr`, {
      method: 'POST',
      credentials: 'include',
      body: JSON.stringify(ids),
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (res.ok) {
      clearLSFavorites();
    } else {
      console.log('failed to add favorites ids');
    }
  } catch (error) {
    console.log(error);
  }
};
