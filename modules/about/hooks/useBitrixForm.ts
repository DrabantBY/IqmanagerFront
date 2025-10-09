import type { FormEvent } from 'react';
import type { BitrixType } from '@common/types';

import { BitrixService } from '@common/services';
import { useShowAlert } from '@common/hooks';

export const useBitrixForm = () => {
  const { showAlertSuccess, showAlertError } = useShowAlert();

  return async (e: FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();
      const body = Object.fromEntries(
        new FormData(e.currentTarget),
      ) as BitrixType.Body;

      e.currentTarget.reset();

      await BitrixService.insertLead(body);

      showAlertSuccess('данные отправлены успешно');
    } catch {
      showAlertError('ошибка отправки данных');
    }
  };
};
