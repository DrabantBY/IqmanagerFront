import type { BitrixType } from '@common/types';

import { BitrixService } from '@common/services';
import { useShowAlert } from '@common/hooks';

export const useProposalForm = () => {
  const { showAlertSuccess, showAlertError } = useShowAlert();

  return async (values: BitrixType.Body & { policy?: boolean }) => {
    try {
      const body = { ...values };
      delete body.policy;

      await BitrixService.insertLead(body);

      showAlertSuccess('Заявка принята! Наш менеджер скоро свяжется с вами');
    } catch {
      showAlertError('Ошибка отправки данных');
    }
  };
};
