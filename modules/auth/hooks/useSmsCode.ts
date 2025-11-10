import { useCallback } from 'react';

import { ROLE_TYPE_ENUM } from '@common/enums';
import { useShowAlert } from '@common/hooks';

import { AuthService } from '@auth/services';

export const useSmsCode = (reset: boolean) => {
  const { showAlertSuccess, showAlertInfo, showAlertError } = useShowAlert();

  const getSignupCode = useCallback(
    async (phone: string, role: ROLE_TYPE_ENUM) => {
      try {
        await AuthService.fetchSmsCode(phone, role);
        showAlertSuccess('На телефон отправлен sms-код! Введите код!');
      } catch (e: unknown) {
        if (e instanceof Error && e.message === '409')
          showAlertInfo('Пользователь уже зарегистрирован!');
        else showAlertError('Ошибка получения SMS-кода.');
      }
    },
    [],
  );

  const getResetCode = useCallback(
    async (phone: string, role: ROLE_TYPE_ENUM) => {
      try {
        await AuthService.resetSmsCode(phone, role);
        showAlertSuccess('На телефон отправлен sms-код! Введите код!');
      } catch {
        showAlertError('Ошибка получения SMS-кода.');
      }
    },
    [],
  );

  return reset ? getResetCode : getSignupCode;
};
