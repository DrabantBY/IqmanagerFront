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
      const response = await AuthService.fetchSmsCode(
        phone,
        isPerformer,
        isReset,
      );

      if (response.ok) {
        callback();
        return;
      }

      if (response.status === 409) {
        showAlertWarning('Аккаунт с таким номером уже существует');

        return;
      }

      showAlertError('Произошла ошибка получения SMS-кода.');
    };

    return (
      <button className={styles.smsButton} type="button" onClick={onClick}>
        Запросить SMS
      </button>
    );
  },
);
