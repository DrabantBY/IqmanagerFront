import type { FormEvent } from 'react';
import type { AdminPostType } from '../types';

import { useEffect, useState, useId, useCallback } from 'react';

import { ALERT_MESSAGES } from '@common/const';
import { useShowAlert } from '@common/hooks';

import { PostAdminService } from '../services';

export const usePostAdminEditState = (postId: string | number) => {
  const [values, setValues] = useState<AdminPostType.Description | null>(null);
  const [activeId, setActiveId] = useState<number | string | null>(null);
  const formId = useId();
  const { showAlertSuccess, showAlertError } = useShowAlert();

  useEffect(() => {
    if (!activeId) return;
    PostAdminService.loadOne(activeId).then(setValues).catch(console.error);
  }, [activeId]);

  const startRequests = useCallback(() => setActiveId(postId), [postId]);

  const submitForm = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      try {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const ids = formData.getAll('subcategory') as string[];
        const body = Object.fromEntries(
          formData,
        ) as Partial<AdminPostType.Description>;
        body.subcategory = ids.map(Number);
        body.id = Number(body.id);
        body.price = Number(body.price);
        body.priceForDeliveryFix = Number(body.priceForDeliveryFix);
        body.priceForDeliveryKm = Number(body.priceForDeliveryKm);
        body.template = Number(body.template);

        const post = await PostAdminService.upsertOne(body);
        console.log('response post', post);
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
    submitForm,
    startRequests,
  };
};
