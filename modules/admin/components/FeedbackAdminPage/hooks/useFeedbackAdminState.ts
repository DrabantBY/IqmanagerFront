import type { FormEvent, MouseEvent } from 'react';
import type { AdminFeedbackType } from '../types';

import { useCallback, useEffect, useState } from 'react';

import { ALERT_MESSAGES, DEFAULT_PAGE, DEFAULT_QUANTITY } from '@common/const';
import { useShowAlert } from '@common/hooks';

import { FeedbackAdminService } from '../services';

export const useFeedbackAdminState = () => {
  const [params, setParams] = useState<Partial<AdminFeedbackType.Filters>>({
    page: `${DEFAULT_PAGE}`,
    size: `${DEFAULT_QUANTITY}`,
  });
  const [state, setState] = useState<AdminFeedbackType.Data[]>([]);
  const [total, setTotal] = useState<number>(0);
  const { showAlertSuccess, showAlertError } = useShowAlert();

  const loadList = useCallback(
    async (params: Partial<AdminFeedbackType.Filters>) => {
      try {
        const { feedbacks, total } =
          await FeedbackAdminService.loadList(params);
        setState(feedbacks);
        setTotal(total);
      } catch {
        showAlertError(ALERT_MESSAGES.FETCH_ERROR);
      }
    },
    [showAlertError, ALERT_MESSAGES],
  );

  const onPageChange = useCallback((_: MouseEvent | null, value: number) => {
    setParams((prevParams) => ({ ...prevParams, page: `${value}` }));
  }, []);

  useEffect(() => {
    loadList(params);
  }, [loadList, params]);

  const insertRow = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const formData = new FormData(e.currentTarget);
      formData.set('date', new Date().toISOString());

      try {
        const row = await FeedbackAdminService.insertOne(
          Object.fromEntries(
            formData.entries(),
          ) as Partial<AdminFeedbackType.Data>,
        );
        setState((prevState) => [row, ...prevState]);
        showAlertSuccess(ALERT_MESSAGES.INSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.INSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const upsertRow = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      formData.set('date', new Date().toISOString());

      try {
        const row = await FeedbackAdminService.upsertOne(
          Object.fromEntries(
            formData.entries(),
          ) as Partial<AdminFeedbackType.Data>,
        );
        setState((prevState) =>
          prevState.map((item) => (item.id === row.id ? row : item)),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const deleteRow = useCallback(
    async (rowId: string | number) => {
      try {
        await FeedbackAdminService.deleteOne(rowId);
        setState((prevState) => prevState.filter(({ id }) => id !== rowId));
        showAlertSuccess(ALERT_MESSAGES.DELETE_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.DELETE_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  return {
    state,
    insertRow,
    upsertRow,
    deleteRow,
    pagination: {
      count: total,
      page: Number(params.page) || DEFAULT_PAGE,
      onPageChange,
      rowsPerPage: Number(params.size) || DEFAULT_QUANTITY,
    },
  };
};
