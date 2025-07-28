import type { ChangeEvent } from 'react';
import type { CommonType } from '@common/types';

import { memo } from 'react';

import styles from './styles.module.scss';

type InputFieldPropsType = {
  type: string;
  name: string;
  value: string | number;
  onInput: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  inputMode?: CommonType.InputMode;
  min?: number;
  max?: number;
};

export const InputField = memo((props: InputFieldPropsType) => {
  return <input className={styles.textInput} {...props} />;
});
