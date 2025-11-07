import type { ReactNode } from 'react';
import { memo } from 'react';
import { useField } from 'formik';

import styles from './styles.module.scss';

type ConfirmCheckboxPropsType = {
  children?: ReactNode;
  name: string;
  type: 'checkbox' | 'radio';
  value?: string;
};

export const ConfirmCheckbox = memo(
  ({ children, ...other }: ConfirmCheckboxPropsType) => {
    const [field, meta] = useField(other);

    return (
      <div className={styles.checkboxField}>
        <label className={styles.checkboxLabel}>
          <input
            className={styles.checkboxInput}
            {...field}
            type={other.type}
          />
          <span className={styles.checkboxChild}>{children}</span>
        </label>

        {meta.touched && meta.error ? (
          <span className={styles.checkboxError}>{meta.error}</span>
        ) : null}
      </div>
    );
  },
);
