import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { headerSlice } from '../../../../store/HeaderData/headerSlice';
import { toggleModalOn } from '../../../../store/Modal/modalSlice';
import { addNotification } from '../../../../store/Notifications/notificationsSlice';
import { toggleSidebarOff } from '../../../../store/SidebarStore/sidebarSlice';
import { AppState, useAppDispatch } from '../../../../store/store';
import Button from '../../../UI/Buttons/Button';
import Link from 'next/link';
import { CLIENT_SERVER_BASE } from '../../../../consts/url';

const BottomControls = () => {
  const dispatch = useAppDispatch();
  const headerData = useSelector((state: AppState) => state.header);
  const userRole = useSelector((state: AppState) => state.header.data.role);
  const router = useRouter();
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const { t } = useTranslation('common');

  const handleLogout = async () => {
    try {
      const res = await fetch(`${CLIENT_SERVER_BASE}/api/logout`, {
        credentials: 'include',
      });
      if (res.ok) {
        sessionStorage.setItem('justLoggedOut', 'true');
        sessionStorage.removeItem('sessionLoggedIn');
        dispatch(headerSlice.actions.clearHeader());
      }
    } catch (error) {
      dispatch(addNotification({ message: t('error'), styles: 'ERROR' }));
    }
  };

  const handleLoginBtn = () => {
    dispatch(toggleSidebarOff());
    dispatch(toggleModalOn('LOGIN'));
  };
  const handleSignInBtn = () => {
    dispatch(toggleSidebarOff());
    dispatch(toggleModalOn('REGISTER'));
  };
  const handleClientOffice = () => {
    dispatch(toggleSidebarOff());
  };

  const handleLoginPerformerBtn = () => {
    dispatch(toggleSidebarOff());
    dispatch(toggleModalOn('PERFORMER_LOGIN'));
  };

  const handleCMS = () => {
    dispatch(toggleSidebarOff());
    router.push('/cmspage');
  };

  const openPerformerRegistrationModal = () => {
    dispatch(toggleModalOn('REGISTER_PERFORMER'));
  };

  return (
    <div>
      {!isLoggedIn && (
        <>
          <div className="flex space-y-2 flex-col py-3 border-t">
            <Button
              style="PRIMARY"
              title={t('sign-in')}
              onClick={handleLoginBtn}
            />
            <Button
              onClick={handleSignInBtn}
              title={t('sign-up')}
              style="TRANSPARENT"
            />
          </div>
          <div className="flex space-y-2 flex-col py-3 border-t">
            <button
              // style="PRIMARY"
              title={t('sign-in') || ''}
              onClick={handleLoginPerformerBtn}
              className="w-full px-5 py-[10px] flex justify-center bg-black text-white mb-3 rounded text-sm"
            >
              Вход для исполнителя
            </button>
            <button
              onClick={openPerformerRegistrationModal}
              title={t('sign-up') || ''}
              // style="TRANSPARENT"
              className="w-full px-5 py-[10px] flex justify-center bg-white text-blue-500 group-hover:text-blue-600 mb-3 rounded text-sm"
            >
              Регистрация для исполнителя
            </button>
          </div>
        </>
      )}
      {isLoggedIn && headerData.data && headerData.data.name && (
        <Link href="/office">
          <Button
            style="PRIMARY"
            title={t('client-office')}
            onClick={handleClientOffice}
          />
        </Link>
      )}
      {isLoggedIn && (
        <Button
          style="TRANSPARENT"
          title={t('sign-out')}
          onClick={handleLogout}
        />
      )}
      {userRole &&
        Array.isArray(userRole) &&
        userRole.includes('SUPER_ADMIN') && (
          <div className="pt-3 border-t">
            <button
              onClick={handleCMS}
              className="w-full px-5 py-[10px] flex justify-center bg-black text-white mb-3 rounded text-sm"
            >
              Admin page
            </button>
          </div>
        )}
    </div>
  );
};

export default BottomControls;
