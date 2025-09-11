import type { AdminTypes } from '@admin/types';
import type { ChangeEvent, FormEvent } from 'react';

import { useCallback, useEffect, useState } from 'react';
import { ALERT_MESSAGES } from '@common/const';
import { useShowAlert } from '@common/hooks';

import { CategoryAdminService } from '@admin/services';

export const useCategoryAdminState = () => {
  const [state, setState] = useState<AdminTypes.Category[]>([]);
  const { showAlertSuccess, showAlertError, showAlertInfo } = useShowAlert();

  useEffect(() => {
    CategoryAdminService.loadList().then(setState).catch(console.error);
  }, []);

  const insertRow = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const formData = new FormData(e.currentTarget);

      const body = Object.fromEntries(
        formData.entries(),
      ) as Partial<AdminTypes.Category>;

      body.itsEnd = !!body.itsEnd;
      body.hidden = !!body.hidden;

      try {
        const row = await CategoryAdminService.insertOne(body);

        showAlertSuccess(ALERT_MESSAGES.ADD_SUCCESS);

        setState((prevState) => [row, ...prevState]);
      } catch {
        showAlertError(ALERT_MESSAGES.ADD_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const upsertRow = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);

      const body = Object.fromEntries(
        formData.entries(),
      ) as Partial<AdminTypes.Category>;

      body.itsEnd = !!body.itsEnd;
      body.hidden = !!body.hidden;

      try {
        const row = await CategoryAdminService.upsertOne(body);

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
        await CategoryAdminService.deleteOne(rowId);
        setState((prevState) => prevState.filter(({ id }) => id !== rowId));
        showAlertSuccess(ALERT_MESSAGES.DELETE_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.DELETE_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const upsertImage = useCallback(
    async (e: ChangeEvent<HTMLInputElement>, id: string | number) => {
      if (!e.target.files || e.target.files.length === 0) {
        showAlertInfo('Данные не выбраны');
      }

      const formData = new FormData();
      formData.set('image', e.target.files![0]);

      try {
        await CategoryAdminService.upsertImage(id, formData);

        const { name } = e.target.files![0];

        setState((prevState) =>
          prevState.map((item) =>
            item.id === id ? { ...item, bannerBackgroundImage: name } : item,
          ),
        );

        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, showAlertInfo, ALERT_MESSAGES],
  );

  return { state, insertRow, upsertRow, deleteRow, upsertImage };
};
