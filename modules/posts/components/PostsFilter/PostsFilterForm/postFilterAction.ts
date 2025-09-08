'use server';

import type { PostsType } from '@posts/types';

export const postFilterAction = async (
  initialValues: PostsType.QueryParams,
  formData: FormData,
) => {
  const searchParams = new URLSearchParams(initialValues);

  for (const [key, val] of formData.entries()) {
    if (val) {
      searchParams.set(key, val as string);
    } else {
      searchParams.delete(key);
    }
  }

  searchParams.set('p', '0');

  return `/posts?${searchParams}`;
};
