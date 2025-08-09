import type { ReactNode } from 'react';
import { memo } from 'react';
import { useField } from 'formik';

import styles from './styles.module.scss';

type ConfirmCheckboxPropsType = {
  children?: ReactNode;
  name: string;
  type?: 'checkbox' | 'radio';
};

export const ConfirmCheckbox = memo(
  ({ children, name, type = 'checkbox' }: ConfirmCheckboxPropsType) => {
    const [field, meta] = useField({ name, type });

    return (
      <div className={styles.checkboxShell}>
        <label className={styles.checkboxLabel}>
          <input className={styles.checkboxInput} {...field} type={type} />
          <span className={styles.checkboxChild}>{children}</span>
        </label>

        {meta.touched && meta.error ? (
          <span className={styles.checkboxMessage}>{meta.error}</span>
        ) : null}
      </div>
    );
  },
);
