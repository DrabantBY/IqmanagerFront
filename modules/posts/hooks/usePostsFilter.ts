import type { ChangeEvent, FormEvent } from 'react';

import { useReducer, useCallback } from 'react';
import { useRouter } from 'next/router';

import { MIN_TIME, MAX_TIME } from '@common/const';

function reducer(
  state: Record<string, string | number>,
  action: any,
): Record<string, string | number> {
  // if (action.type === 'minPrice') {
  //   return { ...state, min: action[action.type] };
  // }
  //
  // if (action.type === 'maxPrice') {
  //   return { ...state, max: action[action.type] };
  // }

  return { ...state, [action.type]: action[action.type] };
}

export const usePostsFilter = (
  query: Record<string, string | string[] | undefined>,
) => {
  const initialState: Record<string, string | number> = {
    ...query,
    search: '',
    minTime: MIN_TIME,
    maxTime: MAX_TIME,
    min: !query.min || query.min === '0' ? '' : Number(query.min),
    max: !query.max || query.max === '0' ? '' : Number(query.max),
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  const router = useRouter();

  const setFormValue = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: e.target.name,
      [e.target.name]:
        e.target.type === 'range' ? e.target.valueAsNumber : e.target.value,
    });
  }, []);

  const submitFormValue = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const params: Record<string, string | number> = {
      ...state,
      p: 0,
    };

    if (params.min === '') {
      delete params.min;
    }

    if (params.max === '') {
      delete params.max;
    }

    router.push({
      pathname: '/posts',
      query: params,
    });
  };

  return { formValue: state, setFormValue, submitFormValue };
};
