import { memo } from 'react';

import { useShowAlert } from '@common/hooks';
import { AuthService } from '@auth/services';

import styles from './styles.module.scss';

type SmsBtnPropsType = {
  phone: number | string;
  callback: () => void;
  isPerformer?: boolean;
  isReset?: boolean;
};

export const SmsBtn = memo(
  ({
    phone,
    callback,
    isPerformer = false,
    isReset = false,
  }: SmsBtnPropsType) => {
    const { showAlertError, showAlertWarning } = useShowAlert();

    const onClick = async () => {
      try {
        await AuthService.fetchSmsCode(phone, isPerformer, isReset);
        callback();
      } catch (e: unknown) {
        if (e instanceof Error && e.message === 'Error code: 409')
          showAlertWarning('Аккаунт с таким номером уже существует');
        else showAlertError('Произошла ошибка получения SMS-кода.');
      }
    };

    return (
      <button className={styles.smsButton} type="button" onClick={onClick}>
        Запросить SMS
      </button>
    );
  },
);
