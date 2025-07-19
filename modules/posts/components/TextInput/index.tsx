import type { ChangeEvent } from 'react';

import { memo } from 'react';

import styles from './styles.module.scss';

type TextInputPropsType = {
  type: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
};

export const TextInput = memo((props: TextInputPropsType) => {
  return <input className={styles.textInput} {...props} />;
});
