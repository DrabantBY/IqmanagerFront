import type { CommonType } from '@common/types';
import type { ROLE_TYPE_ENUM } from '@common/enums';

import { memo } from 'react';
import { ErrorMessage, Field, useFormikContext } from 'formik';

import { useSmsCode } from '@auth/hooks';

import ChatIcon from 'public/assets/svg/chat.svg';

import styles from './styles.module.scss';

type SmsFieldProps = {
  name: string;
  reset?: boolean;
  inputClassName?: string;
  fieldClassName?: string;
  errorClassName?: string;
  placeholder?: string;
  inputMode?: CommonType.InputMode;
};

export const SmsField = memo(
  ({
    name,
    reset = false,
    inputClassName,
    fieldClassName,
    errorClassName,
    ...other
  }: SmsFieldProps) => {
    const fetchCode = useSmsCode(reset);

    const { values, errors, touched } = useFormikContext<{
      login: string;
      role: ROLE_TYPE_ENUM;
    }>();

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
          onClick={() => fetchCode(values.login, values.role)}
        >
          sms-код <ChatIcon width={20} height={20} />
        </button>
      </div>
    );
  },
);
