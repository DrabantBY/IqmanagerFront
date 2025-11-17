import type { ChangeEvent } from 'react';
import type { PostsType } from '@posts/types';

import { useRouter } from 'next/navigation';
import { useMemo, useState, useCallback } from 'react';

import { debounce } from '@common/utils';

export const useSearchPost = (data: string = '') => {
  const [value, setValue] = useState(data);

  const { push } = useRouter();

  const searchPost = useMemo(
    () =>
      debounce((search: string, values: PostsType.QueryParams) => {
        const params = new URLSearchParams(values);

        if (search) {
          params.set('search', search);
        } else {
          params.delete('search');
        }

        push(`/posts?${params}`, {
          scroll: false,
        });
      }),
    [debounce],
  );

  const handleOnInput = useCallback(
    (
      e: ChangeEvent<HTMLInputElement>,
      initialValues: PostsType.QueryParams,
    ) => {
      setValue(e.target.value);
      searchPost(e.target.value, initialValues);
    },
    [searchPost],
  );

  return { value, handleOnInput };
};
