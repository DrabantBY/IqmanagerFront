import type { AboutTypes } from '@about/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class AboutApiService {
  static async insertForm(body: AboutTypes.RequestBody) {
    const response = await ApiService.post(API.CLIENT.ABOUT.BITRIX(), {
      body: JSON.stringify(body),
    });

    return (await response.json()) as AboutTypes.RequestResp;
  }
}
