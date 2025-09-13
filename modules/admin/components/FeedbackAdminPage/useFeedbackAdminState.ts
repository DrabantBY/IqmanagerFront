import type { AdminTypes } from '@admin/types';
import type { FormEvent } from 'react';

import { useCallback, useEffect, useState } from 'react';
import { ALERT_MESSAGES } from '@common/const';
import { useShowAlert } from '@common/hooks';

import { FeedbackAdminService } from '@admin/services';

export const useFeedbackAdminState = () => {
  const [state, setState] = useState<AdminTypes.Feedback[]>([]);
  const { showAlertSuccess, showAlertError } = useShowAlert();

  useEffect(() => {
    FeedbackAdminService.loadList().then(setState).catch(console.error);
  }, []);

  const insertRow = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const formData = new FormData(e.currentTarget);
      formData.set('date', new Date().toISOString());

      try {
        const row = await FeedbackAdminService.insertOne(
          Object.fromEntries(
            formData.entries(),
          ) as Partial<AdminTypes.Feedback>,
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
          ) as Partial<AdminTypes.Feedback>,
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

  return { state, insertRow, upsertRow, deleteRow };
};
