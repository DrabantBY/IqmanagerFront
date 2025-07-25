import { DeviceMobileIcon } from '@heroicons/react/outline';
import clsx from 'clsx';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CLIENT_SERVER_BASE } from '../../../consts/url';
import { useDeviceDetect } from '../../../hooks/useDeviceDetect';
import { toggleModalOn } from '../../../store/Modal/modalSlice';
import { AppState } from '../../../store/store';
import { useAvatarDrawerActions } from '../../Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import Button from '../../UI/Buttons/Button';
import ModalHeader from '../Components/ModalHeader';
import ModalWrapper from '../Components/ModalWrapper';

const GetPerformerPhoneModal = () => {
  const currentPost = useSelector((state: AppState) => state.postById.postData);
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const [phoneValue, setPhoneValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(true);

  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const isMobile = useDeviceDetect();

  if (!currentPost) {
    return <></>;
  }

  const handleFetchFreePhone = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `${CLIENT_SERVER_BASE}/api/getPhone?postId=${currentPost.id}&performerId=${currentPost.performerId}`,
        {
          credentials: 'include',
        },
      );
      if (res.ok) {
        const data = await res.text();
        setShowSkeleton(false);
        setPhoneValue(data);
      }
    } catch (error) {
      console.log(error);
    }
    setLoading(false);
  };

  const handleLogin = () => {
    if (isMobile) {
      setDrawerChildren('LOGIN');
      setIsDrawerOpen(true);
    } else {
      dispatch(toggleModalOn('LOGIN'));
    }
  };

  //todo : add getting a paid phone
  return (
    <ModalWrapper shouldBeWide={true}>
      <ModalHeader title="Узнать номер телефона">
        <DeviceMobileIcon className="hidden md:block h-7 w-7 ml-2" />
      </ModalHeader>

      {isLoggedIn ? (
        <div>
          <div className="w-full pb-6 h-auto flex flex-col space-y-5 items-center justify-center ">
            <div
              className={clsx(
                { 'text-slate-500/80 select-none': showSkeleton },
                'h-12 w-64 bg-slate-100 rounded-md flex items-center justify-center',
              )}
            >
              {showSkeleton ? '+ * (***) ***-**-**' : ''}
              {phoneValue && !showSkeleton && (
                <a className="animate-fadein" href={`tel:${phoneValue}`}>
                  {phoneValue}
                </a>
              )}
            </div>
            <div className="w-fit">
              <Button
                type="button"
                style="PRIMARY"
                isLoading={loading}
                onClick={handleFetchFreePhone}
                title="Показать номер"
              />
            </div>
          </div>
          <div className="w-full pt-4 h-auto mx-6 border-t">
            <div className="w-full text-left mb-2 font-medium">
              Обратите внимание:
            </div>
            <div className="w-full text-left text-sm leading-6 text-slate-800">
              Если вы связываетесь с исполнителем самостоятельно, АйКьюМенеджер
              не несет ответственности за ход и исполнение Ваших с исполнителем
              договоренностей
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="w-full h-auto bg-slate-50 rounded-lg flex flex-col p-4 md:p-8 items-center justify-center min-h-[240px]">
            <div className="mb-4">
              Для продолжения необходимо авторизироваться
            </div>
            <Button
              type="button"
              onClick={handleLogin}
              title="Войти"
              style="PRIMARY"
            />
          </div>
        </>
      )}
    </ModalWrapper>
  );
};

export default GetPerformerPhoneModal;
