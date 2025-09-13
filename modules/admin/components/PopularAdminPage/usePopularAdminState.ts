import type { AdminTypes } from '@admin/types';
import type { FormEvent } from 'react';

import { useCallback, useEffect, useState } from 'react';
import { ALERT_MESSAGES } from '@common/const';
import { useShowAlert } from '@common/hooks';

import { PopularAdminService } from '@admin/services';

export const usePopularAdminState = () => {
  const [state, setState] = useState<AdminTypes.PopularPost[]>([]);
  const { showAlertSuccess, showAlertError } = useShowAlert();

  useEffect(() => {
    PopularAdminService.loadList().then(setState).catch(console.error);
  }, []);

  const insertRow = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);

      try {
        const row = await PopularAdminService.insertOne(
          Object.fromEntries(formData.entries()) as AdminTypes.PopularPostBody,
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
      try {
        await PopularAdminService.upsertOne(
          Object.fromEntries(formData.entries()) as AdminTypes.PopularPostBody,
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
        await PopularAdminService.deleOne(rowId);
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
