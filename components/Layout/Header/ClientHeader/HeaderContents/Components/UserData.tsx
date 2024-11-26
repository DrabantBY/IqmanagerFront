import { useTranslation } from 'next-i18next';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleModalOn } from '../../../../../../store/Modal/modalSlice';
import { AppState } from '../../../../../../store/store';

import UserPopup from '../../UserPopup/UserPopup';

const UserData = () => {
  const header = useSelector((state: AppState) => state.header);
  const isLoggedIn = header.isLoggedIn;
  const dispatch = useDispatch();
  const { t } = useTranslation('header');
  const toggleLogin = () => {
    dispatch(toggleModalOn('LOGIN'));
  };
  return (
    <div className="transition-opacity flex justify-center items-center">
      {/* LOGIN AND USER DATA */}
      {!isLoggedIn && (
        <button
          className="btn-primary shrink-0 hidden sm:block mr-4 rounded-full h-full w-auto"
          onClick={toggleLogin}
        >
          {t('login')}
        </button>
      )}
      {isLoggedIn && header.data && header.data.name && (
        <div className="h-full  cursor-pointer justify-between items-center w-auto hidden sm:flex rounded-full m-2 mr-2">
          <UserPopup userName={header.data.name} userRole={header.data.role} />
        </div>
      )}
    </div>
  );
};

export default UserData;
