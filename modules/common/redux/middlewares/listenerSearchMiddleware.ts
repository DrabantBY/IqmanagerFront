import { createListenerMiddleware } from '@reduxjs/toolkit';

import { searchThunk, upsertSearchValue } from '@common/redux';

import { AppDispatch, AppState } from 'store/store';

type SearchExtraApi = {
  controller: AbortController | null;
};

export const listenerSearchMiddleware = createListenerMiddleware({
  extra: { controller: null },
});

listenerSearchMiddleware.startListening.withTypes<
  AppState,
  AppDispatch,
  SearchExtraApi
>()({
  predicate: ({ type }) => type === upsertSearchValue.type,
  effect: async (
    { payload }: ReturnType<typeof upsertSearchValue>,
    { cancelActiveListeners, delay, dispatch, extra },
  ) => {
    cancelActiveListeners();

    await delay(400);

    if (extra.controller) {
      extra.controller.abort();
    }

    extra.controller = new AbortController();

    await dispatch(
      searchThunk({
        request: payload,
        signal: extra.controller.signal,
      }),
    );
  },
});
