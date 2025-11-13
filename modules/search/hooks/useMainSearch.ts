import { ChangeEvent } from 'react';

import { useMemo, useState, useCallback } from 'react';

import { debounce } from '@common/utils';

export const useMainSearch = () => {
  const [value, setValue] = useState('');

  const searchPost = useMemo(
    () =>
      debounce((search: string) => {
        console.log(search);
      }),
    [debounce],
  );

  const onInput = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setValue(e.target.value);
      searchPost(e.target.value);
    },
    [searchPost],
  );

  return { value, onInput };
};
