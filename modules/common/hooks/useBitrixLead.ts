import type { BitrixType } from '@common/types';

import { useRouter } from 'next/navigation';

import { BitrixService } from '@common/services';
import { useShowAlert } from '@common/hooks';

export const useBitrixLead = () => {
  const { push } = useRouter();
  const { showAlertSuccess, showAlertError } = useShowAlert();

  return async (values: BitrixType.Body) => {
    try {
      await BitrixService.insertLead(values);
      showAlertSuccess('Заявка принята! Наш менеджер скоро свяжется с вами');
      push('/');
    } catch {
      showAlertError('Ошибка отправки данных');
    }
  };
};
