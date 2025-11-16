import { SearchType } from '@search/types';
import type { FormEvent } from 'react';

import { useRouter } from 'next/navigation';

export const useSearchFilter = () => {
  const { push } = useRouter();
  return (e: FormEvent<HTMLFormElement>, initialValues: SearchType.Params) => {
    e.preventDefault();

    const params = {
      ...initialValues,
      ...Object.fromEntries(new FormData(e.currentTarget)),
    } as Omit<SearchType.Params, 'signal'>;

    for (const key in params) {
      if (params[key] === '') delete params[key];
    }

    params.page = '1';

    push(`/search?${new URLSearchParams(params)}`, { scroll: false });
  };
};
