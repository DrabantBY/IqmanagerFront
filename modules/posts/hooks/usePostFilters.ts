import type { PostsType } from '@posts/types';
import type { FormEvent } from 'react';

import { useRouter } from 'next/navigation';
import { MILLISECONDS_MINUTE } from '@common/const';

export const usePostFilters = () => {
  const { push } = useRouter();
  return (
    e: FormEvent<HTMLFormElement>,
    initialValues: PostsType.QueryParams,
  ) => {
    e.preventDefault();

    const params = {
      ...initialValues,
      ...Object.fromEntries(new FormData(e.currentTarget)),
    } as PostsType.QueryParams & { date?: string };

    params.startDate = `${Number(params.date) + Number(params.startDate) * MILLISECONDS_MINUTE}`;
    params.endDate = `${Number(params.date) + Number(params.endDate) * MILLISECONDS_MINUTE - MILLISECONDS_MINUTE}`;

    delete params.date;
    delete params.p;

    for (const key in params) {
      if (params[key] === '') delete params[key];
    }

    push(`/posts?${new URLSearchParams(params)}`, { scroll: false });
  };
};
