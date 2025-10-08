import type { BitrixType } from '@common/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class BitrixApiService {
  static async insertLead(body: BitrixType.Body) {
    const ufCrm = await cookieStore.get('roistat_visit');
    const response = await ApiService.post(API.CLIENT.BITRIX(), {
      body: JSON.stringify({
        fields: {
          title: 'Заявка с сайта iqmanager.org',
          ...body,
          UF_CRM_1759926588141: ufCrm,
          params: { register_sonet_event: 'Y' },
        },
      }),
    });

    return (await response.json()) as BitrixType.Data;
  }
}
