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

    const { date, page, ...rest } = {
      ...initialValues,
      ...Object.fromEntries(new FormData(e.currentTarget)),
    } as PostsType.QueryParams & { date?: string };

    rest.startDate = `${Number(date) + Number(rest.startDate) * MILLISECONDS_MINUTE}`;
    rest.endDate = `${Number(date) + Number(rest.endDate) * MILLISECONDS_MINUTE}`;

    for (const key in rest) {
      if (rest[key] === '') delete rest[key];
    }

    push(`/posts?${new URLSearchParams(rest)}`, { scroll: false });
  };
};
