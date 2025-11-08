import type { CommonType } from '@common/types';
import type { AuthType } from '@auth/types';

import { memo } from 'react';
import { ErrorMessage, Field, useFormikContext } from 'formik';

import { useShowAlert } from '@common/hooks';
import { AuthService } from '@auth/services';

import ChatIcon from 'public/assets/svg/chat.svg';

import styles from './styles.module.scss';

type SmsFieldProps = {
  name: string;
  inputClassName?: string;
  fieldClassName?: string;
  errorClassName?: string;
  placeholder?: string;
  inputMode?: CommonType.InputMode;
};

export const SmsField = memo(
  ({
    name,
    inputClassName,
    fieldClassName,
    errorClassName,
    ...other
  }: SmsFieldProps) => {
    const { values, errors, touched } =
      useFormikContext<AuthType.SignupQueryBody>();
    const { showAlertSuccess, showAlertError, showAlertInfo } = useShowAlert();

    return (
      <div className={fieldClassName ?? styles.smsCodeField}>
        <Field
          className={inputClassName ?? styles.smsCodeInput}
          type="text"
          name={name}
          {...other}
        />
        <span className={errorClassName ?? styles.smsCodeError}>
          <ErrorMessage name={name} />
        </span>

        <button
          className={styles.smsCodeBtn}
          type="button"
          disabled={!!errors.login || !touched.login}
          onClick={async () => {
            try {
              await AuthService.fetchSmsCode(values.login, values.role);
              showAlertSuccess('На телефон отправлен sms-код! Введите код!');
            } catch (e: unknown) {
              if (e instanceof Error && e.message === '409')
                showAlertInfo('Пользователь уже зарегистрирован!');
              else showAlertError('Ошибка получения SMS-кода.');
            }
          }}
        >
          sms-код <ChatIcon width={20} height={20} />
        </button>
      </div>
    );
  },
);
