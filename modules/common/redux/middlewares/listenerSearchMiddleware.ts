import { createListenerMiddleware } from '@reduxjs/toolkit';

import { searchThunk } from '@common/redux';

import { AppDispatch, AppState } from 'store/store';

export const listenerSearchMiddleware = createListenerMiddleware();

var abortController: AbortController | null = null;

listenerSearchMiddleware.startListening.withTypes<AppState, AppDispatch>()({
  predicate: (_, current, prev) => current.search.value !== prev.search.value,
  effect: async (_, { getState, cancelActiveListeners, delay, dispatch }) => {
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
