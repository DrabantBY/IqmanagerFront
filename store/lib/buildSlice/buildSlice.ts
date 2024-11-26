import {
  bindActionCreators,
  CaseReducerActions,
  createSlice,
  Slice,
} from '@reduxjs/toolkit';
import { SliceCaseReducers, CreateSliceOptions } from '@reduxjs/toolkit/dist';
import { useDispatch } from 'react-redux';
import { useMemo } from 'react';

type UseAction<
  State,
  CaseReducers extends SliceCaseReducers<State>,
> = () => CaseReducerActions<CaseReducers>;

export const buildSlice = <
  State,
  CaseReducers extends SliceCaseReducers<State>,
  Name extends string = string,
>(
  options: CreateSliceOptions<State, CaseReducers, Name>,
): [UseAction<State, CaseReducers>, Slice<State, CaseReducers, Name>] => {
  const slice = createSlice(options);

  const useAction = (): typeof slice.actions => {
    const dispatch = useDispatch();

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    return useMemo(
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      () => bindActionCreators(slice.actions, dispatch),
      [dispatch],
    );
  };

  return [useAction, { ...slice }];
};
