import { createListenerMiddleware } from '@reduxjs/toolkit';

import { searchThunk } from '@common/redux';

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
  predicate: (_, current, prev) => current.search.value !== prev.search.value,
  effect: async (
    _,
    { getState, cancelActiveListeners, delay, dispatch, extra },
  ) => {
    cancelActiveListeners();

    await delay(400);

    if (extra.controller) {
      extra.controller.abort();
      extra.controller = null;
    }

    extra.controller = new AbortController();

    await dispatch(
      searchThunk({
        request: getState().search.value,
        signal: extra.controller.signal,
      }),
    );
  },
});
