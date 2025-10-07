import type { FormEvent } from 'react';
import type { AboutTypes } from '@about/types';

import { AboutService } from '@about/services';
import { useShowAlert } from '@common/hooks';

export const useBitrixForm = () => {
  const { showAlertSuccess, showAlertError } = useShowAlert();

  return async (e: FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();
      const body = Object.fromEntries(
        new FormData(e.currentTarget),
      ) as AboutTypes.RequestBody;

      e.currentTarget.reset();

      await AboutService.insertForm(body);

      showAlertSuccess('данные отправлены успешно');
    } catch {
      showAlertError('ошибка отправки данных');
    }
  };
};
