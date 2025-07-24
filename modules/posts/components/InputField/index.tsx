import type { ChangeEvent } from 'react';

import { memo } from 'react';

import styles from './styles.module.scss';

type InputFieldPropsType = {
  type: string;
  inputmode: string;
  name: string;
  value: string | number;
  onInput: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  min?: number;
  max?: number;
};

export const InputField = memo((props: InputFieldPropsType) => {
  return <input className={styles.textInput} {...props} />;
});
