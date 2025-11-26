import type { AdminProjectType } from '../types';
import type { FormEvent } from 'react';

import { useCallback, useEffect, useState } from 'react';

import { ALERT_MESSAGES } from '@common/const';
import { useShowAlert } from '@common/hooks';

import { ProjectAdminService } from '../services';

export const useProjectAdminState = () => {
  const { showAlertSuccess, showAlertError } = useShowAlert();
  const [state, setState] = useState<AdminProjectType.Data[]>([]);

  useEffect(() => {
    ProjectAdminService.loadList().then(setState).catch(console.error);
  }, []);

  const insertRow = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      try {
        e.preventDefault();
        const row = await ProjectAdminService.insertOne(
          new FormData(e.currentTarget),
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
    async (e: FormEvent<HTMLFormElement>, projectId: string | number) => {
      try {
        e.preventDefault();
        const row = await ProjectAdminService.upsertOne(
          projectId,
          new FormData(e.currentTarget),
        );
        setState((prevState) =>
          prevState.map((item) =>
            item.id === projectId ? { ...item, ...row } : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const deleteRow = useCallback(
    async (projectId: string | number) => {
      try {
        await ProjectAdminService.deleteOne(projectId);
        setState((prevState) => prevState.filter(({ id }) => id !== projectId));
        showAlertSuccess(ALERT_MESSAGES.DELETE_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.DELETE_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const deleteMainImage = useCallback(
    async (projectId: string | number) => {
      try {
        await ProjectAdminService.deleteMainImage(projectId);
        setState((prevState) =>
          prevState.map((item) =>
            item.id === projectId ? { ...item, mainPhoto: 'null' } : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.DELETE_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.DELETE_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const deleteOtherImage = useCallback(
    async (projectId, imageId: string | number) => {
      try {
        await ProjectAdminService.deleteImage(imageId);
        setState((prevState) =>
          prevState.map((item) =>
            item.id === projectId
              ? {
                  ...item,
                  photos: item.photos.filter(({ id }) => id !== imageId),
                }
              : item,
          ),
        );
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
    deleteMainImage,
    deleteOtherImage,
  };
};
