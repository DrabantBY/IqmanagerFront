import type { AdminTypes } from '@admin/types';
import type { ChangeEvent, FormEvent } from 'react';

import { useCallback, useEffect, useState } from 'react';
import { ALERT_MESSAGES } from '@common/const';
import { useShowAlert } from '@common/hooks';

import { CategoryAdminService } from '@admin/services';

export const useCategoryAdminState = () => {
  const [state, setState] = useState<AdminTypes.Category[]>([]);
  const [list, setList] = useState<AdminTypes.Category[]>([]);
  const { showAlertSuccess, showAlertError, showAlertInfo } = useShowAlert();

  const loadList = useCallback(
    async (id: number | string) => {
      try {
        const { currentCategory, subCategories } =
          await CategoryAdminService.loadList(id);
        setState(subCategories);
        setList((prevState) => {
          const currentIndex = prevState.findIndex((item) => item.id === id);

          return currentIndex >= 0
            ? prevState.slice(0, currentIndex + 1)
            : [...prevState, currentCategory];
        });
      } catch {
        showAlertError(ALERT_MESSAGES.FETCH_ERROR);
      }
    },
    [showAlertError, ALERT_MESSAGES],
  );

  useEffect(() => {
    loadList(1665);
  }, [loadList]);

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
    async ({ target }: ChangeEvent<HTMLInputElement>, id: string | number) => {
      if (!target.files || target.files.length === 0) {
        showAlertInfo('Данные не выбраны');
        return;
      }

      const formData = new FormData();
      formData.set('image', target.files[0]);

      try {
        await CategoryAdminService.upsertImage(id, formData);
        const { name } = target.files[0];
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

  return {
    state,
    insertRow,
    upsertRow,
    deleteRow,
    upsertImage,
    list,
    loadList,
  };
};
