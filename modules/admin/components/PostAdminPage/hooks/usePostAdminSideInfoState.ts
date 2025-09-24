import type { FormEvent } from 'react';
import type { AdminPostType } from '../types';

import { useState, useEffect, useCallback } from 'react';

import { ALERT_MESSAGES } from '@common/const';
import { useShowAlert } from '@common/hooks';

import { PostAdminSideInfoService } from '../services';

export const usePostAdminSideInfoState = (postId: string | number) => {
  const [activeId, setActiveId] = useState<number | string | null>(null);
  const [sideInfo, setSideInfo] = useState<AdminPostType.SideInfo[]>([]);
  const { showAlertSuccess, showAlertError } = useShowAlert();

  useEffect(() => {
    if (!activeId) return;
    PostAdminSideInfoService.loadList(activeId)
      .then(setSideInfo)
      .catch(console.error);
  }, [activeId]);

  const fetchSideInfoOnClick = useCallback(() => setActiveId(postId), [postId]);

  const insertSideInfo = useCallback(
    async (e: FormEvent<HTMLFormElement>, postId: string | number) => {
      try {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        e.currentTarget.reset();
        const body = Object.fromEntries(
          formData,
        ) as Partial<AdminPostType.SideInfo>;

        const newSideInfo = await PostAdminSideInfoService.insertOne(
          postId,
          body,
        );

        setSideInfo((prevSideInfo) => [newSideInfo, ...prevSideInfo]);

        showAlertSuccess(ALERT_MESSAGES.INSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.INSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const upsertSideInfo = useCallback(
    async (e: FormEvent<HTMLFormElement>, postId: string | number) => {
      try {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const body = Object.fromEntries(
          formData,
        ) as Partial<AdminPostType.SideInfo>;

        const newSideInfo = await PostAdminSideInfoService.upsertOne(
          postId,
          body,
        );
        setSideInfo((prevSideInfo) =>
          prevSideInfo.map((sideInfo) =>
            sideInfo.id === newSideInfo.id ? newSideInfo : sideInfo,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const deleteSideInfo = useCallback(
    async (id: string | number) => {
      try {
        await PostAdminSideInfoService.deleteOne(id);
        setSideInfo((prevSideInfo) =>
          prevSideInfo.filter((sideInfo) => sideInfo.id !== id),
        );
        showAlertSuccess(ALERT_MESSAGES.DELETE_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.DELETE_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  return {
    sideInfo,
    insertSideInfo,
    upsertSideInfo,
    deleteSideInfo,
    fetchSideInfoOnClick,
  };
};
