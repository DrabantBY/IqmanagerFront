import type { ChangeEvent, FocusEvent } from 'react';
import type { CommonType } from '@common/types';

import { memo } from 'react';

import styles from './styles.module.scss';

type InputFieldProps = {
  type: string;
  name: string;
  value?: string | number;
  placeholder?: string;
  inputMode?: CommonType.InputMode;
  defaultValue?: string | number;
  min?: number;
  max?: number;
  onInput?: (e: ChangeEvent<HTMLInputElement>) => void;
};

export const InputField = memo((props: InputFieldProps) => {
  return <input className={styles.textInput} {...props} />;
});
