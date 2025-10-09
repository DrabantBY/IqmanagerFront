import type { BitrixType } from '@common/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class BitrixApiService {
  static async insertLead(body: BitrixType.Body) {
    const [UTM_SOURCE, UTM_MEDIUM, UTM_CAMPAIGN, UTM_CONTENT, UTM_TERM] =
      await Promise.all([
        cookieStore.get('utm_source'),
        cookieStore.get('utm_medium'),
        cookieStore.get('utm_campaign'),
        cookieStore.get('utm_content'),
        cookieStore.get('utm_term'),
      ]);

    const response = await ApiService.post(API.CLIENT.BITRIX(), {
      body: JSON.stringify({
        fields: {
          TITLE: 'Заявка с сайта iqmanager.org',
          ...body,
          PHONE: body.PHONE ? [{ VALUE: body.PHONE, TYPE: 'WORK' }] : [],

          SOURCE_ID: 'WEB',
          SOURCE_DESCRIPTION: window.location.href,
          UTM_SOURCE: UTM_SOURCE?.value ?? '',
          UTM_MEDIUM: UTM_MEDIUM?.value ?? '',
          UTM_CAMPAIGN,
          UTM_CONTENT,
          UTM_TERM,
          UF_CRM_1759926588141: (
            window as unknown as { roistat: { getVisit: () => string } }
          ).roistat?.getVisit(),
        },
        params: { REGISTER_SONET_EVENT: 'Y' },
      }),
    });

    return (await response.json()) as BitrixType.Data;
  }
}
