import {
  bindActionCreators,
  CaseReducerActions,
  createSlice,
  Slice,
} from '@reduxjs/toolkit';
import { SliceCaseReducers, CreateSliceOptions } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
import { useMemo } from 'react';

type UseAction<
  State,
  CaseReducers extends SliceCaseReducers<State>,
  Name extends string = string,
> = () => CaseReducerActions<CaseReducers, Name>;

export const buildSlice = <
  State,
  CaseReducers extends SliceCaseReducers<State>,
  Name extends string = string,
>(
  options: CreateSliceOptions<State, CaseReducers, Name>,
): [UseAction<State, CaseReducers, Name>, Slice<State, CaseReducers, Name>] => {
  const slice = createSlice(options);

  const useAction = (): typeof slice.actions => {
    const dispatch = useDispatch();

    return useMemo(
      () => bindActionCreators(slice.actions, dispatch),
      [dispatch],
    );
  };

  return [useAction, { ...slice }];
};
