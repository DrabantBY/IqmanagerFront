import type { ChangeEvent } from 'react';
import type { CommonType } from '@common/types';

import { memo } from 'react';

import styles from './styles.module.scss';

type InputFieldProps = {
  type: string;
  name: string;
  value?: string | number;
  onInput?: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  inputMode?: CommonType.InputMode;
  defaultValue?: string | number;
  min?: number;
  max?: number;
};

export const InputField = memo((props: InputFieldProps) => {
  return <input className={styles.textInput} {...props} />;
});
