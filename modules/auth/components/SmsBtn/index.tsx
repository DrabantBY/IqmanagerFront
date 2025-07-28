import type { CommonType } from '@common/types';

import { memo, useState } from 'react';

import { Snackbar } from '@common/ui';

import { AuthService } from '@auth/services';

import styles from './styles.module.scss';

const SMS_STATES: Record<string, CommonType.Snackbar.Props> = {
  ERROR: { type: 'ERROR', message: 'Произошла ошибка получения SMS-кода.' },
  INFO: { type: 'INFO', message: 'Аккаунт с таким номером уже существует.' },
};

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
    const [smsState, setSmsState] = useState<CommonType.Snackbar.Props | null>(
      null,
    );

    const [disabled, setDisabled] = useState<boolean>(false);

    const destroy = () => {
      setDisabled(false);
    };

    const handleDone = () => {
      setSmsState(null);
      callback();
    };

    const handleFail = (key: CommonType.Snackbar.Types) => {
      setDisabled(true);

      setSmsState((prevState: CommonType.Snackbar.Props | null) =>
        prevState ? { ...prevState, ...SMS_STATES[key] } : SMS_STATES[key],
      );
    };

    const onClick = async () => {
      const response = await AuthService.fetchSmsCode(
        phone,
        isPerformer,
        isReset,
      );

      if (response.ok) {
        handleDone();
      } else if (response.status === 409) {
        handleFail('INFO');
      } else {
        handleFail('ERROR');
      }
    };

    return (
      <>
        <button
          className={styles.smsButton}
          type="button"
          onClick={onClick}
          disabled={disabled}
        >
          Запросить SMS
        </button>
        {disabled && smsState ? (
          <Snackbar {...smsState} destroy={destroy} />
        ) : null}
      </>
    );
  },
);
