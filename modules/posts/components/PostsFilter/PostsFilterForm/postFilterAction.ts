'use server';

import type { PostsType } from '@posts/types';

export const postFilterAction = async (
  initialValues: PostsType.QueryParams,
  formData: FormData,
) => {
  const searchParams = new URLSearchParams(initialValues);

  const date = Number(formData.get('date'));
  const startDate = Number(formData.get('startDate')) * 60000;
  const endDate = Number(formData.get('endDate')) * 60000 - 60000;

  formData.set('startDate', `${date + startDate}`);
  formData.set('endDate', `${date + endDate}`);
  formData.set('p', '0');
  formData.delete('date');

  for (const [key, val] of formData.entries()) {
    if (val) {
      searchParams.set(key, val as string);
    } else {
      searchParams.delete(key);
    }
  }

  return `/posts?${searchParams}`;
};
