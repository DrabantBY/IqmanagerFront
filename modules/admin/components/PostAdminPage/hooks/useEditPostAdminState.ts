import type { AdminPostType } from '../types';

import { useEffect, useState, useId, useCallback } from 'react';

import { ALERT_MESSAGES } from '@common/const';
import { useShowAlert } from '@common/hooks';

import { PostAdminService } from '../services';

export const useEditPostAdminState = (postId: string | number) => {
  const formId = useId();
  const { showAlertSuccess, showAlertError } = useShowAlert();
  const [values, setValues] = useState<AdminPostType.Description>({});

  useEffect(() => {
    PostAdminService.loadOne(postId).then(setValues).catch(console.error);
  }, []);

  const upsertPost = useCallback(
    async (body: Partial<AdminPostType.Description>) => {
      try {
        await PostAdminService.upsertOne(body);
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertSuccess(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  return {
    values,
    formId,
    upsertPost,
  };
};
