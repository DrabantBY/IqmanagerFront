import { createListenerMiddleware } from '@reduxjs/toolkit';

import { searchThunk } from '@common/redux';

import { AppDispatch, AppState } from 'store/store';

export const listenerMiddleware = createListenerMiddleware();

var abortController: AbortController | null = null;

listenerMiddleware.startListening.withTypes<AppState, AppDispatch>()({
  predicate: (_action, current, prev) =>
    current.search.value !== prev.search.value,
  effect: async (
    _action,
    { getState, cancelActiveListeners, delay, dispatch },
  ) => {
    cancelActiveListeners();

    await delay(400);

    if (abortController) {
      abortController.abort();
      abortController = null;
    }

    abortController = new AbortController();

    await dispatch(
      searchThunk({
        request: getState().search.value,
        signal: abortController.signal,
      }),
    );
  },
});
