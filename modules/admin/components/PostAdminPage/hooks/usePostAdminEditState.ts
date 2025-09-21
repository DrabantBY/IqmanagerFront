import type { FormEvent } from 'react';
import type { AdminPostType } from '../types';
import type { AdminTemplateType } from '@admin/types';

import { useEffect, useState, useId, useCallback } from 'react';

import { ALERT_MESSAGES } from '@common/const';
import { useShowAlert } from '@common/hooks';
import { TemplateAdminService } from '@admin/services';
import { pickObjectProps } from '@common/utils';

import { PostAdminService } from '../services';

export const usePostAdminEditState = (
  postId: number,
  action: (id: number, chunk: Partial<AdminPostType.Description>) => void,
) => {
  const [values, setValues] = useState<AdminPostType.Description | null>(null);
  const [activeId, setActiveId] = useState<number | string | null>(null);
  const [options, setOptions] = useState<AdminTemplateType.Data[]>([]);
  const formId = useId();
  const { showAlertSuccess, showAlertError } = useShowAlert();

  useEffect(() => {
    if (!activeId) return;

    Promise.all([
      PostAdminService.loadOne(activeId),
      TemplateAdminService.loadList(),
    ])
      .then(([post, templates]) => {
        setValues(post);
        setOptions(templates);
      })
      .catch(console.error);
  }, [activeId]);

  const fetchPostOnClick = useCallback(() => setActiveId(postId), [postId]);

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
        const post = await PostAdminService.upsertOne(body);
        setValues(post);

        action(
          post.id,
          pickObjectProps(post, [
            'category',
            'name',
            'country',
            'region',
            'city',
            'address',
            'dateEdit',
          ]),
        );

        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES, pickObjectProps],
  );

  return {
    values,
    formId,
    options,
    submitForm,
    fetchPostOnClick,
  };
};
