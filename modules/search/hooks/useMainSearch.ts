import { ChangeEvent, useEffect, useRef } from 'react';
import type { PostType } from '@common/types';

import { useMemo, useState, useCallback } from 'react';

import { useShowAlert } from '@common/hooks';
import { debounce } from '@common/utils';

import { SearchService } from '@search/services';

export const useMainSearch = () => {
  const signalRef = useRef<AbortController | null>(null);
  const { showAlertError } = useShowAlert();
  const [data, setList] = useState<PostType.List>({ posts: [], totalCount: 0 });
  const [value, setValue] = useState('');

  useEffect(() => () => signalRef.current?.abort(), []);

  const searchPost = useMemo(
    () =>
      debounce(async (s: string) => {
        signalRef.current?.abort();
        signalRef.current = new AbortController();

        try {
          const data = await SearchService.fetchList(
            { s },
            signalRef.current.signal,
          );
          setList(data);
        } catch (e: unknown) {
          if (e instanceof Error && e.name === 'AbortError') {
            return;
          }

          showAlertError('Ошибка поиска данных');
        }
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

  return { ...data, value, onInput };
};
