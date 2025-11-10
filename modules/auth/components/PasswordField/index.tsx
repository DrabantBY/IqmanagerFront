import type { CommonType } from '@common/types';

import { memo, useState } from 'react';

import { ErrorMessage, Field } from 'formik';

import EyeOnIcon from 'public/assets/svg/eye-on.svg';
import EyeOffIcon from 'public/assets/svg/eye-off.svg';

import styles from './styles.module.scss';

type PasswordFieldProps = {
  name: string;
  inputClassName?: string;
  fieldClassName?: string;
  errorClassName?: string;
  placeholder?: string;
  inputMode?: CommonType.InputMode;
  autoComplete?: 'current-password' | 'new-password';
};

export const PasswordField = memo(
  ({
    name,
    inputClassName,
    fieldClassName,
    errorClassName,
    ...other
  }: PasswordFieldProps) => {
    const [state, setState] = useState(true);

    return (
      <div className={fieldClassName ?? styles.passwordField}>
        <Field
          className={inputClassName ?? styles.passwordInput}
          type={state ? 'password' : 'text'}
          name={name}
          {...other}
        />
        <span className={errorClassName ?? styles.passwordError}>
          <ErrorMessage name={name} />
        </span>

        <button
          className={styles.passwordBtn}
          type="button"
          onClick={() => setState((prev) => !prev)}
        >
          {state ? (
            <EyeOnIcon width={20} height={20} />
          ) : (
            <EyeOffIcon width={20} height={20} />
          )}
        </button>
      </div>
    );
  },
);
