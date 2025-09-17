import type { ChangeEvent, FormEvent } from 'react';
import type { AdminBannerType } from '../types';

import { useCallback, useEffect, useState } from 'react';

import { ALERT_MESSAGES } from '@common/const';
import { useShowAlert } from '@common/hooks';

import { BannerAdminService } from '../services';

export const useBannerAdminState = () => {
  const { showAlertSuccess, showAlertError, showAlertInfo } = useShowAlert();
  const [state, setState] = useState<AdminBannerType.Data[]>([]);

  useEffect(() => {
    BannerAdminService.loadList().then(setState).catch(console.error);
  }, []);

  const insertRow = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      const body = Object.fromEntries(
        formData.entries(),
      ) as Partial<AdminBannerType.Data>;
      body.bannerVisible = !!body.bannerVisible;
      body.linkPresence = !!body.linkPresence;

      try {
        const row = await BannerAdminService.insertOne(body);
        setState((prevState) => [row, ...prevState]);
        showAlertSuccess(ALERT_MESSAGES.INSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.INSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const upsertRow = useCallback(
    async (e: FormEvent<HTMLFormElement>, id: string | number) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      const body = Object.fromEntries(
        formData.entries(),
      ) as Partial<AdminBannerType.Data>;
      body.bannerVisible = !!body.bannerVisible;
      body.linkPresence = !!body.linkPresence;

      try {
        const row = await BannerAdminService.upsertOne(id, body);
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
        await BannerAdminService.deleOne(rowId);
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
        const bannerBackgroundImage = await BannerAdminService.upsertImage(
          id,
          formData,
        );

        setState((prevState) =>
          prevState.map((item) =>
            item.id === id ? { ...item, bannerBackgroundImage } : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch (e) {
        console.error(e);
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, showAlertInfo, ALERT_MESSAGES],
  );

  const deleteImage = useCallback(
    async (id: string | number) => {
      try {
        await BannerAdminService.deleteImage(id);
        setState((prevState) =>
          prevState.map((item) =>
            item.id === id ? { ...item, bannerBackgroundImage: null } : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.DELETE_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.DELETE_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  return { state, insertRow, upsertRow, deleteRow, upsertImage, deleteImage };
};
