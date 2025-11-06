import type { CommonType } from '@common/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';
import { ROLE_TYPE_ENUM } from '@common/enums';

export class SignApiService {
  static async logout() {
    await ApiService.post(API.CLIENT.LOGOUT());
  }

  static async user(role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[]) {
    const response = await ApiService.get(
      role === ROLE_TYPE_ENUM.CUSTOMER
        ? API.CLIENT.USER()
        : role === ROLE_TYPE_ENUM.PERFORMER
          ? API.PERFORMER.USER()
          : API.ADMIN.USER(),
      { credentials: true },
    );

    return (await response.json()) as CommonType.User;
  }
}
